'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { openDb, setSetting } = require('../server/db');
const { createNotifier } = require('../server/notify');
const { hashPassword } = require('../server/auth');
const { checkIn, checkOut, manualMark, distanceMeters } = require('../server/attendance');
const { monthReport } = require('../server/salary');

const SCHOOL = { lat: 40.5, lon: 68.0 };
function setup() {
  const db = openDb(':memory:');
  setSetting(db, 'school_lat', SCHOOL.lat); setSetting(db, 'school_lon', SCHOOL.lon);
  const notifier = createNotifier(db);
  const sent = [];
  notifier.setTransport(async (tg, text) => sent.push([tg, text]));
  const mk = (name, role, extra = {}) => {
    const r = db.prepare(`INSERT INTO users (username,password_hash,full_name,role,monthly_salary,shift_start,shift_end,work_days,telegram_id)
      VALUES (?,?,?,?,?,?,?,?,?)`).run(name, hashPassword('password1'), name, role,
      extra.salary ?? 3_000_000, '09:00', '14:00', extra.days ?? '1,2,3,4,5,6', extra.tg ?? null);
    return db.prepare('SELECT * FROM users WHERE id=?').get(r.lastInsertRowid);
  };
  return { db, notifier, sent, mk };
}
// 2026-11-16 — понедельник. Часовой пояс школы UTC+5, поэтому 09:45 = 04:45Z.
const at = (day, hhmm) => { const [h, m] = hhmm.split(':').map(Number); return new Date(Date.UTC(2026, 10, day, h - 5, m)); };

test('вовремя: замечаний нет', () => {
  const { db, notifier, sent, mk } = setup();
  const t = mk('teacher', 'teacher');
  const r = checkIn(db, notifier, t, { lat: 40.5, lon: 68.0 }, at(16, '09:05'));
  assert.equal(r.ok, true); assert.equal(r.late, false); assert.equal(sent.length, 0);
});

test('опоздание 9:45 при начале в 9:00: замечание и уведомление директору', () => {
  const { db, notifier, sent, mk } = setup();
  mk('director', 'director', { tg: '111' });
  const t = mk('teacher', 'teacher', { tg: '222' });
  const r = checkIn(db, notifier, t, SCHOOL, at(16, '09:45'));
  assert.equal(r.late, true); assert.equal(r.lateMinutes, 45);
  assert.ok(sent.find(([tg, txt]) => tg === '111' && txt.includes('Опоздание') && txt.includes('45')));
  assert.ok(sent.find(([tg, txt]) => tg === '222' && txt.includes('Замечание')));
});

test('вне радиуса — приход не засчитывается', () => {
  const { db, notifier, mk } = setup();
  const t = mk('teacher', 'teacher');
  const r = checkIn(db, notifier, t, { lat: 40.52, lon: 68.0 }, at(16, '09:00'));
  assert.equal(r.ok, false); assert.match(r.message, /вне зоны/);
  assert.ok(distanceMeters(40.5, 68, 40.52, 68) > 2000);
});

test('повторный приход, уход без прихода, ранний уход', () => {
  const { db, notifier, sent, mk } = setup();
  mk('director', 'director', { tg: '1' });
  const t = mk('teacher', 'teacher');
  assert.equal(checkOut(db, notifier, t, SCHOOL, at(16, '13:00')).ok, false);
  assert.equal(checkIn(db, notifier, t, SCHOOL, at(16, '09:00')).ok, true);
  assert.equal(checkIn(db, notifier, t, SCHOOL, at(16, '09:01')).ok, false);
  const out = checkOut(db, notifier, t, SCHOOL, at(16, '12:00'));
  assert.equal(out.early, true); assert.equal(out.earlyMinutes, 120);
  assert.ok(sent.some(([, x]) => x.includes('Ранний уход')));
});

test('нерабочий день и праздник', () => {
  const { db, notifier, mk } = setup();
  const t = mk('teacher', 'teacher', { days: '1,2,3,4,5' });
  assert.match(checkIn(db, notifier, t, SCHOOL, at(21, '09:00')).message, /нерабочий/); // суббота
  db.prepare("INSERT INTO holidays (date,title) VALUES ('2026-11-17','Праздник')").run();
  assert.match(checkIn(db, notifier, t, SCHOOL, at(17, '09:00')).message, /праздничный/);
});

test('зарплата: 3 000 000 сум, отработано 10 дней из 26', () => {
  const { db, notifier, mk } = setup();
  const t = mk('teacher', 'teacher', { salary: 3_000_000 }); // пн–сб
  db.prepare("INSERT INTO holidays (date,title) VALUES ('2026-11-19','x')").run(); // ещё один выходной
  // ноябрь 2026: 30 дней, воскресений 5 (1,8,15,22,29) → 25 рабочих, минус праздник = 24
  for (const d of [2, 3, 4, 5, 6, 7, 9, 10, 11, 12]) checkIn(db, notifier, t, SCHOOL, at(d, '09:00'));
  const rep = monthReport(db, t, '2026-11', at(30, '15:00'));
  assert.equal(rep.scheduled, 24); assert.equal(rep.present, 10);
  assert.equal(rep.earned, Math.round((3_000_000 / 24) * 10));
  assert.equal(rep.absent, rep.elapsed - 10);
});

test('уважительная причина оплачивается, прогулы — нет; будущие дни не считаются прогулами', () => {
  const { db, mk } = setup();
  const t = mk('teacher', 'teacher', { salary: 2_400_000, days: '1,2,3,4,5,6' });
  manualMark(db, t.id, '2026-11-02', 'excused', 'болезнь');
  const rep = monthReport(db, t, '2026-11', at(4, '10:00')); // сегодня 4 ноября
  assert.equal(rep.elapsed, 3); assert.equal(rep.excused, 1); assert.equal(rep.absent, 2);
  assert.equal(rep.earned, Math.round((2_400_000 / rep.scheduled) * 1));
});

test('зона по умолчанию 50 м: 40 м — можно, 80 м — нельзя', () => {
  const { db, notifier, mk } = setup();
  const t = mk('t50', 'teacher');
  const deg = (m) => m / 111_320;
  assert.equal(checkIn(db, notifier, t, { lat: SCHOOL.lat + deg(80), lon: SCHOOL.lon }, at(16, '09:00')).ok, false);
  assert.equal(checkIn(db, notifier, t, { lat: SCHOOL.lat + deg(40), lon: SCHOOL.lon }, at(16, '09:00')).ok, true);
});

test('директор тоже отмечает приход и уход, ранний уход уведомляет директора', () => {
  const { db, notifier, sent, mk } = setup();
  const d = mk('dir', 'director', { tg: '900' });
  assert.equal(checkIn(db, notifier, d, SCHOOL, at(16, '08:55')).ok, true);
  const out = checkOut(db, notifier, d, SCHOOL, at(16, '11:00'));
  assert.equal(out.early, true);
  assert.ok(sent.find(([tg, txt]) => tg === '900' && txt.includes('Ранний уход')));
});

test('больше 7 опозданий за месяц — предупреждение сотруднику и директору', () => {
  const { db, notifier, sent, mk } = setup();
  mk('dir', 'director', { tg: '900' });
  const t = mk('late', 'teacher', { tg: '700', days: '1,2,3,4,5,6,7' });
  for (let day = 1; day <= 8; day++) checkIn(db, notifier, t, SCHOOL, at(day, '09:40'));
  assert.equal(sent.filter(([, txt]) => txt.includes('опозданий за месяц') || txt.includes('уже 8 опозданий')).length, 0 + sent.filter(([, x]) => x.includes('🚨')).length);
  assert.equal(sent.filter(([tg, x]) => tg === '700' && x.includes('🚨')).length, 1);
  assert.equal(sent.filter(([tg, x]) => tg === '900' && x.includes('🚨')).length, 1);
});

test('статистика опозданий по месяцам за период хранится и суммируется', () => {
  const { db, notifier, mk } = setup();
  const t = mk('stat', 'teacher', { days: '1,2,3,4,5,6,7' });
  const at2 = (mo, day, hhmm) => { const [h, m] = hhmm.split(':').map(Number); return new Date(Date.UTC(2026, mo - 1, day, h - 5, m)); };
  for (let d = 1; d <= 3; d++) checkIn(db, notifier, t, SCHOOL, at2(1, d, '09:40')); // янв: 3 опоздания
  for (let d = 1; d <= 2; d++) checkIn(db, notifier, t, SCHOOL, at2(2, d, '09:40')); // фев: 2
  checkIn(db, notifier, t, SCHOOL, at2(2, 3, '08:55'));                              // фев: вовремя
  const rows = db.prepare("SELECT substr(date,1,7) m, SUM(late_minutes>0) l, COUNT(*) n FROM attendance WHERE user_id=? GROUP BY m ORDER BY m").all(t.id);
  assert.deepEqual(rows.map((r) => [r.m, r.l, r.n]), [['2026-01', 3, 3], ['2026-02', 2, 3]]);
});
