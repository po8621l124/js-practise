// 練習 3 的自我檢查。不用改這個檔案，跑 npm run mon3 就好。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ex from './ex03-mixed-practice.js';

const isArrow = (fn) => typeof fn === 'function' && fn.prototype === undefined;
const menu = () => [
  { id: 'd1', name: '珍珠奶茶', type: '奶茶', price: 60, sold: 120, available: true },
  { id: 'd2', name: '四季春青茶', type: '茶', price: 35, sold: 80, available: true },
  { id: 'd3', name: '芒果冰沙', type: '冰沙', price: 75, sold: 45, available: false },
  { id: 'd4', name: '鮮奶綠', type: '奶茶', price: 55, sold: 95, available: true },
  { id: 'd5', name: '檸檬綠茶', type: '茶', price: 50, sold: 60, available: true },
  { id: 'd6', name: '草莓冰沙', type: '冰沙', price: 80, sold: 30, available: true },
  { id: 'd7', name: '烏龍拿鐵', type: '奶茶', price: 65, sold: 0, available: false },
];
const orders = () => [
  { id: 'o1', customer: '小明', items: [{ drinkId: 'd1', qty: 2 }, { drinkId: 'd2', qty: 1 }] },
  { id: 'o2', customer: '小美', items: [{ drinkId: 'd4', qty: 1 }] },
  { id: 'o3', customer: '小明', items: [{ drinkId: 'd6', qty: 3 }] },
];
const noLoop = (fn, name) =>
  assert.ok(!/\b(for|while)\s*\(/.test(String(fn)), `${name} 裡還有 for 或 while，請改用陣列方法`);
const uses = (fn, name, ...methods) => {
  for (const m of methods) assert.ok(String(fn).includes(m), `${name} 請用 ${m}`);
};
const unchanged = (list) => assert.deepEqual(list, menu(), '傳進來的陣列被改到了');

// ---------- A. 箭頭函式、解構、rest、spread ----------

test('3-1 formatPrice：樣板字串', () => {
  assert.ok(String(ex.formatPrice).includes('`'), 'formatPrice 請用樣板字串');
  assert.equal(ex.formatPrice(60), 'NT$60');
  assert.equal(ex.formatPrice(0), 'NT$0');
});

test('3-2 getFullName：物件解構', () => {
  assert.equal(ex.getFullName({ firstName: '小明', lastName: '王' }), '王小明');
});

test('3-3 getDrinkLabel：解構加兩個預設值', () => {
  assert.equal(ex.getDrinkLabel({ name: '珍珠奶茶', size: 'L', ice: '少冰' }), '珍珠奶茶（L／少冰）');
  assert.equal(ex.getDrinkLabel({ name: '珍珠奶茶' }), '珍珠奶茶（M／正常冰）');
  assert.equal(ex.getDrinkLabel({ name: '鮮奶綠', ice: '去冰' }), '鮮奶綠（M／去冰）');
});

test('3-4 getSecond：陣列解構跳過第一個', () => {
  assert.ok(!String(ex.getSecond).includes('['+'1]'), 'getSecond 請用解構，不要用 [1]');
  assert.equal(ex.getSecond(['a', 'b', 'c']), 'b');
  assert.equal(ex.getSecond(['只有一個']), undefined);
});

test('3-5 getCoords：巢狀解構', () => {
  assert.deepEqual(ex.getCoords({ name: '總店', location: { lat: 24.1, lng: 120.6 } }), [24.1, 120.6]);
});

test('3-6 normalize：解構時改名字', () => {
  assert.deepEqual(ex.normalize({ n: '珍珠奶茶', p: 60 }), { name: '珍珠奶茶', price: 60 });
});

test('3-7 maxOf：rest 參數加 spread', () => {
  assert.equal(ex.maxOf(3, 9, 2), 9);
  assert.equal(ex.maxOf(-5), -5);
  assert.equal(ex.maxOf(), 0);
});

test('3-8 addItem：spread 加一個，不改原陣列', () => {
  const list = ['珍珠'];
  assert.deepEqual(ex.addItem(list, '椰果'), ['珍珠', '椰果']);
  assert.deepEqual(list, ['珍珠'], '原陣列被改到了，不要用 push');
});

test('3-9 omitPassword：物件 rest', () => {
  const user = { id: 'u1', name: '小明', password: '1234' };
  assert.deepEqual(ex.omitPassword(user), { id: 'u1', name: '小明' });
  assert.deepEqual(user, { id: 'u1', name: '小明', password: '1234' }, '原物件被改到了，不要用 delete');
});

test('3-10 updateQty：spread 更新一個欄位', () => {
  const item = { drinkId: 'd1', qty: 1, ice: '少冰' };
  assert.deepEqual(ex.updateQty(item, 3), { drinkId: 'd1', qty: 3, ice: '少冰' });
  assert.equal(item.qty, 1, '原物件被改到了');
});

test('3-11 joinTags：第一個參數加 rest', () => {
  assert.equal(ex.joinTags('加料', '珍珠', '椰果'), '加料：珍珠、椰果');
  assert.equal(ex.joinTags('甜度', '半糖'), '甜度：半糖');
});

test('3-12 uniqueMerge：合併兩個陣列並去掉重複', () => {
  assert.deepEqual(ex.uniqueMerge(['珍珠', '椰果'], ['椰果', '布丁']), ['珍珠', '椰果', '布丁']);
  assert.deepEqual(ex.uniqueMerge([], []), []);
});

// ---------- B. 陣列方法 ----------

test('3-13 getPrices：map', () => {
  const list = menu();
  noLoop(ex.getPrices, 'getPrices');
  assert.deepEqual(ex.getPrices(list), [60, 35, 75, 55, 50, 80, 65]);
  unchanged(list);
});

test('3-14 availableDrinks：filter', () => {
  noLoop(ex.availableDrinks, 'availableDrinks');
  assert.deepEqual(ex.availableDrinks(menu()).map((d) => d.id), ['d1', 'd2', 'd4', 'd5', 'd6']);
});

test('3-15 findByName：find', () => {
  noLoop(ex.findByName, 'findByName');
  assert.equal(ex.findByName(menu(), '鮮奶綠')?.id, 'd4');
  assert.equal(ex.findByName(menu(), '不存在'), undefined);
});

test('3-16 totalSold：reduce 加總', () => {
  uses(ex.totalSold, 'totalSold', 'reduce');
  assert.equal(ex.totalSold(menu()), 430);
  assert.equal(ex.totalSold([]), 0);
});

test('3-17 revenue：reduce 算營業額', () => {
  uses(ex.revenue, 'revenue', 'reduce');
  assert.equal(ex.revenue(menu()), 24000);
  assert.equal(ex.revenue([]), 0);
});

test('3-18 hasUnavailable：some', () => {
  uses(ex.hasUnavailable, 'hasUnavailable', '.some(');
  assert.equal(ex.hasUnavailable(menu()), true);
  assert.equal(ex.hasUnavailable(menu().filter((d) => d.available)), false);
});

test('3-19 allCheaperThan：every', () => {
  uses(ex.allCheaperThan, 'allCheaperThan', '.every(');
  assert.equal(ex.allCheaperThan(menu(), 100), true);
  assert.equal(ex.allCheaperThan(menu(), 80), false);
});

test('3-20 indexOfId：findIndex', () => {
  uses(ex.indexOfId, 'indexOfId', 'findIndex');
  assert.equal(ex.indexOfId(menu(), 'd3'), 2);
  assert.equal(ex.indexOfId(menu(), 'd99'), -1);
});

test('3-21 namesBySold：複製後排序，不改原陣列', () => {
  const list = menu();
  noLoop(ex.namesBySold, 'namesBySold');
  assert.deepEqual(ex.namesBySold(list), ['珍珠奶茶', '鮮奶綠', '四季春青茶', '檸檬綠茶', '芒果冰沙', '草莓冰沙', '烏龍拿鐵']);
  unchanged(list);
});

test('3-22 topN：排序加 slice', () => {
  const list = menu();
  assert.deepEqual(ex.topN(list, 3), ['珍珠奶茶', '鮮奶綠', '四季春青茶']);
  assert.deepEqual(ex.topN(list, 0), []);
  unchanged(list);
});

test('3-23 groupByType：reduce 分組', () => {
  uses(ex.groupByType, 'groupByType', 'reduce');
  assert.deepEqual(ex.groupByType(menu()), {
    奶茶: ['珍珠奶茶', '鮮奶綠', '烏龍拿鐵'],
    茶: ['四季春青茶', '檸檬綠茶'],
    冰沙: ['芒果冰沙', '草莓冰沙'],
  });
  assert.deepEqual(ex.groupByType([]), {});
});

test('3-24 isOnMenu：map 加 includes', () => {
  uses(ex.isOnMenu, 'isOnMenu', '.map(', '.includes(');
  assert.equal(ex.isOnMenu(menu(), '檸檬綠茶'), true);
  assert.equal(ex.isOnMenu(menu(), '紅茶'), false);
});

test('3-25 averagePrice：平均價格（四捨五入）', () => {
  noLoop(ex.averagePrice, 'averagePrice');
  assert.equal(ex.averagePrice(menu()), 60);
  assert.equal(ex.averagePrice(menu().slice(0, 2)), 48, '(60 + 35) / 2 = 47.5，四捨五入是 48');
  assert.equal(ex.averagePrice([]), 0, '空陣列要回傳 0，不能是 NaN');
});

// ---------- C. 綜合 ----------

test('3-26 orderTotal：find 加 reduce', () => {
  noLoop(ex.orderTotal, 'orderTotal');
  const [o1, o2, o3] = orders();
  assert.equal(ex.orderTotal(o1, menu()), 155);
  assert.equal(ex.orderTotal(o2, menu()), 55);
  assert.equal(ex.orderTotal(o3, menu()), 240);
});

test('3-27 orderSummary：map 加 join', () => {
  noLoop(ex.orderSummary, 'orderSummary');
  const [o1, o2] = orders();
  assert.equal(ex.orderSummary(o1, menu()), '珍珠奶茶 x2、四季春青茶 x1');
  assert.equal(ex.orderSummary(o2, menu()), '鮮奶綠 x1');
});

test('3-28 customerOrderIds：filter 加 map', () => {
  noLoop(ex.customerOrderIds, 'customerOrderIds');
  assert.deepEqual(ex.customerOrderIds(orders(), '小明'), ['o1', 'o3']);
  assert.deepEqual(ex.customerOrderIds(orders(), '小華'), []);
});

test('3-29 totalCups：flatMap 加 reduce', () => {
  noLoop(ex.totalCups, 'totalCups');
  uses(ex.totalCups, 'totalCups', 'flatMap');
  assert.equal(ex.totalCups(orders()), 7);
  assert.equal(ex.totalCups([]), 0);
});

test('3-30 applyDiscount：map 加 spread，不改原陣列', () => {
  const list = menu();
  noLoop(ex.applyDiscount, 'applyDiscount');
  const result = ex.applyDiscount(list, '冰沙', 0.9);
  assert.deepEqual(result.map((d) => d.price), [60, 35, 68, 55, 50, 72, 65]);
  assert.equal(result[0].name, '珍珠奶茶', '其他欄位要保留');
  unchanged(list);
});

test('全部都是箭頭函式', () => {
  for (const [name, fn] of Object.entries(ex)) {
    if (typeof fn === 'function') assert.ok(isArrow(fn), `${name} 要寫成箭頭函式`);
  }
});
