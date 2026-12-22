// 週四 Git 練習的自我檢查。
// 用法：node thu-1224/check-git.js ex04 <練習資料夾路徑>
//       node thu-1224/check-git.js ex05 <練習資料夾路徑>
// 例如：node thu-1224/check-git.js ex04 ../git-practice/ex04
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [which, dirArg] = process.argv.slice(2);
const rules = {
  ex04: { branch: 'feature/add-menu', files: ['index.html', 'menu.html'] },
  ex05: { branch: 'feature/new-hours', files: ['hours.txt'] },
};
if (!rules[which] || !dirArg) {
  console.log('用法：node thu-1224/check-git.js ex04 <資料夾>  或  node thu-1224/check-git.js ex05 <資料夾>');
  process.exit(1);
}
const dir = resolve(dirArg);
const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const tryGit = (...args) => {
  try {
    return git(...args);
  } catch {
    return null;
  }
};

const { branch, files } = rules[which];
let passed = 0;
let failed = 0;
const check = (ok, good, bad) => {
  console.log(ok ? `✔ ${good}` : `✖ ${bad}`);
  ok ? passed++ : failed++;
  return ok;
};

console.log(`檢查 ${which}：${dir}\n`);
if (!check(tryGit('rev-parse', '--is-inside-work-tree') === 'true', '這是一個 Git 儲存庫', '這個資料夾還不是 Git 儲存庫，先 git init')) process.exit(1);

const gitDir = resolve(dir, git('rev-parse', '--git-dir'));
check(!existsSync(join(gitDir, 'MERGE_HEAD')), '沒有卡在合併到一半', '還在合併中：解完衝突後要 git add 再 git commit');
check(tryGit('branch', '--show-current') === 'main', '目前在 main 分支', '請切回 main：git switch main');
check(tryGit('rev-parse', '--verify', '--quiet', `refs/heads/${branch}`) !== null, `有 ${branch} 分支`, `找不到 ${branch} 分支（名字要一模一樣）`);
const merged = (tryGit('branch', '--merged', 'main') ?? '').split('\n').map((s) => s.replace(/^[*+]?\s*/, ''));
check(merged.includes(branch), `${branch} 已經合併進 main`, `${branch} 還沒合併進 main`);
const merges = Number(tryGit('rev-list', '--merges', '--count', 'main') ?? 0);
check(merges >= 1, 'main 上有一個合併 commit（兩條線接回來）', 'main 上沒有合併 commit：兩邊都要各有新 commit 再合併');
for (const f of files) {
  check(tryGit('ls-files', '--error-unmatch', f) !== null, `${f} 有被 Git 追蹤`, `${f} 沒有 commit 進去`);
}
const markers = tryGit('grep', '-n', '-E', '^(<<<<<<<|=======|>>>>>>>)');
check(!markers, '檔案裡沒有殘留的衝突標記', `還有衝突標記沒刪：\n${markers}`);
check(tryGit('status', '--porcelain') === '', '所有改動都已 commit', '還有沒 commit 的改動，看 git status');

console.log(`\n通過 ${passed} 項，還差 ${failed} 項。`);
console.log(failed === 0 ? '全部通過！' : '照 ✖ 的提示修好，再跑一次。');
process.exit(failed === 0 ? 0 : 1);
