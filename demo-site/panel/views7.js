// Переводы содержимого сайта (ru / en). Оригинал — на узбекском.
import { T, h, api, icon, msg, guard, modal, table, tabs, fmtD } from './ui.js';
import { views } from './views.js';

const SRC = () => ({
  pages: { label: 'Страницы «О школе»', key: 'slug', title: 'title', fields: [['title', 'Заголовок'], ['body', 'Текст', 1]], load: () => api('GET', '/api/pages') },
  news: { label: 'Новости и объявления', key: 'id', title: 'title', fields: [['title', 'Заголовок'], ['summary', 'Кратко', 1], ['body', 'Текст', 1]], load: () => api('GET', '/api/news') },
  achievements: { label: 'Достижения', key: 'id', title: 'title', fields: [['title', 'Название'], ['description', 'Описание', 1]], load: async () => (await api('GET', '/api/achievements')).filter((a) => a.status === 'published') },
  events: { label: 'События', key: 'id', title: 'title', fields: [['title', 'Название'], ['description', 'Описание', 1], ['place', 'Место']], load: async () => (await api('GET', '/api/events')).filter((e) => e.audience === 'public') },
  faq: { label: 'Вопросы и ответы', key: 'id', title: 'question', fields: [['question', 'Вопрос'], ['answer', 'Ответ', 1]], load: () => api('GET', '/api/faq') },
  media: { label: 'Фото и видео', key: 'id', title: 'title', fields: [['title', 'Название'], ['caption', 'Подпись', 1], ['tour', 'Раздел экскурсии']], load: () => api('GET', '/api/media') },
  documents: { label: 'Документы', key: 'id', title: 'title', fields: [['title', 'Название'], ['category', 'Категория'], ['description', 'Описание', 1]], load: () => api('GET', '/api/documents') },
  users: { label: 'Учителя', key: 'id', title: 'full_name', fields: [['subject', 'Предмет'], ['bio', 'О себе', 1], ['best_note', 'Заслуги', 1]], load: async () => (await api('GET', '/api/users')).filter((u) => u.role === 'teacher' && u.show_public) },
  settings: { label: 'Основные тексты', key: 'key', title: 'label', fields: [['value', 'Текст']], load: async () => { const s = await api('GET', '/api/settings'); return [['motto', 'Девиз'], ['school_name', 'Название школы'], ['city', 'Город'], ['address', 'Адрес'], ['work_hours', 'Часы работы']].map(([key, label]) => ({ key, label, value: s[key] || '' })); } },
});

async function openTranslate(tbl, spec, row, onSaved) {
  const id = String(row[spec.key]);
  const cur = await api('GET', `/api/translations?tbl=${tbl}&id=${encodeURIComponent(id)}`);
  const inputs = { ru: {}, en: {} };
  const col = (lang, title) => h('div', { class: 'tr-col' }, h('h3', {}, title), ...spec.fields.map(([f, label, multi]) => {
    const el = h(multi ? 'textarea' : 'input', { rows: multi ? 8 : undefined, value: cur[lang][f] || '', placeholder: T('Пусто — покажется оригинал') }); if (multi) el.value = cur[lang][f] || ''; inputs[lang][f] = el;
    return h('label', { class: 'f' }, T(label), el);
  }));
  const orig = h('div', { class: 'tr-orig' }, h('h3', {}, T('Оригинал (узбекский)')), ...spec.fields.map(([f, label]) => h('div', { class: 'f' }, h('small', { class: 'muted' }, T(label)), h('div', { class: 'tr-text' }, row[f] || row.value || '—'))));
  modal(`${T('Перевод')}: ${row[spec.title] || id}`, h('div', { class: 'tr-grid' }, orig, col('ru', 'Русский'), col('en', 'English')), [{ label: T('Сохранить'), cls: 'primary', run: async () => {
    const body = { tbl, id, ru: {}, en: {} };
    for (const lang of ['ru', 'en']) for (const [f] of spec.fields) body[lang][f] = inputs[lang][f].value;
    try { await api('PUT', '/api/translations', body); await onSaved(); } catch (e) { alert(e.message); return false; }
  } }]);
}

views.translations = async () => {
  const root = h('div'), msgBox = h('div'), body = h('div');
  let tab = 'pages';
  const src = SRC();
  async function draw() {
    const spec = src[tab];
    try {
      const rows = await spec.load();
      const status = await api('GET', `/api/translations/status?tbl=${tab}`);
      body.replaceChildren(h('div', { class: 'panel' }, table([{ label: 'Материал', render: (r) => String(r[spec.title] || r[spec.key]).slice(0, 90) },
        { label: 'RU', render: (r) => (status.ru.includes(String(r[spec.key])) ? h('span', { class: 'tag ok' }, '✓') : h('span', { class: 'tag warn' }, '—')) },
        { label: 'EN', render: (r) => (status.en.includes(String(r[spec.key])) ? h('span', { class: 'tag ok' }, '✓') : h('span', { class: 'tag warn' }, '—')) },
        { label: '', render: (r) => h('button', { class: 'small', onclick: () => guard(msgBox, () => openTranslate(tab, spec, r, draw)) }, icon('edit', 14), T('Перевести')) }], rows, 'Материалов нет')));
    } catch (e) { msg(msgBox, e.message); }
  }
  root.append(h('h1', {}, T('Переводы сайта')), h('p', { class: 'muted' }, T('Интерфейс сайта переведён сам. Здесь вы вводите русский и английский варианты своих материалов (страницы, новости, достижения…). Если перевода нет, посетитель увидит оригинал на узбекском.')), msgBox,
    tabs(Object.entries(src).map(([k, v]) => [k, v.label]), (k) => { tab = k; draw(); }), body);
  await draw();
  return root;
};
