"use strict";
// Node.js 22.13+ only; no npm packages required.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { randomUUID } = require('node:crypto');
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || ((process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_ENVIRONMENT_NAME) ? '0.0.0.0' : '127.0.0.1');
const ACCESS_TOKEN = process.env.MD_HELLAS_TOKEN || '';
const TRANSLATION_KEY = process.env.AZURE_TRANSLATOR_KEY || '';
const TRANSLATION_REGION = process.env.AZURE_TRANSLATOR_REGION || '';
const TRANSLATION_ENDPOINT = 'https://api.cognitive.microsofttranslator.com/translate';
const volumePath = process.env.RAILWAY_VOLUME_MOUNT_PATH;
const dbDir = path.resolve(process.env.DB_DIR || volumePath || path.join(ROOT, 'database'));
if (process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_ENVIRONMENT_NAME) {
  if (!volumePath || !path.isAbsolute(volumePath) || !fs.existsSync(volumePath)) {
    throw Error('Attach a Railway Volume before starting the SQLite service.');
  }
  const relative = path.relative(volumePath, dbDir);
  if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
    throw Error('DB_DIR must point to the Railway Volume or a directory inside it.');
  }
}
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
if (!cols.includes('specialization')) db.exec("ALTER TABLE positions ADD COLUMN specialization TEXT NOT NULL DEFAULT ''");
const allPartners = db.prepare('SELECT * FROM partners ORDER BY name COLLATE NOCASE');
const rawPositions = db.prepare('SELECT * FROM positions ORDER BY title COLLATE NOCASE');
const getPartner = db.prepare('SELECT * FROM partners WHERE id=?');

const addPartner = db.prepare('INSERT INTO partners(id,name,sector,city,contact,email,createdAt) VALUES (?,?,?,?,?,?,?)');
const editPartner = db.prepare('UPDATE partners SET name=?,sector=?,city=?,contact=?,email=? WHERE id=?');
const removePartner = db.prepare('DELETE FROM partners WHERE id=?');
const addPosition = db.prepare('INSERT INTO positions(id,partnerId,title,openings,status,createdAt,specialization) VALUES (?,?,?,?,?,?,?)');
const editPosition = db.prepare('UPDATE positions SET partnerId=?,title=?,openings=?,status=?,specialization=? WHERE id=?');
const removePosition = db.prepare('DELETE FROM positions WHERE id=?');
const {setupAuth} = require('./auth-server');
db.exec(`CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  maintenance INTEGER NOT NULL CHECK (maintenance IN (0, 1))
);
INSERT OR IGNORE INTO site_settings VALUES (1, 0);`);
const maintenanceSetting = db.prepare('SELECT maintenance FROM site_settings WHERE id = 1');
const setMaintenance = db.prepare('UPDATE site_settings SET maintenance = ? WHERE id = 1');
const maintenanceEnabled = () => Boolean(maintenanceSetting.get().maintenance);
const auth = setupAuth(db, ACCESS_TOKEN, maintenanceEnabled);
const students = require('./students-server').setupStudents(db, send, auth.log);
const {setupPlacements, transact} = require('./placements-server');
const placements = setupPlacements(db, auth.log);
const archive = require("./student-archive-server").setupStudentArchive(db, auth.log);
const applications = require("./applications-server")(db,send,auth.log,students);
const allPositions = db.prepare('SELECT * FROM position_availability ORDER BY title COLLATE NOCASE');
const getPosition = db.prepare('SELECT * FROM position_availability WHERE id=?');
if(!ACCESS_TOKEN && db.prepare('SELECT COUNT(*) AS n FROM users').get().n===0){
  console.error('First-time setup requires MD_HELLAS_TOKEN. Refusing to start.');
  process.exit(1);
}
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png'};
function send(res, code, data) {
  res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(data));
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
  return { partnerId:body.partnerId, title:body.title.trim(), openings:body.openings, status,
    specialization:body.specialization===undefined ? undefined : validateSpecialization(body.specialization) };
}
function validateSpecialization(value) {
  if (typeof value !== 'string' || value.trim().length > 120) throw Error('Invalid position specialization');
  return value.trim();
}
function readBody(req) {
  return new Promise((resolve,reject) => {
    const chunks = [];
    let bytes = 0;
    req.on('data', chunk => {
      bytes += chunk.length;
      if (bytes > 1000000) {
        reject(Error('Request too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (bytes > 1000000) return;
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error();
        resolve(body);
      } catch { reject(Error('Invalid JSON object')); }
    });
    req.on('error', reject);
  });
}
const workbookImport = require('./workbook-import').setupWorkbookImport(db, {
  students,
  partners: {
    list: () => allPartners.all(),
    validate: validatePartner,
    insert: (record, id, stamp) => addPartner.run(id, record.name, record.sector, record.city, record.contact, record.email, stamp)
  },
  positions: {
    list: () => rawPositions.all(),
    validate: validatePosition,
    insert: (record, id, stamp) => addPosition.run(id, record.partnerId, record.title, record.openings, record.status, stamp, record.specialization)
  }
}, auth.log);

const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      const user = auth.current(req);
      if (url.pathname === '/api/maintenance') {
        if (!user) return send(res,401,{error:'Sign in required'});
        if (user.role !== 'developer' || user.must_change) return send(res,403,{error:'Permission denied'});
        if (req.method === 'GET') return send(res,200,{maintenance:maintenanceEnabled()});
        if (req.method !== 'PUT') return send(res,405,{error:'Method not allowed'});
        const origin = req.headers.origin;
        if (origin && origin !== `https://${req.headers.host}` && origin !== `http://${req.headers.host}`) {
          return send(res,403,{error:'Origin denied'});
        }
        const {enabled} = await readBody(req);
        const actor = auth.current(req);
        if (actor?.role !== 'developer' || actor.must_change) return send(res,403,{error:'Permission denied'});
        if (typeof enabled !== 'boolean') return send(res,400,{error:'Invalid maintenance setting'});
        transact(db, () => {
          if (maintenanceEnabled() === enabled) return;
          setMaintenance.run(Number(enabled));
          auth.log(actor.id, enabled ? 'Maintenance mode enabled' : 'Maintenance mode disabled', null);
        });
        return send(res,200,{maintenance:maintenanceEnabled()});
      }

      const readAuthorizedBody = async (request) => {
        const body = await readBody(request);
        if (maintenanceEnabled() && user?.role !== 'developer') {
          const error = Error('Maintenance started while reading the request');
          error.code = 'MAINTENANCE';
          throw error;
        }
        return body;
      };
      const accessRoute = ['/api/auth/status', '/api/auth/login', '/api/auth/logout'].includes(url.pathname);
      if (maintenanceEnabled() && user?.role !== 'developer' && !accessRoute) {
        return send(res,503,{code:'MAINTENANCE',error:'The site is temporarily unavailable while maintenance or an update is in progress.'});
      }
      // Public, read-only presentation data. Never publish contact details,
      // email addresses, user accounts, or server configuration.
      if (url.pathname === '/api/public/applications') return applications(req,res,url,user,()=>!maintenanceEnabled());
      if (url.pathname === '/api/public/data') {
        if (req.method !== 'GET') return send(res,405,{error:'Read-only public endpoint'});
        const publicPartners=allPartners.all().map(({id,name,sector,city})=>({id,name,sector,city}));
        const publicPositions=allPositions.all().map(({id,partnerId,title,openings,status})=>({id,partnerId,title,openings,status}));
        return send(res,200,{partners:publicPartners,positions:publicPositions,mode:'guest'});
      }
      if (url.pathname.startsWith('/api/auth/')) return await auth.handle(req,res,url.pathname,accessRoute ? readBody : readAuthorizedBody);
      if(!user) return send(res,401,{error:'Sign in required'});
      if(user.must_change && url.pathname!=='/api/i18n-config') return send(res,403,{error:'Change your temporary password first'});
      if(req.method!=='GET') {
        const origin=req.headers.origin;
        if(origin && new URL(origin).host!==req.headers.host) return send(res,403,{error:'Origin denied'});
      }
      if (/^\/api\/(applications|documents)(\/|$)/.test(url.pathname)) return applications(req,res,url,user,()=>!maintenanceEnabled()||user.role==='developer');
      if (url.pathname === '/api/history' && req.method === 'GET') {
        if (user.role === 'employee') return send(res, 403, {error:'Insufficient permissions'});
        return send(res, 200, auth.history.all());
      }
      if (url.pathname === '/api/analytics' && req.method === 'GET') {
        return send(res, 200, {...placements.analytics(), applications:db.prepare("SELECT status, COUNT(*) AS count FROM applications GROUP BY status").all()});
      }
      if (url.pathname === '/api/placements' && req.method === 'GET') {
        return send(res, 200, placements.list());
      }
      const placementRoute = url.pathname.match(/^\/api\/placements(?:\/([a-f0-9-]{36}))?$/);
      if (placementRoute && (placementRoute[1] ? req.method === 'PATCH' : req.method === 'POST')) {
        const body = await readAuthorizedBody(req);
        const result = placementRoute[1] ? placements.changeStatus(placementRoute[1], body.status, user.id)
          : placements.assign(body, user.id);
        return send(res, result.code, result.data ?? {error: result.error});
      }
      if (url.pathname === '/api/workbook/import' && req.method === 'POST') {
        const body = await readAuthorizedBody(req);
        const result = workbookImport(body, user.id);
        return send(res, result.error ? 400 : 200, result);
      }
      if (url.pathname === '/api/student-archive' && req.method === 'GET') {
        return send(res, 200, archive.rankedStudents());
      }
      const archiveRoute = url.pathname.match(/^\/api\/students\/([a-f0-9-]{36})\/(archive|ratings)$/);
      const studentDeletion = req.method === 'DELETE' && url.pathname.match(/^\/api\/students\/([a-f0-9-]{36})$/);
      if ((archiveRoute && req.method === 'POST') || studentDeletion) {
        let result;
        if (studentDeletion) {
          result = archive.deleteStudent(studentDeletion[1], user.id);
        } else {
          const body = await readAuthorizedBody(req);
          const [, id, action] = archiveRoute;
          result = action === 'archive' ? archive.archiveStudent(id, body, user.id) : archive.rateStudent(id, body, user.id);
        }
        return send(res, result.code, result.data ?? {error:result.error});
      }
      if (/^\/api\/students(?:\/|$)/.test(url.pathname)) {
        return await students.handleStudents(req, res, url.pathname, readAuthorizedBody, user.id);
      }
      if (url.pathname === '/api/i18n-config' && req.method === 'GET') {
        return send(res,200,{cloudEnabled:Boolean(TRANSLATION_KEY && TRANSLATION_REGION)});
      }

      if (url.pathname === '/api/translate' && req.method === 'POST') {
        if (!TRANSLATION_KEY || !TRANSLATION_REGION) return send(res,503,{error:'Cloud translation has not been configured'});
        const body = await readAuthorizedBody(req);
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
        const body=await readAuthorizedBody(req);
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
          if(!existingPositionIds.has(row.id)) { pendingPositions.push({id:row.id,partnerId,title:row.title.trim(),openings,status,specialization:validateSpecialization(row.specialization ?? '')}); existingPositionIds.add(row.id); }
        }
        db.exec('BEGIN IMMEDIATE');
        try {
          const stamp=new Date().toISOString();
          for(const p of pendingPartners) addPartner.run(p.id,p.name,p.sector,p.city,p.contact,p.email,stamp);
          for(const p of pendingPositions) addPosition.run(p.id,p.partnerId,p.title,p.openings,p.status,stamp,p.specialization);
          if (pendingPartners.length || pendingPositions.length) auth.log(user.id, "Browser data import", null, `${pendingPartners.length} / ${pendingPositions.length}`);
          db.exec('COMMIT');
        } catch(error) { db.exec('ROLLBACK'); throw error; }
        return send(res,200,{ok:true,partnersImported:pendingPartners.length,positionsImported:pendingPositions.length});
      }
      if (!['partners','positions'].includes(entity) || parts.length > 3) return send(res,404,{error:'Not found'});
      if (req.method === 'GET' && !id) return send(res,200,entity==='partners'?allPartners.all():allPositions.all());
      if (!['POST','PUT','DELETE'].includes(req.method)) return send(res,405,{error:'Method not allowed'});
      if (req.method==='POST' && id || req.method!=='POST' && !id) return send(res,400,{error:'Invalid route'});
      if (req.method === 'DELETE' && user.role === 'employee') {
        return send(res,403,{error:'Only administrators can delete records'});
      }
      const body = req.method === 'DELETE' ? null : await readAuthorizedBody(req);
      const result = transact(db, () => {
        const isPartner = entity === 'partners';
        const find = isPartner ? getPartner : getPosition;
        const original = id ? find.get(id) : null;
        const label = isPartner ? 'Partner' : 'Position';
        if (id && !original) return {code:404, data:{error:'Record not found'}};
        if (req.method === 'DELETE') {
          if (isPartner ? placements.forPartner.get(id) : original.assigned) {
            return {code:409, data:{error:'Close the active placements before deleting this record.'}};
          }
          (isPartner ? removePartner : removePosition).run(id);
          if(isPartner && typeof body.notes==='string') db.prepare('UPDATE partners SET notes=? WHERE id=?').run(body.notes.slice(0,10000),recordId);
        auth.log(user.id, label + ' deleted', id, original.name ?? original.title);
          return {code:200, data:{ok:true}};
        }
        const data = isPartner ? validatePartner(body) : validatePosition(body);
        if (!isPartner && original && data.openings < original.assigned) {
          return {code:409, data:{error:'Total places cannot be below the number of active placements.'}};
        }
        const recordId = id || randomUUID();
        if (!id) {
          const stamp = new Date().toISOString();
          if (isPartner) addPartner.run(recordId,data.name,data.sector,data.city,data.contact,data.email,stamp);
          else addPosition.run(recordId,data.partnerId,data.title,data.openings,data.status,stamp,data.specialization ?? "");
        } else if (isPartner) {
          editPartner.run(data.name,data.sector,data.city,data.contact,data.email,id);
        } else {
          editPosition.run(data.partnerId,data.title,data.openings,data.status,data.specialization ?? original.specialization,id);
        }
        if(isPartner && typeof body.notes==='string') db.prepare('UPDATE partners SET notes=? WHERE id=?').run(body.notes.slice(0,10000),recordId);
        auth.log(user.id, label + (id ? ' updated' : ' created'), recordId, data.name ?? data.title);
        return {code:id ? 200 : 201, data:find.get(recordId)};
      });
      return send(res,result.code,result.data);
    }
    if(req.method!=='GET' && req.method!=='HEAD') return send(res,405,{error:'Method not allowed'});
    const permitted = {'/apply.html':'apply.html','/applications.js':'applications.js','/apply.js':'apply.js','/':'index.html','/index.html':'index.html','/style.css':'style.css','/script.js':'script.js','/auth.js':'auth.js','/i18n.js':'i18n.js','/countries.js':'countries.js','/ui-v22.js':'ui-v22.js','/students.js':'students.js','/student-archive.js':'student-archive.js','/workbook.js':'workbook.js','/placements.js':'placements.js','/workbook-xlsx.js':'workbook-xlsx.js','/jszip.min.js':'jszip.min.js'};
    const file = permitted[url.pathname];
    if(!file) return send(res,404,{error:'Not found'});
    res.writeHead(200, {'Content-Type':mime[path.extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD') return res.end();
    fs.createReadStream(path.join(ROOT,file)).pipe(res);
  } catch (err) {
    if (err.code === 'MAINTENANCE') {
      return send(res,503,{code:'MAINTENANCE',error:'The site is temporarily unavailable while maintenance or an update is in progress.'});
    }
    console.error(err);
    const invalid = /Invalid|Select|Openings|too large|existing|integer/.test(err.message);
    send(res,err.message==='Request too large'?413:invalid?400:500,{error:invalid?err.message:'Server error'});
  }
});
server.listen(PORT, HOST, () => console.log(`MD HELLAS running at http://${HOST}:${PORT} (SQLite: ${path.join(dbDir,'placement.db')})`));
