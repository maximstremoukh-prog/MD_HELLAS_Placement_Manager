"use strict";
// Node.js 22.13+ only; no npm packages required.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { randomUUID, timingSafeEqual } = require('node:crypto');
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.RAILWAY_ENVIRONMENT ? '0.0.0.0' : '127.0.0.1');
const ACCESS_TOKEN = process.env.MD_HELLAS_TOKEN || '';
const TRANSLATION_KEY = process.env.AZURE_TRANSLATOR_KEY || '';
const TRANSLATION_REGION = process.env.AZURE_TRANSLATOR_REGION || '';
const TRANSLATION_ENDPOINT = 'https://api.cognitive.microsofttranslator.com/translate';
const dbDir = process.env.DB_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(ROOT, 'database');
fs.mkdirSync(dbDir, { recursive: true });
const db = new DatabaseSync(path.join(dbDir, 'placement.db'));
db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS partners (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, sector TEXT NOT NULL, city TEXT NOT NULL,
 contact TEXT NOT NULL, email TEXT NOT NULL, createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS positions (
 id TEXT PRIMARY KEY, partnerId TEXT NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
 title TEXT NOT NULL, openings INTEGER NOT NULL CHECK(openings >= 0 AND openings <= 100000),
 status TEXT NOT NULL DEFAULT 'Open' CHECK(status IN ('Open','Filled')),
 createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);`);
const cols = db.prepare('PRAGMA table_info(positions)').all().map(c => c.name);
if (!cols.includes('status')) db.exec("ALTER TABLE positions ADD COLUMN status TEXT NOT NULL DEFAULT 'Open' CHECK(status IN ('Open','Filled'))");
const allPartners = db.prepare('SELECT * FROM partners ORDER BY name COLLATE NOCASE');
const allPositions = db.prepare('SELECT * FROM positions ORDER BY title COLLATE NOCASE');
const getPartner = db.prepare('SELECT * FROM partners WHERE id=?');
const getPosition = db.prepare('SELECT * FROM positions WHERE id=?');
const addPartner = db.prepare('INSERT INTO partners(id,name,sector,city,contact,email,createdAt) VALUES (?,?,?,?,?,?,?)');
const editPartner = db.prepare('UPDATE partners SET name=?,sector=?,city=?,contact=?,email=? WHERE id=?');
const removePartner = db.prepare('DELETE FROM partners WHERE id=?');
const addPosition = db.prepare('INSERT INTO positions(id,partnerId,title,openings,status,createdAt) VALUES (?,?,?,?,?,?)');
const editPosition = db.prepare('UPDATE positions SET partnerId=?,title=?,openings=?,status=? WHERE id=?');
const removePosition = db.prepare('DELETE FROM positions WHERE id=?');
const {setupAuth} = require('./auth-server');
const auth = setupAuth(db, ACCESS_TOKEN);
if(!ACCESS_TOKEN && db.prepare('SELECT COUNT(*) AS n FROM users').get().n===0){
  console.error('First-time setup requires MD_HELLAS_TOKEN. Refusing to start.');
  process.exit(1);
}
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png'};
function send(res, code, data) {
  res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(data));
}
function checkToken(req) {
  if (!ACCESS_TOKEN) return true;
  const provided = req.headers['x-app-token'] || '';
  const a = Buffer.from(String(provided)); const b = Buffer.from(ACCESS_TOKEN);
  return a.length === b.length && timingSafeEqual(a, b);
}
function validatePartner(body) {
  const result = {};
  for (const key of ['name','sector','city','contact','email']) {
    if (typeof body[key] !== 'string' || !body[key].trim() || body[key].trim().length > (key==='email' ? 254 : 120)) throw Error(`Invalid ${key}`);
    result[key] = body[key].trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) throw Error('Invalid email');
  return result;
}
function validatePosition(body) {
  if (!body || typeof body.partnerId !== 'string' || !getPartner.get(body.partnerId)) throw Error('Select an existing partner');
  if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 120) throw Error('Invalid job title');
  if (!Number.isInteger(body.openings) || body.openings < 0 || body.openings > 100000) throw Error('Openings must be an integer between 0 and 100000');
  const status = body.status || (body.openings === 0 ? 'Filled' : 'Open');
  if (!['Open','Filled'].includes(status)) throw Error('Invalid status');
  return { partnerId:body.partnerId, title:body.title.trim(), openings:body.openings, status };
}
function readBody(req) {
  return new Promise((resolve,reject) => {
    let raw='';
    req.on('data', chunk => { raw += chunk; if (raw.length > 1000000) { reject(Error('Request too large')); req.destroy(); }});
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { reject(Error('Invalid JSON')); } });
    req.on('error', reject);
  });
}
const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      // Public, read-only presentation data. Never publish contact details,
      // email addresses, user accounts, or server configuration.
      if (url.pathname === '/api/public/data') {
        if (req.method !== 'GET') return send(res,405,{error:'Read-only public endpoint'});
        const publicPartners=allPartners.all().map(({id,name,sector,city})=>({id,name,sector,city}));
        const publicPositions=allPositions.all().map(({id,partnerId,title,openings,status})=>({id,partnerId,title,openings,status}));
        return send(res,200,{partners:publicPartners,positions:publicPositions,mode:'guest'});
      }
      if (url.pathname.startsWith('/api/auth/')) return auth.handle(req,res,url.pathname,readBody);
      const user = auth.current(req);
      if(!user) return send(res,401,{error:'Sign in required'});
      if(user.must_change && url.pathname!=='/api/i18n-config') return send(res,403,{error:'Change your temporary password first'});
      if(req.method!=='GET') {
        const origin=req.headers.origin;
        if(origin && new URL(origin).host!==req.headers.host) return send(res,403,{error:'Origin denied'});
      }
      if (url.pathname === '/api/i18n-config' && req.method === 'GET') {
        return send(res,200,{cloudEnabled:Boolean(TRANSLATION_KEY && TRANSLATION_REGION)});
      }

      if (url.pathname === '/api/translate' && req.method === 'POST') {
        if (!TRANSLATION_KEY || !TRANSLATION_REGION) return send(res,503,{error:'Cloud translation has not been configured'});
        const body = await readBody(req);
        if (!body || typeof body.target !== 'string' || !/^[a-zA-Z]{2,3}(?:-[a-zA-Z]{2,8})?$/.test(body.target)
          || !Array.isArray(body.texts) || body.texts.length > 60
          || body.texts.some(t=>typeof t!=='string' || t.length>250)) {
          return send(res,400,{error:'Invalid translation request'});
        }
        const endpoint=new URL(TRANSLATION_ENDPOINT);
        endpoint.searchParams.set('api-version','3.0');
        endpoint.searchParams.set('from','en');
        endpoint.searchParams.set('to',body.target);
        const controller=new AbortController();
        const timer=setTimeout(()=>controller.abort(),12000);
        try {
          const result=await fetch(endpoint,{
            method:'POST',signal:controller.signal,
            headers:{'Content-Type':'application/json','Ocp-Apim-Subscription-Key':TRANSLATION_KEY,
              'Ocp-Apim-Subscription-Region':TRANSLATION_REGION},
            body:JSON.stringify(body.texts.map(Text=>({Text})))
          });
          if(!result.ok) return send(res,502,{error:'Translation provider rejected this language or request'});
          const payload=await result.json();
          return send(res,200,{translations:payload.map(item=>item.translations?.[0]?.text || '')});
        } catch(error) {
          return send(res,502,{error:'Translation provider is currently unreachable'});
        } finally {clearTimeout(timer);}
      }
      const parts = url.pathname.split('/').filter(Boolean);
      const [,entity,id] = parts;
      if (entity === 'data' && req.method === 'GET' && !id) return send(res,200,{partners:allPartners.all(),positions:allPositions.all()});
      if (entity === 'import' && req.method === 'POST' && !id) {
        if(!['developer','owner'].includes(user.role)) return send(res,403,{error:'Insufficient permissions'});
        const body=await readBody(req);
        if (!Array.isArray(body.partners) || !Array.isArray(body.positions) || body.partners.length>20000 || body.positions.length>50000) return send(res,400,{error:'Invalid import data'});
        const existingPartnerIds = new Set(allPartners.all().map(x=>x.id));
        const existingPositionIds = new Set(allPositions.all().map(x=>x.id));
        const pendingPartners = [];
        const pendingPositions = [];
        for(const row of body.partners) {
          if (!row || typeof row.id !== 'string' || !row.id || row.id.length>120) return send(res,400,{error:'Partner ID invalid'});
          const data=validatePartner(row);
          if (!existingPartnerIds.has(row.id)) { pendingPartners.push({...data,id:row.id}); existingPartnerIds.add(row.id); }
        }
        for(const row of body.positions) {
          if (!row || typeof row.id!=='string' || !row.id || row.id.length>120) return send(res,400,{error:'Position ID invalid'});
          if (!existingPartnerIds.has(String(row.partnerId))) return send(res,400,{error:'Missing partner for imported position'});
          const partnerId=String(row.partnerId);
          if(typeof row.title!=='string' || !row.title.trim() || row.title.trim().length>120) return send(res,400,{error:'Invalid imported job title'});
          const openings=Number(row.openings);
          if(!Number.isInteger(openings) || openings<0 || openings>100000) return send(res,400,{error:'Invalid imported openings'});
          const status=['Open','Filled'].includes(row.status) ? row.status : (openings>0?'Open':'Filled');
          if(!existingPositionIds.has(row.id)) { pendingPositions.push({id:row.id,partnerId,title:row.title.trim(),openings,status}); existingPositionIds.add(row.id); }
        }
        db.exec('BEGIN IMMEDIATE');
        try {
          const stamp=new Date().toISOString();
          for(const p of pendingPartners) addPartner.run(p.id,p.name,p.sector,p.city,p.contact,p.email,stamp);
          for(const p of pendingPositions) addPosition.run(p.id,p.partnerId,p.title,p.openings,p.status,stamp);
          db.exec('COMMIT');
        } catch(error) { db.exec('ROLLBACK'); throw error; }
        return send(res,200,{ok:true,partnersImported:pendingPartners.length,positionsImported:pendingPositions.length});
      }
      if (!['partners','positions'].includes(entity) || parts.length > 3) return send(res,404,{error:'Not found'});
      if (req.method === 'GET' && !id) return send(res,200,entity==='partners'?allPartners.all():allPositions.all());
      if (!['POST','PUT','DELETE'].includes(req.method)) return send(res,405,{error:'Method not allowed'});
      if (req.method==='POST' && id || req.method!=='POST' && !id) return send(res,400,{error:'Invalid route'});
      const original = id ? (entity==='partners' ? getPartner.get(id) : getPosition.get(id)) : null;
      if (req.method!=='POST' && !original) return send(res,404,{error:'Record not found'});
      if (req.method==='DELETE') {
        if(user.role==='employee')return send(res,403,{error:'Only administrators can delete records'});
        if(entity==='partners') removePartner.run(id); else removePosition.run(id);
        return send(res,200,{ok:true});
      }
      const body = await readBody(req);
      const data = entity==='partners' ? validatePartner(body) : validatePosition(body);
      if(req.method==='POST') {
        const newId=randomUUID(); const createdAt=new Date().toISOString();
        if(entity==='partners') addPartner.run(newId,data.name,data.sector,data.city,data.contact,data.email,createdAt);
        else addPosition.run(newId,data.partnerId,data.title,data.openings,data.status,createdAt);
        return send(res,201,entity==='partners'?getPartner.get(newId):getPosition.get(newId));
      }
      if(entity==='partners') editPartner.run(data.name,data.sector,data.city,data.contact,data.email,id);
      else editPosition.run(data.partnerId,data.title,data.openings,data.status,id);
      return send(res,200,entity==='partners'?getPartner.get(id):getPosition.get(id));
    }
    if(req.method!=='GET' && req.method!=='HEAD') return send(res,405,{error:'Method not allowed'});
    const permitted = {'/':'index.html','/index.html':'index.html','/style.css':'style.css','/script.js':'script.js','/auth.js':'auth.js','/i18n.js':'i18n.js','/countries.js':'countries.js','/ui-v22.js':'ui-v22.js'};
    const file = permitted[url.pathname];
    if(!file) return send(res,404,{error:'Not found'});
    res.writeHead(200, {'Content-Type':mime[path.extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD') return res.end();
    fs.createReadStream(path.join(ROOT,file)).pipe(res);
  } catch (err) {
    console.error(err);
    const invalid = /Invalid|Select|Openings|too large|existing|integer/.test(err.message);
    send(res,invalid?400:500,{error:invalid?err.message:'Server error'});
  }
});
server.listen(PORT, HOST, () => console.log(`MD HELLAS running at http://${HOST}:${PORT} (SQLite: ${path.join(dbDir,'placement.db')})`));
