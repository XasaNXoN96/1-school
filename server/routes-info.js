'use strict';
// Информация для родителей и гостей: меню столовой, звонки и подвоз, документы.
const fs = require('node:fs');
const path = require('node:path');
const { HttpError } = require('./http');
const { getSettings } = require('./db');
const { localNow } = require('./attendance');
const V = require('./validate');

const DOC_FILE = /^[a-f0-9]{32}\.(pdf|doc|docx|xls|xlsx)$/;

function infoRoutes({ db, uploadsDir }) {
  const { routes, get, post, put, del } = V.makeRouter();
  const one = (sql, ...p) => db.prepare(sql).get(...p);
  const all = (sql, ...p) => db.prepare(sql).all(...p);
  const run = (sql, ...p) => db.prepare(sql).run(...p);
  const today = () => localNow(new Date(), getSettings(db).timezone).date;

  // ---------- звонки ----------
  const bellRows = () => all('SELECT id, shift, number, start_time, end_time FROM bells ORDER BY shift, number');
  get('/api/public/bells', 'public', () => ({ bells: bellRows() }));
  get('/api/bells', 'manager', () => ({ bells: bellRows() }));
  put('/api/bells', 'manager', ({ body }) => {
    if (!Array.isArray(body.bells) || body.bells.length > 40) throw new HttpError(400, 'Не более 40 звонков');
    const rows = body.bells.map((b) => ({ shift: V.int(b.shift, 1, 1, 3), number: V.int(b.number, 1, 1, 12), start_time: V.hhmm(b.start_time), end_time: V.hhmm(b.end_time) }));
    for (const r of rows) if (r.end_time <= r.start_time) throw new HttpError(400, `Урок ${r.number}: конец раньше начала`);
    db.exec('BEGIN');
    try {
      run('DELETE FROM bells');
      for (const r of rows) run('INSERT INTO bells (shift, number, start_time, end_time) VALUES (?,?,?,?)', r.shift, r.number, r.start_time, r.end_time);
      db.exec('COMMIT');
    } catch (e) { db.exec('ROLLBACK'); throw e; }
    return { ok: true };
  });
  // ---------- документы ----------
  const docs = () => all('SELECT id, title, category, description, file, original_name, created_at FROM documents ORDER BY category, id DESC').map((d) => {
    let size = 0; try { size = fs.statSync(path.join(uploadsDir, d.file)).size; } catch { /* файл мог быть удалён */ }
    return { ...d, size };
  });
  get('/api/public/documents', 'public', () => docs());
  get('/api/documents', 'manager', () => docs());
  post('/api/documents', 'manager', ({ body }) => {
    const file = V.str(body.file, 100, true, 'файл');
    if (!DOC_FILE.test(file)) throw new HttpError(400, 'Некорректный файл');
    if (!fs.existsSync(path.join(uploadsDir, file))) throw new HttpError(400, 'Файл не загружен');
    const r = run('INSERT INTO documents (title, category, description, file, original_name) VALUES (?,?,?,?,?)', V.str(body.title, 150, true, 'название'), V.str(body.category, 60), V.str(body.description, 300), file, V.str(body.original_name, 120).replace(/[\\/<>"]/g, ''));
    return { ok: true, id: Number(r.lastInsertRowid) };
  });
  del('/api/documents/:id', 'manager', ({ params }) => {
    const d = V.must(one('SELECT * FROM documents WHERE id=?', params.id));
    run('DELETE FROM documents WHERE id=?', d.id);
    if (DOC_FILE.test(d.file)) fs.rmSync(path.join(uploadsDir, d.file), { force: true });
    return { ok: true };
  });

  return { routes };
}

module.exports = { infoRoutes, DOC_FILE };
