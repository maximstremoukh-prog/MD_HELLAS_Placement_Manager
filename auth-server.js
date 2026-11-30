"use strict";
// Private authentication module. Do not serve this file publicly.
const {randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash} = require('node:crypto');
const COOKIE='mdh_session';
const SESSION_MS=7*24*60*60*1000;
const STAFF_ROLES=['owner','administrator','employee'];
function setupAuth(db, setupKey, maintenanceEnabled) {
  db.exec(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('developer','owner','administrator','employee')),
    active INTEGER NOT NULL DEFAULT 1, must_change INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL);
  CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  CREATE TABLE IF NOT EXISTS audit_log (id TEXT PRIMARY KEY, actor_id TEXT, action TEXT NOT NULL,
    target_id TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);`);
  const attempts=new Map();
  const hash=v=>createHash('sha256').update(v).digest('hex');
  const passwordHash = p => { const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex');};
  const verify = (p,s) => {try {const [salt,encoded]=s.split(':'); const a=scryptSync(p,salt,64), b=Buffer.from(encoded,'hex'); return a.length===b.length && timingSafeEqual(a,b);}catch{return false;}};
  const getUser=db.prepare('SELECT id,name,email,role,active,must_change FROM users WHERE id=?');
  const byEmail=db.prepare('SELECT * FROM users WHERE email=? COLLATE NOCASE');
  const count=db.prepare('SELECT COUNT(*) AS n FROM users');
  const insert=db.prepare('INSERT INTO users(id,name,email,password_hash,role,must_change) VALUES(?,?,?,?,?,?)');
  const sessionInsert=db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)');
  const sessionGet=db.prepare('SELECT user_id,expires_at FROM sessions WHERE token_hash=?');
  if (!db.prepare("PRAGMA table_info(audit_log)").all().some(column => column.name === "summary")) {
    db.exec("ALTER TABLE audit_log ADD COLUMN summary TEXT");
  }
  const auditInsert = db.prepare('INSERT INTO audit_log(id,actor_id,action,target_id,summary) VALUES(?,?,?,?,?)');
  const log = (actor, action, target, summary = null) => auditInsert.run(randomUUID(), actor, action, target, summary);
  const history = db.prepare(`
    SELECT a.id, a.action, a.summary, a.created_at AS createdAt, u.name AS actor
    FROM audit_log a LEFT JOIN users u ON u.id=a.actor_id
    ORDER BY a.rowid DESC LIMIT 200
  `);
  const safe=u=>u && {id:u.id,name:u.name,email:u.email,role:u.role,mustChangePassword:!!u.must_change};
  function cookie(req,token,maxAge) {
    const proto=String(req.headers['x-forwarded-proto']||'').split(',')[0].trim();
    const secure=proto==='https' || process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_ENVIRONMENT_NAME;
    return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; ${secure?'Secure; ':''}Max-Age=${maxAge}`;
  }
  function current(req) {
    const raw=String(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='));
    if(!raw)return null;
    const token=raw.slice(COOKIE.length+1);if(!/^[a-f0-9]{64}$/.test(token))return null;
    const s=sessionGet.get(hash(token));if(!s || s.expires_at<Date.now())return null;
    const u=getUser.get(s.user_id);return u?.active?u:null;
  }
  function setSession(req,res,userId){const token=randomBytes(32).toString('hex');sessionInsert.run(hash(token),userId,Date.now()+SESSION_MS);res.setHeader('Set-Cookie',cookie(req,token,Math.floor(SESSION_MS/1000)));}
  function clearSession(req,res){const raw=String(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'=')); if(raw)db.prepare('DELETE FROM sessions WHERE token_hash=?').run(hash(raw.slice(COOKIE.length+1)));res.setHeader('Set-Cookie',cookie(req,'',0));}
  const reply=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(obj));};
  function validName(s){return typeof s==='string' && s.trim().length>=2 && s.trim().length<=100;}
  function validEmail(s){return typeof s==='string' && s.trim().length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());}
  function validPassword(s){return typeof s==='string' && s.length>=12 && s.length<=128;}
  function canManage(actor,role){return actor.role==='developer' || (actor.role==='owner' && ['administrator','employee'].includes(role)) || (actor.role==='administrator' && role==='employee');}
  function sameOrigin(req){const origin=req.headers.origin;if(!origin)return true;try {const host=req.headers.host;return new URL(origin).host===host;}catch{return false;}}
  function throttle(key){const now=Date.now();if(attempts.size>2000)attempts.clear();const v=attempts.get(key)||{n:0,until:0};if(v.until>now)return false;if(v.until<=now && v.n>=6){v.n=0;}return true;}
  function failed(key){const now=Date.now(),v=attempts.get(key)||{n:0,until:0};v.n++;if(v.n>=6)v.until=now+15*60*1000;attempts.set(key,v);}
  function success(key){attempts.delete(key);}
  async function handle(req,res,pathname,readBody){
    const method=req.method;
    if(method!=='GET' && !sameOrigin(req))return reply(res,403,{error:'Cross-origin request blocked'});
    if(pathname==='/api/auth/status' && method==='GET')return reply(res,200,{needsSetup:count.get().n===0,maintenance:maintenanceEnabled()});
    if(pathname==='/api/auth/me' && method==='GET'){const u=current(req);return u?reply(res,200,{user:safe(u)}):reply(res,401,{error:'Sign in required'});}
    if(pathname==='/api/auth/setup' && method==='POST'){
      if(count.get().n!==0)return reply(res,403,{error:'Setup already completed'});
      const b=await readBody(req);if(!setupKey || b.setupKey!==setupKey)return reply(res,403,{error:'Incorrect setup key'});
      if(!validName(b.name)||!validEmail(b.email)||!validPassword(b.password))return reply(res,400,{error:'Use a name, valid email, and password of 12–128 characters'});
      const id=randomUUID();
      // Recheck in the write itself because another setup may finish while reading the request.
      const created=db.prepare(`INSERT INTO users(id,name,email,password_hash,role)
        SELECT ?,?,?,?, 'developer' WHERE NOT EXISTS (SELECT 1 FROM users)`)
        .run(id,b.name.trim(),b.email.trim().toLowerCase(),passwordHash(b.password));
      if(!created.changes)return reply(res,403,{error:'Setup already completed'});
      log(id,'initial_setup',id);
      setSession(req,res,id);return reply(res,201,{user:safe(getUser.get(id))});
    }
    if(pathname==='/api/auth/login' && method==='POST'){
      const b=await readBody(req);const email=String(b.email||'').trim().toLowerCase(), ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0];const key=ip+'|'+email.slice(0,254);
      if(!throttle(key))return reply(res,429,{error:'Too many attempts. Try again later.'});
      const row=byEmail.get(email);if(!row || !row.active || !verify(String(b.password||''),row.password_hash)){failed(key);return reply(res,401,{error:'Invalid email or password'});}
      success(key);
      if (maintenanceEnabled() && row.role !== 'developer') {
        return reply(res,503,{code:'MAINTENANCE',error:'The site is temporarily unavailable while maintenance or an update is in progress.'});
      }
      setSession(req,res,row.id);log(row.id,'login',row.id);return reply(res,200,{user:safe(row)});
    }
    const actor=current(req);if(!actor)return reply(res,401,{error:'Sign in required'});
    if(pathname==='/api/auth/logout' && method==='POST'){clearSession(req,res);return reply(res,200,{ok:true});}
    if(pathname==='/api/auth/password' && method==='POST'){
      const b=await readBody(req),row=byEmail.get(actor.email);
      if(!verify(String(b.oldPassword||''),row.password_hash))return reply(res,401,{error:'Current password incorrect'});
      if(!validPassword(b.newPassword))return reply(res,400,{error:'New password must be 12–128 characters'});
      db.prepare('UPDATE users SET password_hash=?,must_change=0 WHERE id=?').run(passwordHash(b.newPassword),actor.id);
      db.prepare('DELETE FROM sessions WHERE user_id=?').run(actor.id);setSession(req,res,actor.id);log(actor.id,'password_change',actor.id);
      return reply(res,200,{user:safe(getUser.get(actor.id))});
    }
    if(actor.must_change)return reply(res,403,{error:'Change your temporary password first'});
    if(pathname==='/api/auth/users' && method==='GET'){
      if(!['developer','owner','administrator'].includes(actor.role))return reply(res,403,{error:'Permission denied'});
      const privileged=actor.role==='developer';
      const rows=db.prepare(`SELECT id,name,email,role,active,must_change,created_at FROM users ORDER BY created_at`).all()
        .filter(row=>privileged || row.id===actor.id || canManage(actor,row.role));
      return reply(res,200,{users:rows});
    }
    if(pathname==='/api/auth/users' && method==='POST'){
      const b=await readBody(req);
      const manager=getUser.get(actor.id);
      if(!manager?.active || manager.must_change || !STAFF_ROLES.includes(b.role)||!canManage(manager,b.role))return reply(res,403,{error:'Cannot create this role'});
      if(!validName(b.name)||!validEmail(b.email)||!validPassword(b.password))return reply(res,400,{error:'Name, email or temporary password invalid (12+ characters)'});
      if(byEmail.get(b.email.trim()))return reply(res,409,{error:'Email is already used'});
      const id=randomUUID();insert.run(id,b.name.trim(),b.email.trim().toLowerCase(),passwordHash(b.password),b.role,1);log(actor.id,'user_create',id,b.name.trim());
      return reply(res,201,{user:safe(getUser.get(id))});
    }
    const match=pathname.match(/^\/api\/auth\/users\/([a-f0-9-]+)$/);
    if(match && method==='PATCH'){
      const target=getUser.get(match[1]);if(!target)return reply(res,404,{error:'User not found'});
      if(target.id===actor.id || target.role==='developer' || !canManage(actor,target.role))return reply(res,403,{error:'Cannot modify this account'});
      const b=await readBody(req);if(typeof b.active!=='boolean')return reply(res,400,{error:'Only active=true/false supported'});
      db.prepare('UPDATE users SET active=? WHERE id=?').run(Number(b.active),target.id);
      if(!b.active)db.prepare('DELETE FROM sessions WHERE user_id=?').run(target.id);
      log(actor.id,b.active?'user_enable':'user_disable',target.id,target.name);return reply(res,200,{user:safe(getUser.get(target.id))});
    }
    return reply(res,404,{error:'Not found'});
  }
  return {current,handle,reply,log,history};
}
module.exports={setupAuth};
