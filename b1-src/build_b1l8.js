// node b1-src/build_b1l8.js → b1l8-p1…p5.html、b1l8-race1/2.html
// 第八課的新詞（含第七課的詞）放在 dict_b1l8.txt，建置時接在共用的 dict.txt 和 dict_b1l6.txt 後面；語法詞的歸課寫在這裡（沒有改共用檔）。
const fs = require('fs'), path = require('path'), rd = fs.readFileSync;
fs.readFileSync = (f, ...a) => { const s = rd(f, ...a); return path.basename(String(f)) === 'dict.txt' ? s + '\n' + ['dict_b1l6.txt', 'dict_b1l8.txt'].map(x => rd(path.join(__dirname, x), 'utf8')).join('\n') : s; };
const { L } = require('./pinyin_level.js'); '好聽 好找 好買 好唱 好學 好騎 難吃 難喝 難看 難聽 難唱 難學 難找 難騎'.split(' ').forEach(w => { L[w] = new Set([8]); });
process.argv[2] = 'b1l8'; require('./build.js');
