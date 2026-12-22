// 練習 2 的自我檢查。不用改這個檔案，跑 npm run mon 就好。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ex from './ex02-array-methods.js';

const data = () => [
  { id: 'p1', name: '向日葵花束', category: '花束', price: 880, stock: 5 },
  { id: 'p2', name: '多肉小盆栽', category: '盆栽', price: 350, stock: 0 },
  { id: 'p3', name: '玫瑰禮盒', category: '禮盒', price: 1680, stock: 2 },
  { id: 'p4', name: '滿天星花束', category: '花束', price: 520, stock: 8 },
  { id: 'p5', name: '琴葉榕', category: '盆栽', price: 1280, stock: 1 },
  { id: 'p6', name: '乾燥花束', category: '花束', price: 450, stock: 0 },
];
const noLoop = (fn, name) =>
  assert.ok(!/\b(for|while)\s*\(/.test(String(fn)), `${name} 裡還有 for 或 while，請改用陣列方法`);
const unchanged = (list) => assert.deepEqual(list, data(), '傳進來的陣列被改到了');

test('2-1 getNames：用 map', () => {
  const list = data();
  noLoop(ex.getNames, 'getNames');
  assert.deepEqual(ex.getNames(list), ['向日葵花束', '多肉小盆栽', '玫瑰禮盒', '滿天星花束', '琴葉榕', '乾燥花束']);
  unchanged(list);
});

test('2-2 inStock：用 filter', () => {
  const list = data();
  noLoop(ex.inStock, 'inStock');
  assert.deepEqual(ex.inStock(list).map((p) => p.id), ['p1', 'p3', 'p4', 'p5']);
  unchanged(list);
});

test('2-3 findById：用 find', () => {
  noLoop(ex.findById, 'findById');
  assert.equal(ex.findById(data(), 'p3')?.name, '玫瑰禮盒');
  assert.equal(ex.findById(data(), 'p99'), undefined);
});

test('2-4 totalStock：用 reduce', () => {
  noLoop(ex.totalStock, 'totalStock');
  assert.ok(String(ex.totalStock).includes('reduce'), 'totalStock 請用 reduce');
  assert.equal(ex.totalStock(data()), 16);
  assert.equal(ex.totalStock([]), 0, '空陣列要回傳 0（reduce 記得給初始值）');
});

test('2-5 byCategory：篩選加排序，不改原陣列', () => {
  const list = data();
  const result = ex.byCategory(list, '花束');
  assert.ok(Array.isArray(result), 'byCategory 要回傳陣列');
  assert.deepEqual(result.map((p) => p.name), ['乾燥花束', '滿天星花束', '向日葵花束']);
  assert.deepEqual(ex.byCategory(list, '沒有這類'), []);
  unchanged(list);
});

test('2-6 priceCheck：some 和 every', () => {
  assert.deepEqual(ex.priceCheck(data(), 400), { anyUnder: true, allInStock: false });
  assert.deepEqual(ex.priceCheck(data(), 300), { anyUnder: false, allInStock: false });
  assert.deepEqual(ex.priceCheck(data().filter((p) => p.stock > 0), 100), { anyUnder: false, allInStock: true });
  const src = String(ex.priceCheck);
  assert.ok(src.includes('.some(') && src.includes('.every('), 'priceCheck 請用 some 和 every');
});

test('2-7 countByCategory：用 reduce 分組計數', () => {
  assert.deepEqual(ex.countByCategory(data()), { 花束: 3, 盆栽: 2, 禮盒: 1 });
  assert.deepEqual(ex.countByCategory([]), {});
});

test('2-8 cheapNames：for 迴圈改寫成 filter 加 map', () => {
  const list = data();
  noLoop(ex.cheapNames, 'cheapNames');
  const src = String(ex.cheapNames);
  assert.ok(src.includes('.filter(') && src.includes('.map('), 'cheapNames 請用 filter 和 map');
  assert.deepEqual(ex.cheapNames(list, 900), ex.cheapNamesOld(list, 900));
  assert.deepEqual(ex.cheapNames(list, 900), ['向日葵花束 $880', '滿天星花束 $520']);
  unchanged(list);
});
