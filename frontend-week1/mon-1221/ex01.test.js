// 練習 1 的自我檢查。不用改這個檔案，跑 npm run mon 就好。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ex from './ex01-arrow-destructuring.js';

const isArrow = (fn) => typeof fn === 'function' && fn.prototype === undefined;

test('1-1 greet：改成箭頭函式並用樣板字串', () => {
  assert.ok(isArrow(ex.greet), 'greet 還不是箭頭函式');
  assert.ok(String(ex.greet).includes('`'), 'greet 裡還沒用樣板字串（反引號 `）');
  assert.equal(ex.greet('小明'), '嗨，小明！');
});

test('1-2 getShopTitle：物件解構加預設值', () => {
  assert.equal(ex.getShopTitle({ name: '巷口七號柑仔店', city: '台南' }), '巷口七號柑仔店（台南）');
  assert.equal(ex.getShopTitle({ name: '巷口七號柑仔店' }), '巷口七號柑仔店（台中）');
});

test('1-3 firstAndRest：陣列解構加 rest', () => {
  assert.deepEqual(ex.firstAndRest(['a', 'b', 'c']), { first: 'a', rest: ['b', 'c'] });
  assert.deepEqual(ex.firstAndRest(['只有一個']), { first: '只有一個', rest: [] });
});

test('1-4 swap：對調兩個值', () => {
  assert.deepEqual(ex.swap([1, 2]), [2, 1]);
  assert.deepEqual(ex.swap(['左', '右']), ['右', '左']);
});

test('1-5 mergeSettings：spread 合併且不改到原本的物件', () => {
  const defaults = { theme: 'light', lang: 'zh' };
  assert.deepEqual(ex.mergeSettings(defaults, { theme: 'dark' }), { theme: 'dark', lang: 'zh' });
  assert.deepEqual(defaults, { theme: 'light', lang: 'zh' }, 'defaults 被改到了，要回傳新的物件');
});

test('1-6 sumAll：rest 參數', () => {
  assert.equal(ex.sumAll(1, 2, 3), 6);
  assert.equal(ex.sumAll(10), 10);
  assert.equal(ex.sumAll(), 0);
});

test('1-7 describeOrder：巢狀解構', () => {
  const order = { id: 'A001', customer: { name: '王小明', phone: '0912000000' }, items: ['豆花', '仙草', '粉圓'] };
  assert.equal(ex.describeOrder(order), '訂單 A001：王小明，共 3 件');
});

test('全部都是箭頭函式', () => {
  for (const [name, fn] of Object.entries(ex)) {
    assert.ok(isArrow(fn), `${name} 要寫成箭頭函式`);
  }
});
