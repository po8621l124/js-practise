// 營業狀態的邏輯。今天下午主要寫這個檔案。
// 每寫完一個函式就跑：npm run sat
// 這裡的函式都只吃參數、回傳結果，不碰畫面，所以可以直接測試。

export const WEEKDAYS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];

// 1. 把 Date 轉成 'YYYY-MM-DD'（用當地時間）。
//    toDateKey(new Date(2027, 1, 5)) → '2027-02-05'（注意：月份從 0 開始，1 是二月）
//    提示：getFullYear、getMonth、getDate，加上 String(n).padStart(2, '0')
export const toDateKey = (date) => {
  // TODO
};

// 2. 把 'HH:MM' 轉成「從午夜算起第幾分鐘」。
//    toMinutes('08:30') → 510
//    提示：用陣列解構 const [h, m] = time.split(':').map(Number)
export const toMinutes = (time) => {
  // TODO
};

// 3. 找出某一天的營業時間。特別日子優先，沒有才用平常的每週時間。
//    參數 data 是 { weekly, specialDays }，請直接在參數用物件解構。
//    回傳格式（一定要有 label 和 closed）：
//      有營業：{ label, closed: false, open: '08:00', close: '15:00' }
//      公休：  { label, closed: true }
//    label：特別日子用它自己的 label（例如 '除夕'），平常日子用星期（例如 '週二'）。
//    提示：specialDays.find(...)、weekly.find(...)
export const getHoursFor = (date, data) => {
  // TODO
};

// 4. 算出現在的營業狀態，回傳 { state, text }。五種情況：
//    公休：           { state: 'day-off',      text: '週二公休' }       （用 label 組：`${label}公休`）
//    還沒開：         { state: 'before-open',  text: '還沒開門，08:00 開始營業' }
//    營業中：         { state: 'open',         text: '營業中，21:00 打烊' }
//    離打烊不到 30 分：{ state: 'closing-soon', text: '快打烊了，21:00 關門' }
//    已經打烊：       { state: 'closed',       text: '今天已打烊' }
//    開門那一分鐘算營業中；到了打烊那一分鐘算已打烊。
//    提示：用上面寫好的 getHoursFor 和 toMinutes；現在幾分鐘 = getHours() * 60 + getMinutes()
export const getStatus = (date, data) => {
  // TODO
};

// 5. 列出「今天以後（含今天）」最近的幾個特別日子，依日期由近到遠，最多 count 個。
//    upcomingSpecialDays(new Date(2027, 1, 6), specialDays, 2)
//      → [初一那筆, 初二那筆]
//    提示：'YYYY-MM-DD' 字串可以直接用 >= 比大小；filter、sort（或 toSorted）、slice。
//    不能改到傳進來的 specialDays。
export const upcomingSpecialDays = (date, specialDays, count = 3) => {
  // TODO
};
