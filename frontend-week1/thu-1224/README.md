# 週四 12/24：Git 分支、合併、解衝突（約 2 小時）

| 時間 | 做什麼 |
|---|---|
| 30 分 | 讀為你自己學 Git：〈開始使用分支〉〈合併分支〉〈合併發生衝突了，怎麼辦？〉 |
| 30 分 | 練習 4：開分支、合併 |
| 30 分 | 練習 5：故意做出衝突，再解掉 |
| 30 分 | 把這週的練習推上 GitHub |

兩個練習都開在 `frontend-week1` **旁邊**的新資料夾 `git-practice`，不要開在 `frontend-week1` 裡面。檔案一律用 VS Code 建立和編輯（`code 檔名`），不要用 `echo` 寫檔，Windows 的 echo 會存成奇怪的編碼。

commit 訊息先用英文，Windows 終端機顯示中文 log 有時會變亂碼。

---

## 練習 4：開分支、合併

從 `frontend-week1` 資料夾開始：

```
cd ..
mkdir git-practice
cd git-practice
mkdir ex04
cd ex04
git init
```

1. `code index.html`，寫一行 `<h1>巷口七號柑仔店</h1>`，存檔。
   ```
   git add index.html
   git commit -m "add home page"
   ```
2. 開新分支並切過去，做一個商品頁：
   ```
   git switch -c feature/add-menu
   ```
   `code menu.html`，寫 `<h1>商品</h1>`，存檔。
   ```
   git add menu.html
   git commit -m "add menu page"
   ```
3. 切回 main，在 main 上也改點東西（改**另一個**檔案）：
   ```
   git switch main
   ```
   在 `index.html` 加一行 `<p>營業時間 09:00-21:00</p>`，存檔。
   ```
   git commit -am "add opening hours"
   ```
4. 合併：
   ```
   git merge feature/add-menu
   ```
   VS Code 會打開合併訊息，直接關掉那個分頁就好（訊息已經寫好）。
5. 看圖：
   ```
   git log --oneline --graph --all
   ```
   應該長這樣（亂碼數字每個人不同）：
   ```
   *   86d6e9f (HEAD -> main) Merge branch 'feature/add-menu'
   |\
   | * c287b6b (feature/add-menu) add menu page
   * | cf02cc8 add opening hours
   |/
   * 9bdbd87 add home page
   ```
6. 檢查：
   ```
   node ../../frontend-week1/thu-1224/check-git.js ex04 .
   ```
   看到「全部通過！」就完成。

想一想：如果第 3 步 main 沒有任何新 commit，合併後圖會長什麼樣？（關鍵字：fast-forward）

---

## 練習 5：做出衝突，再解掉

情境：你想延長營業時間，同一時間老闆娘在 main 上改成縮短。兩邊改了**同一行**，Git 不知道聽誰的。

```
cd ..
mkdir ex05
cd ex05
git init
```

1. `code hours.txt`，寫兩行，存檔：
   ```
   巷口七號柑仔店 營業時間
   週一到週日 09:00-21:00
   ```
   ```
   git add hours.txt
   git commit -m "add hours"
   ```
2. 開分支，把第二行改成 `週一到週日 08:00-22:00`，存檔：
   ```
   git switch -c feature/new-hours
   git commit -am "longer hours"
   ```
3. 切回 main，把**同一行**改成 `週一到週日 10:00-20:00`，存檔：
   ```
   git switch main
   git commit -am "shorter hours"
   ```
4. 合併，會看到 `CONFLICT`：
   ```
   git merge feature/new-hours
   ```
5. 在 VS Code 打開 `hours.txt`，會看到 `<<<<<<<`、`=======`、`>>>>>>>` 三條線。上面是 main 的版本，下面是分支的版本。
   - 可以按上方的「接受目前的變更 / 接受傳入的變更 / 接受兩者」，或直接手改成你決定的時間，例如 `週一到週日 09:30-21:30`。
   - 三條標記線一定要刪乾淨，存檔。
6. 告訴 Git 解完了：
   ```
   git add hours.txt
   git commit -m "merge new hours, resolve conflict"
   ```
7. 檢查：
   ```
   node ../../frontend-week1/thu-1224/check-git.js ex05 .
   ```
   做到一半想看哪裡沒好，隨時都可以跑這行，它會告訴你下一步。

---

## 把這週的練習推上 GitHub

把整個 `frontend-week1` 資料夾變成一個 GitHub 儲存庫。

1. 在 GitHub 網站右上角 `+` → New repository，名稱 `frontend-week1`，**不要**勾 README，按建立。
2. 回到 `frontend-week1` 資料夾：
   ```
   cd ../../frontend-week1
   git init
   git add .
   git commit -m "week 1 exercises"
   git remote add origin https://github.com/你的帳號/frontend-week1.git
   git push -u origin main
   ```
3. 第一次 push 會要你登入。Windows 會跳出瀏覽器登入視窗。Mac 如果問密碼，GitHub 不收帳號密碼，要到 GitHub 的 Settings → Developer settings 產生 personal access token，貼在密碼的位置。

之後每完成一題就：

```
git add .
git commit -m "finish ex02"
git push
```

練習 4 和 5 想一起放上去的話，照同樣步驟各開一個儲存庫（`git-ex04`、`git-ex05`）推上去，加分不強制。

資料夾裡已經有一個 `.gitignore`，裡面寫了 `_solutions/`，所以解答只留在你電腦上，不會被推上 GitHub。想一起放上去就把那行刪掉。
