# 週三 12/23：ES 模組 import 與 export（約 2 小時）

| 時間 | 做什麼 |
|---|---|
| 25 分 | 讀 JavaScript.info：〈模組簡介〉〈匯出和匯入〉 |
| 5 分 | 跑一次原本的檔案：`node wed-1223/start/all-in-one.js` |
| 60 分 | 練習 3：把 `start/all-in-one.js` 拆進 `ex03` 的四個檔案 |
| 20 分 | 加做：在瀏覽器跑同一份模組 |

## 練習 3

`all-in-one.js` 可以跑、結果也對，只是全部擠在一個檔案。照檔案裡的分段註解，搬到：

- `ex03/products.js`：商品資料，用 `export default`
- `ex03/format.js`：`formatPrice`、`formatLine`，用具名 `export`
- `ex03/cart.js`：`addToCart`、`cartTotal`、`cartSummary`，具名 `export`，並從 `./format.js` import
- `ex03/main.js`：import 上面三個，執行最後那段

檢查：

```
npm run wed
```

最後一關會實際執行 `ex03/main.js`，輸出要和 `all-in-one.js` 一字不差。

常見錯誤：`import ... from './format'` 少了 `.js`。在 Node 和瀏覽器裡，副檔名都要寫。

## 加做：在瀏覽器跑

1. 先直接雙擊 `ex03/index.html`，按 F12（Mac：Cmd+Option+I）看 Console 的錯誤。
2. 再改用伺服器開：
   ```
   node serve.js wed-1223/ex03
   ```
   打開 http://localhost:8080 ，Console 會印出訂單明細。按 Ctrl+C 關掉伺服器。

想一想：為什麼雙擊打開不行？（關鍵字：CORS、file://）
