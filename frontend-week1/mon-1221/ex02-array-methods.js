// 練習 2：陣列方法（約 60 分鐘）
// 先讀：JavaScript.info 的「陣列方法」
// 寫完一題就跑一次：npm run mon
//
// 2-1 到 2-4 已經用 for 迴圈寫好、也是對的。你的工作是「改寫」：
// 用 map、filter、find、reduce 重寫，函式裡不能再出現 for 或 while。
// 2-5 到 2-8 是新題目，直接用陣列方法寫。
// 每一題都不能改到傳進來的陣列。

// 範例資料（測試會用一份一樣的資料）。想試試看可以在檔案最下面 console.log，
// 再用 node mon-1221/ex02-array-methods.js 執行。
export const products = [
  { id: 'p1', name: '向日葵花束', category: '花束', price: 880, stock: 5 },
  { id: 'p2', name: '多肉小盆栽', category: '盆栽', price: 350, stock: 0 },
  { id: 'p3', name: '玫瑰禮盒', category: '禮盒', price: 1680, stock: 2 },
  { id: 'p4', name: '滿天星花束', category: '花束', price: 520, stock: 8 },
  { id: 'p5', name: '琴葉榕', category: '盆栽', price: 1280, stock: 1 },
  { id: 'p6', name: '乾燥花束', category: '花束', price: 450, stock: 0 },
];

// 2-1 改寫成 map：回傳所有商品名稱。
export const getNames = (list) => list.map((item) => item.name);

// 2-2 改寫成 filter：回傳有庫存（stock > 0）的商品。
export const inStock = (list) => list.filter((item) => item.stock > 0);

// 2-3 改寫成 find：用 id 找商品，找不到回傳 undefined。
export const findById = (list, id) => list.find((item) => item.id === id);

// 2-4 改寫成 reduce：算全部庫存加起來有幾件。
export const totalStock = (list) => list.reduce((total, n) => total + n.stock , 0);

// 2-5 篩出某分類的商品，依價格「由低到高」排好。
//     注意：sort 會改到原陣列，要先複製（[...arr] 或 toSorted）。
//     byCategory(products, '花束') → 乾燥花束(450)、滿天星花束(520)、向日葵花束(880)
export const byCategory = (list, category) => [...list].filter((item) => item.category === category).sort((a,b) => a.price - b.price);

// 2-6 用 some 和 every 回答兩個問題：
//     anyUnder：有沒有任何商品價格低於 max？
//     allInStock：是不是每個商品都有庫存？
//     priceCheck(products, 400) → { anyUnder: true, allInStock: false }
export const priceCheck = (list, max) => ({
  anyUnder: list.some((item) => item.price < max),
  allInStock: list.every((item) => item.stock > 0),
});

// 2-7 用 reduce 數每個分類有幾個商品。
//     countByCategory(products) → { 花束: 3, 盆栽: 2, 禮盒: 1 }
export const countByCategory = (list) => 
  list.reduce((counts, {category}) => {
    counts[category] = (counts[category] ?? 0) + 1;
    return counts;
}, {});


// 2-8 把下面 cheapNamesOld 的 for 迴圈，改寫成 filter 接 map 的一行。
//     回傳「價格 <= max 而且有庫存」的商品名稱，格式像 '滿天星花束 $520'。
export const cheapNamesOld = (list, max) => {
  const result = [];
  for (const item of list) {
    if (item.price <= max && item.stock > 0) {
      result.push(item.name + ' $' + item.price);
    }
  }
  return result;
};

export const cheapNames = (list, max) => 
  list
  .filter(item => item.price <= max && item.stock > 0)
  .map((item) => `${item.name} $${item.price}`);
