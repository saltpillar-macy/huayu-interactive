// node b1-src/build.js b1l2 → 根目錄 b1l2-p1…p5.html、b1l2-race1/2.html（公開版，不含老師代碼；代碼從網址 ?k= 來）
const fs = require('fs'), path = require('path'); const les = process.argv[2]; const R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const { level, seen } = require('./pinyin_level.js'); // 第 5–8 課依課省略拼音（題目檔 level: 課號）
const D = {}; R('dict.txt').split(/[;\n]/).forEach(e => { const [h, p] = e.split('='); if (h && p) D[h.trim()] = p.trim(); }); const M = Math.max(...Object.keys(D).map(k => k.length)); const miss = new Set();
const T = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/, han = c => /[\u4e00-\u9fff]/.test(c);
function tk(s) { const o = []; let i = 0; while (i < s.length) { if (han(s[i])) { let h = null; for (let L = Math.min(M, s.length - i); L; L--) if (D[s.slice(i, i + L)]) { h = s.slice(i, i + L); break; } if (!h) { miss.add(s[i]); h = s[i]; } o.push([h, D[h] || '']); i += h.length; } else { let j = i; while (j < s.length && !han(s[j])) j++; o.push([s.slice(i, j), '']); i = j; } }
  o.forEach((t, n) => { if (t[0] === '不') { const x = o[n + 1], m = x && x[1].match(T); t[1] = m && /[àèìòù]/.test(m[0]) ? 'bú' : 'bù'; } }); o.forEach((t, n) => { if (t[0] === '一' && o[n + 1] && /^＿/.test(o[n + 1][0])) t[1] = ''; }); return LV ? level(o.map(([h, p]) => ({ h, p })), LV).map(x => [x.h, x.p]) : o; }
const d = require('./' + les + '-data.js'), LV = d.level || 0, css = R('common.css'), qrl = fs.existsSync(path.join(__dirname, 'qrcode.js')) ? R('qrcode.js') : '';
for (const id of ['p1', 'p2', 'p3', 'p4', 'p5', 'r1', 'r2']) { if (!d[id]) continue; const s = d[id], race = id[0] === 'r'; const L = { key: d.key, id, book: d.book, title: d.title, name: s.name, limit: d.limit || 30, qs: s.qs.map(q => ['cl', 'gr'].includes(q.t) ? { ...q, qt: tk(q.q), ot: q.o.map(tk) } : q) };
  let h = R(race ? 'race.src.html' : 'prac.src.html').replace('/*CSS*/', () => css).replace('/*TITLE*/', () => `${d.key} ${s.name}`).replace('/*DATA*/', () => JSON.stringify(L).replace(/</g, '\\u003c')); if (race) h = h.replace('<script>', () => '<script>' + qrl + '</script><script>');
  fs.writeFileSync(path.join(__dirname, '..', `${les}-${race ? 'race' + id[1] : id}.html`), h); }
if (LV) console.log('索引沒有的詞:', [...seen].join(' ') || 'none');
console.log('missing pinyin:', [...miss].join(' ') || 'none');
