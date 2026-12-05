// Информация для посетителей: расписание уроков, звонки, документы, обращения, замены.
import { h, api, imgUrl } from './common.js';
import { lang, fmtDate } from './i18n.js';
import { icon } from './icons.js';

const D = {
  uz: {
    nav: 'Axborot', timetable: 'Dars jadvali', bells: "Qo'ng'iroqlar jadvali", docs: 'Hujjatlar', fb: 'Murojaat va takliflar',
    hubLead: "Dars jadvali, qo'ng'iroqlar, hujjatlar va murojaatlar — bir joyda.",
    ttSub: "Sinflar bo'yicha haftalik jadval", bellsSub: "Dars boshlanishi va tugashi", docsSub: "Nizom, litsenziya, buyruqlar", fbSub: "Shikoyat, taklif yoki minnatdorchilik — anonim ham mumkin",
    pickClass: 'Sinf', lessonNo: 'Dars', room: 'xona', noTimetable: "Jadval hali e'lon qilinmagan", noClass: 'Sinfni tanlang', shift: 'smena', noBells: "Jadval kiritilmagan",
    noDocs: "Hujjatlar yo'q", download: 'Yuklab olish', other: 'Boshqa',
    send: 'Yuborish', tema: 'Mavzu', fbTopic: { question: 'Savol', complaint: 'Shikoyat', suggestion: 'Taklif', thanks: 'Minnatdorchilik' }, message: 'Xabar', contact: "Aloqa (ixtiyoriy — anonim qoldirish mumkin)", fbSent: 'Murojaat qabul qilindi', fbCode: 'Kuzatish kodi', fbKeep: "Kodni saqlang: u orqali javobni shu yerda ko'rasiz.", lookup: 'Javobni tekshirish', noAnswer: "Javob hali yo'q", answer: 'Javob', notFound: 'Topilmadi',
    subs: 'Bugun va ertaga almashtirishlar', today: 'Bugun', tomorrow: 'Ertaga', err: 'Xatolik', wd: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'],
  },
  ru: {
    nav: 'Информация', timetable: 'Расписание уроков', bells: 'Расписание звонков', docs: 'Документы', fb: 'Обращения и предложения',
    hubLead: 'Расписание уроков, звонки, документы и обращения — в одном месте.',
    ttSub: 'Недельное расписание по классам', bellsSub: 'Начало и конец уроков', docsSub: 'Устав, лицензия, приказы', fbSub: 'Жалоба, предложение или благодарность — можно анонимно',
    pickClass: 'Класс', lessonNo: 'Урок', room: 'каб.', noTimetable: 'Расписание ещё не опубликовано', noClass: 'Выберите класс', shift: 'смена', noBells: 'Расписание не заполнено',
    noDocs: 'Документов нет', download: 'Скачать', other: 'Прочее',
    send: 'Отправить', tema: 'Тема', fbTopic: { question: 'Вопрос', complaint: 'Жалоба', suggestion: 'Предложение', thanks: 'Благодарность' }, message: 'Сообщение', contact: 'Контакт (необязательно — можно анонимно)', fbSent: 'Обращение принято', fbCode: 'Код для отслеживания', fbKeep: 'Сохраните код: по нему вы увидите ответ школы здесь же.', lookup: 'Проверить ответ', noAnswer: 'Ответа пока нет', answer: 'Ответ', notFound: 'Не найдено',
    subs: 'Замены на сегодня и завтра', today: 'Сегодня', tomorrow: 'Завтра', err: 'Ошибка', wd: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
  },
  en: {
    nav: 'Information', timetable: 'Lesson timetable', bells: 'Bell schedule', docs: 'Documents', fb: 'Feedback & suggestions',
    hubLead: 'Lesson timetable, bells, documents and feedback — in one place.',
    ttSub: 'Weekly timetable by class', bellsSub: 'Lesson start and end times', docsSub: 'Charter, licence, orders', fbSub: 'Complaint, suggestion or thanks — anonymous is fine',
    pickClass: 'Class', lessonNo: 'Lesson', room: 'room', noTimetable: 'The timetable has not been published yet', noClass: 'Choose a class', shift: 'shift', noBells: 'Schedule not published',
    noDocs: 'No documents', download: 'Download', other: 'Other',
    send: 'Send', tema: 'Topic', fbTopic: { question: 'Question', complaint: 'Complaint', suggestion: 'Suggestion', thanks: 'Thanks' }, message: 'Message', contact: 'Contact (optional — can be anonymous)', fbSent: 'Message received', fbCode: 'Tracking code', fbKeep: 'Keep this code: you can see the school’s reply here with it.', lookup: 'Check reply', noAnswer: 'No reply yet', answer: 'Reply', notFound: 'Not found',
    subs: 'Substitutions today and tomorrow', today: 'Today', tomorrow: 'Tomorrow', err: 'Error', wd: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  },
};
// Названия предметов: узбекские (как в демо) показываем на языке сайта; остальные — как введены
const SUBJ = { matematika: ['Математика', 'Mathematics'], informatika: ['Информатика', 'Informatics'], 'ingliz tili': ['Английский язык', 'English'], fizika: ['Физика', 'Physics'], 'ona tili va adabiyot': ['Родной язык и литература', 'Native language and literature'], 'ona tili': ['Родной язык', 'Native language'], tarix: ['История', 'History'], "boshlang'ich sinflar": ['Начальные классы', 'Primary grades'], kimyo: ['Химия', 'Chemistry'], biologiya: ['Биология', 'Biology'], geografiya: ['География', 'Geography'], 'rus tili': ['Русский язык', 'Russian'], 'jismoniy tarbiya': ['Физкультура', 'Physical education'], adabiyot: ['Литература', 'Literature'] };
const subj = (n) => { const e = SUBJ[String(n).toLowerCase()]; const l = lang(); return e && l !== 'uz' ? e[l === 'ru' ? 0 : 1] : n; };
const X = () => D[lang()] || D.uz;
const fd = (s) => fmtDate(s);
const todayStr = () => new Date().toISOString().slice(0, 10);
const head = (title, ico) => h('div', { class: 'sec-head' }, h('h2', {}, icon(ico, 26), title));
const page = (title, ico, ...body) => h('div', { class: 'container' }, h('section', { class: 'page-block pad0' }, head(title, ico), ...body));
const card = (...c) => h('div', { class: 'panel-card' }, ...c);
const field = (label, input, cls = '') => h('label', { class: cls }, h('span', {}, label), input);
const note = () => h('div', { class: 'form-msg', role: 'status' });
const say = (el, text, ok) => { el.className = `form-msg ${ok ? 'ok' : 'bad'}`; el.textContent = text; };
const errText = (e) => e.message || X().err;

export const infoLinks = () => [['#/timetable', X().timetable], ['#/bells', X().bells], ['#/documents', X().docs], ['#/feedback', X().fb]];
export const infoNavLabel = () => X().nav;
export const infoNavMatch = (h0) => /^#\/(info|timetable|feedback|bells|documents)/.test(h0);

const TILES = () => [['timetable', 'calendar', 'timetable', 'ttSub'], ['bells', 'bell', 'bells', 'bellsSub'], ['documents', 'doc', 'docs', 'docsSub'], ['feedback', 'message', 'fb', 'fbSub']];
const tilesRow = () => h('div', { class: 'ptiles' }, TILES().map(([href, ico, t, s]) => h('a', { class: 'ptile', href: `#/${href}` }, icon(ico, 30), h('b', {}, X()[t]), h('small', {}, X()[s]))));

async function subsBox(x) {
  let subs = [];
  try { subs = await api('GET', '/api/public/substitutions'); } catch { return null; }
  const t0 = todayStr();
  return subs.length ? h('div', { class: 'psubs' }, h('h3', {}, icon('repeat', 20), x.subs),
    h('ul', {}, subs.map((s) => h('li', {}, h('b', {}, `${s.date === t0 ? x.today : x.tomorrow}, ${s.start_time} · ${s.class_name || ''}`), ` ${subj(s.subject)}${s.room ? ` (${s.room})` : ''} — ${s.sub_name}`)))) : null;
}

// плитки на главной + замены
export async function homeInfoBlock() {
  const x = X();
  return h('div', { class: 'container' }, h('section', { class: 'box parents-box' }, h('div', { class: 'sec-head' }, h('h2', {}, icon('info', 26), x.nav)), tilesRow(), await subsBox(x)));
}

export const extraViews = {
  async info() { const x = X(); return page(x.nav, 'info', h('p', { class: 'lead' }, x.hubLead), tilesRow()); },

  // ---------- расписание уроков ----------
  async timetable() {
    const x = X(), d = await api('GET', '/api/public/timetable'), root = h('div');
    const sel = h('select', { 'aria-label': x.pickClass, onchange: () => draw(sel.value) }, [h('option', { value: '' }, `— ${x.noClass} —`), ...d.classes.map((c) => h('option', { value: c }, c))]);
    const draw = (cls) => {
      if (!cls) { root.replaceChildren(h('div', { class: 'empty' }, x.noClass)); return; }
      const L = d.lessons.filter((l) => l.class_name === cls), max = Math.max(...L.map((l) => l.number), 0);
      const days = [1, 2, 3, 4, 5, 6].filter((wd) => L.some((l) => l.weekday === wd));
      root.replaceChildren(h('div', { class: 'tt-wrap' }, h('table', { class: 'ptable tt-pub' }, h('thead', {}, h('tr', {}, h('th', {}, x.lessonNo), ...days.map((wd) => h('th', {}, x.wd[wd - 1])))),
        h('tbody', {}, Array.from({ length: max }, (_, i) => i + 1).map((n) => h('tr', {}, h('th', {}, String(n)), ...days.map((wd) => { const l = L.find((z) => z.weekday === wd && z.number === n);
          return h('td', { 'data-label': x.wd[wd - 1] }, l ? h('div', { class: 'tt-cell' }, h('b', {}, subj(l.subject)), h('small', {}, `${l.start_time} · ${x.room} ${l.room}`), h('small', {}, l.teacher_name)) : ''); })))))));
    };
    root.append(h('div', { class: 'empty' }, x.noClass));
    const subs = await subsBox(x);
    return page(x.timetable, 'calendar', d.classes.length ? [h('div', { class: 'row-inline' }, field(x.pickClass, sel)), root, subs] : [h('div', { class: 'empty' }, x.noTimetable), subs]);
  },

  // ---------- обращения ----------
  async feedback() {
    const x = X(), msg = note(), result = h('div');
    const topic = h('select', { name: 'topic' }, Object.entries(x.fbTopic).map(([k, v]) => h('option', { value: k }, v)));
    const form = h('form', { class: 'apply-form', onsubmit: async (e) => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(form));
      try { const r = await api('POST', '/api/public/feedback', d); form.reset(); msg.textContent = ''; result.replaceChildren(h('div', { class: 'form-msg ok' }, h('b', {}, x.fbSent), h('div', {}, `${x.fbCode}: `, h('span', { class: 'fbcode' }, r.code)), h('small', {}, x.fbKeep))); } catch (er) { say(msg, errText(er), false); }
    } }, field(x.tema, topic), field(x.contact, h('input', { name: 'contact', maxlength: 120 })),
    field(x.message, h('textarea', { name: 'message', rows: 5, required: true, minlength: 5, maxlength: 3000 }), 'wide'), h('div', { style: 'position:absolute;left:-9999px', 'aria-hidden': 'true' }, h('input', { name: 'website', tabindex: '-1', autocomplete: 'off' })),
    h('button', { class: 'btn amber', type: 'submit' }, icon('send', 18), x.send));
    const code = h('input', { maxlength: 12, placeholder: 'F12345678', style: 'text-transform:uppercase' }), look = h('div');
    const check = async () => {
      try { const r = await api('GET', `/api/public/feedback/${encodeURIComponent(code.value.trim())}`); look.replaceChildren(h('div', { class: 'panel-card' }, h('small', {}, `${x.fbTopic[r.topic] || ''} · ${fd(r.created_at)}`), r.answer ? h('div', {}, h('b', {}, `${x.answer}:`), h('p', {}, r.answer)) : h('p', {}, x.noAnswer))); } catch (e) { look.replaceChildren(h('div', { class: 'form-msg bad' }, e.status === 404 ? x.notFound : errText(e))); }
    };
    return page(x.fb, 'message', card(form, msg, result), h('div', { class: 'gap' }), card(h('h3', {}, x.lookup), h('div', { class: 'row-inline' }, code, h('button', { class: 'btn outline', type: 'button', onclick: check }, x.lookup)), look));
  },

  // ---------- звонки ----------
  async bells() {
    const x = X(), d = await api('GET', '/api/public/bells');
    const shifts = [...new Set(d.bells.map((b) => b.shift))];
    return page(x.bells, 'bell', d.bells.length ? h('div', { class: 'duo-grid' }, shifts.map((s) => card(h('h3', {}, `${s}-${x.shift}`), h('table', { class: 'ptable' }, h('tbody', {}, d.bells.filter((b) => b.shift === s).map((b) => h('tr', {}, h('td', {}, `${b.number}. ${x.lessonNo}`), h('td', {}, `${b.start_time} – ${b.end_time}`)))))))) : h('div', { class: 'empty' }, x.noBells));
  },

  // ---------- документы ----------
  async documents() {
    const x = X(), list = await api('GET', '/api/public/documents'), by = new Map();
    for (const d of list) { const k = d.category || x.other; if (!by.has(k)) by.set(k, []); by.get(k).push(d); }
    const size = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
    return page(x.docs, 'doc', list.length ? [...by.entries()].map(([cat, items]) => card(h('h3', {}, cat), h('ul', { class: 'doc-list' }, items.map((d) => h('li', {}, icon('doc', 22), h('span', {}, h('b', {}, d.title), d.description ? h('small', {}, d.description) : null), h('a', { class: 'btn outline', href: imgUrl(d.file), download: d.original_name || '' }, icon('download', 16), `${x.download} · ${size(d.size)}`)))))) : h('div', { class: 'empty' }, x.noDocs));
  },
};
