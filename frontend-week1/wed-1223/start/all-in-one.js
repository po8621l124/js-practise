// 這個檔案可以直接跑，結果是對的，只是全部擠在一起。
// 今晚的工作：把它拆成 ex03 資料夾裡的四個檔案，用 import 和 export 接起來。
// 先跑一次看看結果：node wed-1223/start/all-in-one.js

// ---------- 這段搬到 ex03/products.js（用 export default）----------
const products = [
  { id: 'd1', name: '彈珠汽水', price: 25 },
  { id: 'd2', name: '古早味麥芽餅', price: 35 },
  { id: 'd3', name: '王子麵', price: 15 },
  { id: 'd4', name: '年節零食禮盒', price: 680 },
];

// ---------- 這段搬到 ex03/format.js（用具名 export）----------
const formatPrice = (n) => `NT$${n.toLocaleString('en-US')}`;

const formatLine = ({ name, qty, price }) => `${name} x${qty}  ${formatPrice(price * qty)}`;

// ---------- 這段搬到 ex03/cart.js（具名 export，並從 format.js import 它要用的函式）----------
const addToCart = (cart, product, qty = 1) => {
  const found = cart.find((item) => item.id === product.id);
  if (found) {
    return cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + qty } : item));
  }
  return [...cart, { ...product, qty }];
};

const cartTotal = (cart) => cart.reduce((sum, { price, qty }) => sum + price * qty, 0);

const cartSummary = (cart) => [...cart.map(formatLine), `合計 ${formatPrice(cartTotal(cart))}`].join('\n');

// ---------- 這段搬到 ex03/main.js（import 上面三個檔案，然後執行）----------
const [soda, maltCake, , giftBox] = products;

let cart = [];
cart = addToCart(cart, maltCake, 2);
cart = addToCart(cart, soda);
cart = addToCart(cart, maltCake);
cart = addToCart(cart, giftBox);

console.log('巷口七號柑仔店 訂單明細');
console.log(cartSummary(cart));
