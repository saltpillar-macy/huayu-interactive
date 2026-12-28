// node b1-src/build_b1l6.js → b1l6-p1…p5.html、b1l6-race1/2.html
// 第六課的新詞放在 dict_b1l6.txt，建置時接在共用的 dict.txt 後面（做第六課時沒有改共用檔）。
const fs = require('fs'), path = require('path'), rd = fs.readFileSync;
fs.readFileSync = (f, ...a) => { const s = rd(f, ...a); return path.basename(String(f)) === 'dict.txt' ? s + '\n' + rd(path.join(__dirname, 'dict_b1l6.txt'), 'utf8') : s; };
process.argv[2] = 'b1l6'; require('./build.js');
