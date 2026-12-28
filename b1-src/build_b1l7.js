// node b1-src/build_b1l7.js → b1l7-p1…p5.html、b1l7-race1/2.html
// 第六、七課的新詞放在 dict_b1l6.txt、dict_b1l7.txt，建置時接在共用的 dict.txt 後面（共用檔沒有改）。
const fs = require('fs'), path = require('path'), rd = fs.readFileSync;
fs.readFileSync = (f, ...a) => { const s = rd(f, ...a); return path.basename(String(f)) === 'dict.txt' ? [s, ...['6', '7'].map(n => rd(path.join(__dirname, `dict_b1l${n}.txt`), 'utf8'))].join('\n') : s; };
process.argv[2] = 'b1l7'; require('./build.js');
