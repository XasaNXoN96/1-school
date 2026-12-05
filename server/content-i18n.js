'use strict';
// Переводы содержимого сайта (страницы, новости, достижения и т. д.) на русский и английский.
// Оригинал хранится на узбекском (язык по умолчанию); переводы лежат в таблице translations.
const { HttpError } = require('./http');
const V = require('./validate');

const LANGS = ['ru', 'en'];
// таблица → { ключ строки, поля }
const SPEC = {
  pages: { key: 'slug', fields: ['title', 'body'] },
  news: { key: 'id', fields: ['title', 'summary', 'body'] },
  achievements: { key: 'id', fields: ['title', 'description'] },
  media: { key: 'id', fields: ['title', 'caption', 'tour'] },
  documents: { key: 'id', fields: ['title', 'category', 'description'] },
  students: { key: 'id', fields: ['best_note'] },
  events: { key: 'id', fields: ['title', 'description', 'place'] },
  faq: { key: 'id', fields: ['question', 'answer'] },
  users: { key: 'id', fields: ['subject', 'bio', 'best_note'] },
  settings: { key: 'key', fields: ['value'] },
};
const SETTING_KEYS = ['motto', 'work_hours', 'school_name', 'city', 'address'];
// публичные адреса → какую таблицу локализовать
const ROUTES = [
  [/^\/api\/public\/pages\/[^/]+$/, 'pages'], [/^\/api\/public\/news(\/\d+)?$/, 'news'], [/^\/api\/public\/(media|tour)$/, 'media'],
  [/^\/api\/public\/achievements$/, 'achievements'], [/^\/api\/public\/documents$/, 'documents'], [/^\/api\/public\/events$/, 'events'], [/^\/api\/public\/faq$/, 'faq'], [/^\/api\/public\/teachers$/, 'users'],
];

function load(db, tbl, lang) {
  const m = new Map();
  for (const r of db.prepare('SELECT row_id, field, value FROM translations WHERE tbl=? AND lang=?').all(tbl, lang)) m.set(`${r.row_id}\u0000${r.field}`, r.value);
  return m;
}
function overlayRows(rows, tbl, m) {
  const { key, fields } = SPEC[tbl], one = !Array.isArray(rows), list = one ? [rows] : rows;
  for (const r of list) { if (!r) continue; for (const f of fields) { if (!(f in r)) continue; const v = m.get(`${r[key]}\u0000${f}`); if (v) r[f] = v; } }
  return rows;
}

// Применяется к ответам публичных GET-запросов, когда выбран ru/en.
function localize(db, lang, path, data) {
  if (!LANGS.includes(lang) || !data || typeof data !== 'object') return data;
  if (path === '/api/public/site') {
    const ms = load(db, 'settings', lang);
    for (const k of SETTING_KEYS) { const v = ms.get(`${k}\u0000value`); if (v && k in data) data[k] = v; }
    if (Array.isArray(data.pages)) overlayRows(data.pages, 'pages', load(db, 'pages', lang));
    return data;
  }
  if (path === '/api/public/spotlight') {
    const mu = load(db, 'users', lang); if (data.teacher) overlayRows(data.teacher, 'users', mu);
    if (data.student) overlayRows(data.student, 'students', load(db, 'students', lang));
    return data;
  }
  const hit = ROUTES.find(([re]) => re.test(path));
  if (hit) overlayRows(data, hit[1], load(db, hit[1], lang));
  return data;
}

function forgetRow(db, tbl, id) { try { db.prepare('DELETE FROM translations WHERE tbl=? AND row_id=?').run(tbl, String(id)); } catch { /* не критично */ } }

function contentI18nRoutes({ db }) {
  const { routes, get, put } = V.makeRouter();
  const spec = (tbl) => { const s = SPEC[tbl]; if (!s) throw new HttpError(400, 'Неизвестный раздел'); return s; };
  get('/api/translations', 'manager', ({ query }) => {
    const tbl = V.str(query.tbl, 30), id = V.str(query.id, 80); spec(tbl); const out = { ru: {}, en: {} };
    for (const r of db.prepare('SELECT lang, field, value FROM translations WHERE tbl=? AND row_id=?').all(tbl, id)) if (out[r.lang]) out[r.lang][r.field] = r.value;
    return out;
  });
  get('/api/translations/status', 'manager', ({ query }) => {
    const tbl = V.str(query.tbl, 30); spec(tbl); const out = { ru: [], en: [] };
    for (const r of db.prepare('SELECT DISTINCT lang, row_id FROM translations WHERE tbl=?').all(tbl)) if (out[r.lang]) out[r.lang].push(r.row_id);
    return out;
  });
  put('/api/translations', 'manager', ({ body }) => {
    const tbl = V.str(body.tbl, 30), id = V.str(body.id, 80), s = spec(tbl);
    if (tbl === 'settings' && !SETTING_KEYS.includes(id)) throw new HttpError(400, 'Этот параметр не переводится');
    const ins = db.prepare('INSERT INTO translations (tbl, row_id, field, lang, value) VALUES (?,?,?,?,?) ON CONFLICT(tbl,row_id,field,lang) DO UPDATE SET value=excluded.value');
    const del = db.prepare('DELETE FROM translations WHERE tbl=? AND row_id=? AND field=? AND lang=?');
    for (const lang of LANGS) for (const f of s.fields) {
      const v = body[lang] && typeof body[lang][f] === 'string' ? body[lang][f].trim().slice(0, 20000) : null;
      if (v === null) continue;
      if (v) ins.run(tbl, id, f, lang, v); else del.run(tbl, id, f, lang);
    }
    return { ok: true };
  });
  return { routes };
}
module.exports = { localize, forgetRow, contentI18nRoutes, SPEC, SETTING_KEYS };
