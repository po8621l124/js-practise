// 練習 3：綜合複習，箭頭函式、解構、rest/spread、陣列方法（30 題，約 90 分鐘）
// 寫完一題就跑一次：npm run mon3
// 規則：
//   1. 每一題都寫成箭頭函式（const 名字 = (...) => ...）。
//   2. B、C 兩段不能用 for 或 while，要用陣列方法。
//   3. 不能改到傳進來的陣列或物件。
// 每題下面的 `() => {}` 是空殼，把它換成你的答案（參數自己補）。

// 範例資料（測試會用一份一樣的資料）。想試可以在最下面 console.log，
// 再用 node mon-1221/ex03-mixed-practice.js 執行。
export const menu = [
  { id: 'd1', name: '珍珠奶茶', type: '奶茶', price: 60, sold: 120, available: true },
  { id: 'd2', name: '四季春青茶', type: '茶', price: 35, sold: 80, available: true },
  { id: 'd3', name: '芒果冰沙', type: '冰沙', price: 75, sold: 45, available: false },
  { id: 'd4', name: '鮮奶綠', type: '奶茶', price: 55, sold: 95, available: true },
  { id: 'd5', name: '檸檬綠茶', type: '茶', price: 50, sold: 60, available: true },
  { id: 'd6', name: '草莓冰沙', type: '冰沙', price: 80, sold: 30, available: true },
  { id: 'd7', name: '烏龍拿鐵', type: '奶茶', price: 65, sold: 0, available: false },
];

export const orders = [
  { id: 'o1', customer: '小明', items: [{ drinkId: 'd1', qty: 2 }, { drinkId: 'd2', qty: 1 }] },
  { id: 'o2', customer: '小美', items: [{ drinkId: 'd4', qty: 1 }] },
  { id: 'o3', customer: '小明', items: [{ drinkId: 'd6', qty: 3 }] },
];

// ========== A. 箭頭函式、解構、rest、spread（3-1 ~ 3-12）==========

// 3-1 用樣板字串組出價格。
//     formatPrice(60) → 'NT$60'
export const formatPrice = (price) => `NT$${price}`;

// 3-2 物件解構取出 firstName、lastName，姓在前。
//     getFullName({ firstName: '小明', lastName: '王' }) → '王小明'
export const getFullName = ({firstName:a,lastName:b}) => `${b}${a}`;

// 3-3 物件解構加「兩個」預設值：size 預設 'M'，ice 預設 '正常冰'。
//     getDrinkLabel({ name: '珍珠奶茶', size: 'L', ice: '少冰' }) → '珍珠奶茶（L／少冰）'
//     getDrinkLabel({ name: '珍珠奶茶' })                        → '珍珠奶茶（M／正常冰）'
export const getDrinkLabel = ({name, size='M',ice='正常冰'}) => `${name}（${size}／${ice}）`;

// 3-4 用陣列解構「跳過第一個」，拿第二個（不能寫 arr[1]）。
//     getSecond(['a', 'b', 'c']) → 'b'
//     提示：[ , second]
export const getSecond = ([, second]) => second;

// 3-5 巢狀解構：取出 location 裡的 lat、lng，回傳成陣列。
//     getCoords({ name: '總店', location: { lat: 24.1, lng: 120.6 } }) → [24.1, 120.6]
export const getCoords = ({location:{lat, lng}}) => [lat, lng];

// 3-6 解構時改名字：把 n 改叫 name、p 改叫 price。
//     normalize({ n: '珍珠奶茶', p: 60 }) → { name: '珍珠奶茶', price: 60 }
//     提示：({ n: name, ... })
export const normalize = ({n:name,p:price}) => ({name, price});

// 3-7 rest 參數收任意個數字，回傳最大的；沒傳任何數字回傳 0。
//     maxOf(3, 9, 2) → 9     maxOf() → 0
//     提示：Math.max(...陣列)，但 Math.max() 沒東西時會給 -Infinity
export const maxOf = (...nums) => (nums.length? Math.max(...nums):0);

// 3-8 用 spread 在陣列最後加一個，回傳新陣列（不能用 push）。
//     addItem(['珍珠'], '椰果') → ['珍珠', '椰果']
export const addItem = (a,b) => [...a,b];

// 3-9 物件 rest：拿掉 password，回傳剩下的欄位（不能用 delete）。
//     omitPassword({ id: 'u1', name: '小明', password: '1234' }) → { id: 'u1', name: '小明' }
export const omitPassword = ({password, ...rest}) => rest;

// 3-10 用 spread 複製物件並把 qty 換成新的。
//     updateQty({ drinkId: 'd1', qty: 1, ice: '少冰' }, 3) → { drinkId: 'd1', qty: 3, ice: '少冰' }
export const updateQty = (a,b) => ({...a, qty: b});

// 3-11 第一個參數是標題，後面任意個用 rest 收起來，用 '、' 接起來。
//     joinTags('加料', '珍珠', '椰果') → '加料：珍珠、椰果'
export const joinTags = (title,...rest) => `${title}：${rest.join('、')}`;

// 3-12 合併兩個陣列並去掉重複的。
//     uniqueMerge(['珍珠', '椰果'], ['椰果', '布丁']) → ['珍珠', '椰果', '布丁']
//     提示：new Set(陣列) 會自動去重複，再用 [...set] 變回陣列
export const uniqueMerge = (a,b) => [...new Set([...a,...b])];

// ========== B. 陣列方法（3-13 ~ 3-25），list 都是上面 menu 那種格式 ==========

// 3-13 map：回傳所有價格。
//     getPrices(menu) → [60, 35, 75, 55, 50, 80, 65]
export const getPrices = (menu) => menu.map(x => x.price);

// 3-14 filter：回傳 available 是 true 的飲料。
export const availableDrinks = (a) => a.filter(item => item.available);

// 3-15 find：用名稱找飲料，找不到回傳 undefined。
//     findByName(menu, '鮮奶綠') → { id: 'd4', ... }
export const findByName = (menu, name) => menu.find(b=>b.name === name);

// 3-16 reduce：所有飲料的 sold 加總。
//     totalSold(menu) → 430     totalSold([]) → 0
export const totalSold = (menu) => menu.reduce((acc,n) => acc+n.sold,0);

// 3-17 reduce：營業額 = 每杯的 price × sold 加總。
//     revenue(menu) → 24000
export const revenue = (menu) => menu.reduce((acc,n) => acc + (n.price * n.sold), 0);

// 3-18 some：有沒有任何一杯 available 是 false？
//     hasUnavailable(menu) → true
export const hasUnavailable = (menu) => menu.some(a => a.available === false);

// 3-19 every：是不是每一杯都「低於」max 元？
//     allCheaperThan(menu, 100) → true     allCheaperThan(menu, 80) → false
export const allCheaperThan = (menu,max) => menu.every(a => a.price < max);

// 3-20 findIndex：回傳某個 id 在第幾個位置，找不到是 -1。
//     indexOfId(menu, 'd3') → 2
export const indexOfId = (menu, id) => menu.findIndex(item => item.id === id);

// 3-21 依 sold「由多到少」排序後回傳名稱。記得先複製再 sort。
//     namesBySold(menu) → ['珍珠奶茶', '鮮奶綠', '四季春青茶', '檸檬綠茶', '芒果冰沙', '草莓冰沙', '烏龍拿鐵']
export const namesBySold = (menu) => [...menu].sort((a,b)=> b.sold - a.sold).map(item=>item.name)

// 3-22 賣最好的前 n 名名稱。可以直接用 3-21 的結果再 slice。
//     topN(menu, 3) → ['珍珠奶茶', '鮮奶綠', '四季春青茶']
export const topN = (menu,n) => [...menu].sort((a,b)=> b.sold - a.sold).map(item=>item.name).slice(0,n);

// 3-23 reduce 分組：依 type 把名稱放進陣列。
//     groupByType(menu) → { 奶茶: ['珍珠奶茶', '鮮奶綠', '烏龍拿鐵'], 茶: ['四季春青茶', '檸檬綠茶'], 冰沙: ['芒果冰沙', '草莓冰沙'] }
export const groupByType = (menu) => menu.reduce((acc,item)=>{
  if(!acc[item.type]){
    acc[item.type]=[]
  }
  acc[item.type].push(item.name);
  return acc;
},{});

// 3-24 先用 map 拿出所有名稱，再用 includes 判斷有沒有這個名字。
//     isOnMenu(menu, '檸檬綠茶') → true     isOnMenu(menu, '紅茶') → false
export const isOnMenu = (menu, name) => menu.map(item=>item.name).includes(name);

// 3-25 平均價格，四捨五入成整數（Math.round）；空陣列回傳 0。
//     averagePrice(menu) → 60
export const averagePrice = (menu) => menu.length === 0 ? 0 : Math.round(menu.reduce((acc,n) => acc + n.price, 0)/menu.length);

// ========== C. 綜合（3-26 ~ 3-30），會用到上面的 orders ==========

// 3-26 一張訂單的總金額：每個品項用 drinkId 去 menu 找價格，乘上 qty 再加總。
//     orderTotal(orders[0], menu) → 155   （珍珠奶茶 60×2 + 四季春青茶 35×1）
export const orderTotal = (order, menu) => order.items.reduce((acc,n) => acc + (menu.find(d=>d.id===n.drinkId)?.price ?? 0) * n.qty,0);

// 3-27 訂單摘要：'名稱 x數量'，用 '、' 接起來。
//     orderSummary(orders[0], menu) → '珍珠奶茶 x2、四季春青茶 x1'
export const orderSummary = (order,menu) => order.items.map(b => `${menu.find(d=>d.id === b.drinkId).name} x${b.qty}`).join('、');

// 3-28 某位客人的所有訂單 id。
//     customerOrderIds(orders, '小明') → ['o1', 'o3']
export const customerOrderIds = (order, customer) => order.filter(b => b.customer === customer).map(b=>b.id);

// 3-29 所有訂單加起來總共幾杯。請用 flatMap 把每張訂單的 items 攤平成一個陣列再加總。
//     totalCups(orders) → 7
export const totalCups = (orders) => orders.flatMap(a => a.items).reduce((acc,n)=> acc + n.qty,0);

// 3-30 某個 type 的飲料打折：price 乘 rate 後四捨五入，其他飲料不變。
//     回傳新陣列，不能改到原本的 menu（提示：map 裡用 { ...d, price: ... }）。
//     applyDiscount(menu, '冰沙', 0.9) 的價格 → [60, 35, 68, 55, 50, 72, 65]
export const applyDiscount = (menu, type, rate) => menu.map(d => (d.type === type ? { ...d, price: Math.round(d.price * rate) } : d));
