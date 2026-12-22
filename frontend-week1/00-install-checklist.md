# 安裝檢查清單（晚餐前做完，約 30 分鐘）

裝三樣：VS Code、Node.js、Git。每樣裝完都跑一次「檢查」那行指令，看到版本號就算過。已經裝過的直接跳到檢查。

指令要打在「終端機」：Windows 用 **PowerShell**（開始選單搜尋 PowerShell），Mac 用 **終端機 Terminal**。裝完新東西後，**把終端機關掉重開**，新指令才會生效。

## 1. VS Code（程式編輯器）

- **Windows**：到 https://code.visualstudio.com 下載安裝。安裝時勾「加入 PATH」和「新增『以 Code 開啟』動作」。
- **Mac**：到 https://code.visualstudio.com 下載，拖進「應用程式」。打開 VS Code，按 `Cmd+Shift+P`，輸入 `shell command`，選 **Install 'code' command in PATH**。

檢查：

```
code --version
```

看到像 `1.10x.x` 的版本號就過。

## 2. Node.js（在電腦上跑 JavaScript）

- 到 https://nodejs.org 下載標示 **LTS** 的版本，一路按下一步。
- Windows 也可以在 PowerShell 打：`winget install OpenJS.NodeJS.LTS`

檢查：

```
node -v
npm -v
```

`node -v` 要是 **v20 以上**（例如 `v22.x.x` 或 `v24.x.x`），`npm -v` 有出現數字就好。

## 3. Git（版本控制）

- **Windows**：到 https://git-scm.com 下載 Git for Windows，選項都用預設，一路下一步。或在 PowerShell 打：`winget install Git.Git`
- **Mac**：在終端機打 `git --version`。如果跳出要安裝「命令列開發者工具」，按安裝，等它跑完。

檢查：

```
git --version
```

要是 **2.28 以上**（才能用 `main` 當預設分支）。

### Git 第一次設定（只要做一次）

名字和 Email 用你 GitHub 帳號上的：

```
git config --global user.name "你的名字"
git config --global user.email "你的 GitHub Email"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
```

最後一行讓合併訊息用 VS Code 編輯，不會卡在看不懂的 vim 畫面。

檢查：

```
git config --global --list
```

看到 `user.name`、`user.email`、`init.defaultbranch=main` 三行就好。

## 4. 最後一關：把練習資料夾跑起來

1. 把 `frontend-week1` 資料夾放到好找的地方，例如「文件」底下。
2. 用 VS Code 打開這個資料夾（檔案 → 開啟資料夾）。
3. 在 VS Code 裡按 `` Ctrl+` ``（Mac 也是 `` Ctrl+` ``）打開內建終端機，打：

```
npm run mon
```

看到一堆紅色 ✖ 和 `fail` 就**代表成功**：工具都裝好了，只是練習題還沒寫。今晚把它們一個個變成綠色 ✔。

## 卡住時

- **找不到指令**（`not recognized` 或 `command not found`）：關掉終端機重開；還不行就重開機。
- **Windows PowerShell 說「已停用指令碼執行」**：`npm` 指令被擋時，改用「命令提示字元 cmd」跑，或在 VS Code 終端機右上角的 `+` 旁選 **Command Prompt**。
- **Mac 的 `code` 指令找不到**：回到第 1 步，重做 Install 'code' command in PATH。
