// 把資料和邏輯接到畫面上。這個檔案大部分已經寫好，只有 renderWeekly 要你完成。
import { weekly, specialDays, shop } from './hours.js';
import { WEEKDAYS, toDateKey, getHoursFor, getStatus, upcomingSpecialDays } from './status.js';

const data = { weekly, specialDays };
const $ = (id) => document.getElementById(id);

// 想看過年時頁面長怎樣？網址後面加 ?now=2027-02-05T14:40 就能假裝現在是那個時間。
const getNow = () => {
  const fake = new URLSearchParams(location.search).get('now');
  return fake ? new Date(fake) : new Date();
};

const hoursText = ({ closed, open, close }) => (closed ? '公休' : `${open}–${close}`);

const shortDate = (key) => {
  const [, m, d] = key.split('-').map(Number);
  return `${m}/${d}`;
};

// TODO：把每週營業時間畫成清單，從週一排到週日（順序 [1, 2, 3, 4, 5, 6, 0]）。
// 每一天產生一個 <li>，例如：<li><span>週一</span><span>08:00–21:00</span></li>
// 公休的那天顯示「公休」（上面的 hoursText 可以直接用）。
// 今天那一列加上 class="today"。
// 提示：order.map((day) => ...).join('')；星期名稱用 WEEKDAYS[day]，那天的資料用 weekly.find 找。
const renderWeekly = (now) => {
  const order = [1, 2, 3, 4, 5, 6, 0];
  return '<li>（TODO：在 js/main.js 完成 renderWeekly）</li>';
};

const renderSpecial = (now) =>
  upcomingSpecialDays(now, specialDays, 6)
    .map((d) => `<li><span>${shortDate(d.date)} ${d.label}</span><span>${hoursText(d)}</span></li>`)
    .join('');

const render = () => {
  const now = getNow();
  try {
    const { state, text } = getStatus(now, data);
    const today = getHoursFor(now, data);
    $('status').className = `status ${state}`;
    $('status-text').textContent = text;
    $('today').textContent = `今天 ${toDateKey(now)}（${today.label}）：${hoursText(today)}`;
    $('weekly').innerHTML = renderWeekly(now);
    const special = renderSpecial(now);
    $('special').innerHTML = special || '<li>近期沒有特別營業時間</li>';
  } catch (err) {
    $('status-text').textContent = 'status.js 還沒寫完，先跑 npm run sat 看哪裡沒過';
    console.error(err);
  }
};

$('shop-name').textContent = shop.name;
$('shop-info').textContent = `${shop.address}｜${shop.phone}`;
render();
setInterval(render, 60 * 1000);
