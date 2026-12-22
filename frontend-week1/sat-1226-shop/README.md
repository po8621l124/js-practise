# 週六 12/26：巷口七號柑仔店首頁營業狀態（約 4 小時）

做一個首頁，打開就知道「現在有沒有開」，而且到了跨年、過年會自動換成特別營業時間。

## 檔案

- `js/hours.js`：營業時間**資料**（已寫好）。平常每週時間 + 特別日子。
- `js/status.js`：營業狀態的**邏輯**，5 個函式，**主要寫這個**。
- `js/main.js`：把資料和邏輯接到畫面上，只有 `renderWeekly` 要寫。
- `index.html`、`style.css`：已寫好。
- `status.test.js`：`status.js` 的自我檢查。

資料、邏輯、畫面分三個檔案，用 import 接起來，這就是週三練的模組。

## 時間分配

| 時間 | 做什麼 |
|---|---|
| 20 分 | 開分支：在 `frontend-week1` 打 `git switch -c feature/shop-status` |
| 20 分 | 讀 `hours.js` 和 `status.js` 的註解，跑 `npm run sat` 看 7 個 ✖ |
| 2 小時 | 照順序寫 `status.js` 的 1 到 5，每寫完一個就跑 `npm run sat` |
| 30 分 | 寫 `main.js` 的 `renderWeekly`，開瀏覽器看畫面 |
| 30 分 | commit、合併回 main、推上 GitHub |

## 開瀏覽器看

```
node serve.js sat-1226-shop
```

打開 http://localhost:8080 。想看別的時間，網址後面加 `?now=`：

- http://localhost:8080/?now=2027-02-05T14:40 （除夕下午，快打烊）
- http://localhost:8080/?now=2027-02-06T12:00 （初一，公休）
- http://localhost:8080/?now=2026-12-29T12:00 （週二，公休）
- http://localhost:8080/?now=2026-12-28T07:30 （週一早上，還沒開）

## 做完後合併

```
git add .
git commit -m "shop status page"
git switch main
git merge feature/shop-status
git push
```

## 加分（有空再做）

- 打烊後顯示「明天 08:00 開門」：找出明天的營業時間，公休就繼續往後找。
- 在 `status.test.js` 自己加一個測試：初五開工那天 21:00 以後應該是 `closed`。
