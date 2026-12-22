// 週六頁面的自我檢查。不用改這個檔案，跑 npm run sat 就好。
// 注意：new Date(2027, 1, 5) 的月份從 0 開始，所以 1 是二月。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weekly, specialDays } from './js/hours.js';
import { toDateKey, toMinutes, getHoursFor, getStatus, upcomingSpecialDays } from './js/status.js';

const data = { weekly, specialDays };
const at = (y, mo, d, h = 12, mi = 0) => new Date(y, mo - 1, d, h, mi);

test('1. toDateKey：日期轉成 YYYY-MM-DD', () => {
  assert.equal(toDateKey(at(2027, 2, 5)), '2027-02-05');
  assert.equal(toDateKey(at(2026, 12, 26)), '2026-12-26');
  assert.equal(toDateKey(at(2027, 1, 1, 0, 5)), '2027-01-01');
});

test('2. toMinutes：時間轉成分鐘', () => {
  assert.equal(toMinutes('08:30'), 510);
  assert.equal(toMinutes('00:00'), 0);
  assert.equal(toMinutes('23:30'), 1410);
});

test('3. getHoursFor：平常日子用每週時間', () => {
  // 2026-12-26 是週六
  assert.deepEqual(getHoursFor(at(2026, 12, 26), data), { label: '週六', closed: false, open: '09:00', close: '22:00' });
  // 2026-12-29 是週二，公休
  assert.deepEqual(getHoursFor(at(2026, 12, 29), data), { label: '週二', closed: true });
});

test('3. getHoursFor：特別日子優先', () => {
  assert.deepEqual(getHoursFor(at(2027, 2, 5), data), { label: '除夕', closed: false, open: '08:00', close: '15:00' });
  assert.deepEqual(getHoursFor(at(2027, 2, 6), data), { label: '初一', closed: true });
  // 2027-02-09 是週二，平常公休，但初四有營業
  assert.deepEqual(getHoursFor(at(2027, 2, 9), data), { label: '初四', closed: false, open: '10:00', close: '18:00' });
});

test('4. getStatus：五種狀態', () => {
  assert.deepEqual(getStatus(at(2026, 12, 29, 12, 0), data), { state: 'day-off', text: '週二公休' });
  assert.deepEqual(getStatus(at(2027, 2, 6, 12, 0), data), { state: 'day-off', text: '初一公休' });
  assert.deepEqual(getStatus(at(2026, 12, 28, 7, 30), data), { state: 'before-open', text: '還沒開門，08:00 開始營業' });
  assert.deepEqual(getStatus(at(2026, 12, 28, 14, 0), data), { state: 'open', text: '營業中，21:00 打烊' });
  assert.deepEqual(getStatus(at(2027, 2, 5, 14, 40), data), { state: 'closing-soon', text: '快打烊了，15:00 關門' });
  assert.deepEqual(getStatus(at(2027, 2, 5, 16, 0), data), { state: 'closed', text: '今天已打烊' });
});

test('4. getStatus：剛好開門和剛好打烊那一分鐘', () => {
  assert.equal(getStatus(at(2026, 12, 28, 8, 0), data).state, 'open');
  assert.equal(getStatus(at(2026, 12, 28, 20, 30), data).state, 'closing-soon');
  assert.equal(getStatus(at(2026, 12, 28, 20, 29), data).state, 'open');
  assert.equal(getStatus(at(2026, 12, 28, 21, 0), data).state, 'closed');
});

test('5. upcomingSpecialDays：今天以後最近的特別日子', () => {
  const copy = structuredClone(specialDays);
  assert.deepEqual(upcomingSpecialDays(at(2027, 2, 6), specialDays, 2).map((d) => d.label), ['初一', '初二']);
  assert.deepEqual(upcomingSpecialDays(at(2026, 12, 26), specialDays).map((d) => d.label), ['跨年夜', '元旦', '除夕']);
  assert.deepEqual(upcomingSpecialDays(at(2027, 3, 1), specialDays), []);
  const shuffled = [...specialDays].reverse();
  assert.deepEqual(upcomingSpecialDays(at(2027, 2, 8), shuffled, 2).map((d) => d.label), ['初三', '初四'], '沒有照日期排序');
  assert.deepEqual(specialDays, copy, 'specialDays 被改到了');
});
