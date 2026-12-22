// 練習 1：箭頭函式、解構、rest 與 spread（約 40 分鐘）
// 先讀：JavaScript.info 的「箭頭函式基礎」「解構賦值」「Rest 參數與 Spread 語法」
// 寫完一題就跑一次：npm run mon
// 規則：每一題都要寫成「箭頭函式」（const 名字 = (...) => ...）。

// 1-1 把下面這個舊寫法改成箭頭函式，並用樣板字串 `...${}...` 組字。
//     greet('小明') → '嗨，小明！'
export const greet = (name) => `嗨，${name}！`;

// 1-2 用「物件解構」取出 name 和 city，city 沒給時預設是 '台中'。
//     getShopTitle({ name: '巷口七號柑仔店', city: '台南' }) → '巷口七號柑仔店（台南）'
//     getShopTitle({ name: '巷口七號柑仔店' })               → '巷口七號柑仔店（台中）'
//     提示：參數可以直接寫成 ({ name, city = '台中' }) => ...
export const getShopTitle = ({name,city='台中'}) => `${name}（${city}）`;

// 1-3 用「陣列解構」加 rest，拿出第一個和剩下的。
//     firstAndRest(['a', 'b', 'c']) → { first: 'a', rest: ['b', 'c'] }
export const firstAndRest = ([first, ...rest]) => ({first, rest});

// 1-4 用陣列解構把兩個值對調。
//     swap([1, 2]) → [2, 1]
export const swap = ([a,b]) =>[b,a];

// 1-5 用 spread 合併設定：overrides 蓋過 defaults，而且「不能改到 defaults 本身」。
//     mergeSettings({ theme: 'light', lang: 'zh' }, { theme: 'dark' })
//       → { theme: 'dark', lang: 'zh' }
export const mergeSettings = (defaults, overrides) => ({...defaults, ...overrides});

// 1-6 用 rest 參數接收任意個數字，回傳總和。沒有數字時回傳 0。
//     sumAll(1, 2, 3) → 6     sumAll() → 0
//     （加總可以先用 for...of，明天前學會 reduce 再回來改也行）
export const sumAll = (...nums) => {
  let total = 0;

  for(let num of nums){
    total += num;
  }
  return total;
};

// 1-7 巢狀解構：從訂單取出 id、customer 裡的 name、items 的數量。
//     describeOrder({ id: 'A001', customer: { name: '王小明', phone: '0912…' }, items: ['豆花', '仙草', '粉圓'] })
//       → '訂單 A001：王小明，共 3 件'
export const describeOrder = ({ id, customer: { name }, items }) => `訂單 ${id}：${name}，共 ${items.length} 件`;

