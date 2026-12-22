// 練習 3 的自我檢查。不用改這個檔案，跑 npm run wed 就好。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const load = async (file) => {
  try {
    return await import(`./ex03/${file}`);
  } catch (err) {
    assert.fail(`${file} 載入失敗：${err.message}`);
  }
};
const source = (file) => readFile(here(`./ex03/${file}`), 'utf8');

test('products.js：預設匯出商品陣列', async () => {
  const mod = await load('products.js');
  assert.ok(Array.isArray(mod.default), 'products.js 要用 export default 匯出陣列');
  assert.equal(mod.default.length, 4);
  assert.equal(mod.default[1].name, '古早味麥芽餅');
});

test('format.js：具名匯出 formatPrice 和 formatLine', async () => {
  const mod = await load('format.js');
  assert.equal(typeof mod.formatPrice, 'function', 'format.js 沒有具名匯出 formatPrice');
  assert.equal(typeof mod.formatLine, 'function', 'format.js 沒有具名匯出 formatLine');
  assert.equal(mod.formatPrice(1280), 'NT$1,280');
  assert.equal(mod.formatLine({ name: '王子麵', qty: 3, price: 15 }), '王子麵 x3  NT$45');
});

test('cart.js：具名匯出三個函式，並從 format.js 匯入', async () => {
  const mod = await load('cart.js');
  for (const name of ['addToCart', 'cartTotal', 'cartSummary']) {
    assert.equal(typeof mod[name], 'function', `cart.js 沒有具名匯出 ${name}`);
  }
  const src = await source('cart.js');
  assert.match(src, /from\s+['"]\.\/format\.js['"]/, "cart.js 要寫 import ... from './format.js'（含 .js）");
  assert.doesNotMatch(src, /const\s+formatPrice\s*=/, 'cart.js 不要自己再寫一份 formatPrice，改用 import');
  const cart = mod.addToCart(mod.addToCart([], { id: 'x', name: '彈珠汽水', price: 25 }), { id: 'x', name: '彈珠汽水', price: 25 }, 2);
  assert.deepEqual(cart, [{ id: 'x', name: '彈珠汽水', price: 25, qty: 3 }]);
  assert.equal(mod.cartTotal(cart), 75);
});

test('main.js：用 import 組起來，輸出和 all-in-one.js 一樣', async () => {
  const src = await source('main.js');
  assert.match(src, /^\s*import\s/m, 'main.js 還沒有 import');
  const expected = execFileSync(process.execPath, [here('./start/all-in-one.js')], { encoding: 'utf8' });
  let actual;
  try {
    actual = execFileSync(process.execPath, [here('./ex03/main.js')], { encoding: 'utf8', stdio: 'pipe' });
  } catch (err) {
    assert.fail('main.js 執行出錯：\n' + (err.stderr || err.message));
  }
  assert.equal(actual, expected, 'main.js 印出來的內容和 all-in-one.js 不一樣');
});
