# 即時作答牆原始檔

- `wall.src.html`：作答牆（老師投影）。各課題組寫在 `SETS`，key 是課別（B4L5…）。
- `answer.src.html`：學生作答頁（每課共用）。
- `wall-core.js`：讀寫 Google 表單／試算表。
- `cfg.json`：老師的 Google 表單 formResponse 網址、entry 代碼、試算表 ID 與 gid。
- `build.py`：`python3 wall-src/build.py B4L6` 產生 `wall-b4l6.html` 和 `answer.html`；加 `--demo` 產生 `wall-src/out/` 示範版（不連表單，給測試用）。
- `slides-b4l5.py`：在 Slides 簡報裡產生綠色「作答牆」提示頁的範例（每頁一題）。
- `pdf-b4l5.html`：一頁 A4「即時作答牆使用說明」範本。

新增一課後，記得在 `wall.html` 的 `LESSONS` 加一行。
