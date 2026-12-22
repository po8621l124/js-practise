// 營業時間資料（範例資料，店是虛構的）。
// 這個檔案只放資料，不放邏輯：要改時間只改這裡，status.js 和 main.js 都不用動。

// 平常每週的營業時間。day 跟 Date 的 getDay() 一樣：0 是週日，1 是週一……6 是週六。
export const weekly = [
  { day: 0, open: '09:00', close: '21:00' },
  { day: 1, open: '08:00', close: '21:00' },
  { day: 2, closed: true },
  { day: 3, open: '08:00', close: '21:00' },
  { day: 4, open: '08:00', close: '21:00' },
  { day: 5, open: '08:00', close: '22:00' },
  { day: 6, open: '09:00', close: '22:00' },
];

// 特別的日子：這些日期蓋過上面的平常時間。日期格式一律 'YYYY-MM-DD'。
export const specialDays = [
  { date: '2026-12-31', label: '跨年夜', open: '08:00', close: '23:30' },
  { date: '2027-01-01', label: '元旦', open: '10:00', close: '18:00' },
  { date: '2027-02-05', label: '除夕', open: '08:00', close: '15:00' },
  { date: '2027-02-06', label: '初一', closed: true },
  { date: '2027-02-07', label: '初二', closed: true },
  { date: '2027-02-08', label: '初三', open: '10:00', close: '18:00' },
  { date: '2027-02-09', label: '初四', open: '10:00', close: '18:00' },
  { date: '2027-02-10', label: '初五開工', open: '08:00', close: '21:00' },
];

// 店家基本資料
export const shop = {
  name: '巷口七號柑仔店',
  address: '台中市○○區巷口七號（範例地址）',
  phone: '04-0000-0000（範例電話）',
};
