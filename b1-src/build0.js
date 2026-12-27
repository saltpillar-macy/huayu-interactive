// 第零課：node b1-src/build0.js d2 → 根目錄 b1l0-d2-quiz／w1／w2／race.html（公開版，不含老師代碼）
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), day = process.argv[2] || 'd2';
const D = {}; (R('dict.txt') + ';有=yǒu;第=dì;幾=jǐ;筆=bǐ;紅色=hóngsè;最後一=zuìhòu yì;一=yī;哪一個=nǎ yí ge;哪個=nǎge;數字=shùzì;字=zì;是=shì;喜歡=xǐhuān;你=nǐ').split(/[;\n]/).forEach(e => { const [h, p] = e.split('='); if (h && p) D[h.trim()] = p.trim(); });
const M = Math.max(...Object.keys(D).map(k => k.length)), miss = new Set();
const tk = s => { const o = []; let i = 0; while (i < s.length) { let h = null; for (let L = Math.min(M, s.length - i); L; L--) if (D[s.slice(i, i + L)]) { h = s.slice(i, i + L); break; } if (!h) { h = s[i]; if (/[\u4e00-\u9fff]/.test(h)) miss.add(h); } o.push([h, D[h] || '']); i += h.length; } return o; };
const HD = c => JSON.parse(R(`img0/strokes/${c}.json`)).strokes;
const zi = (c, k) => `<svg viewBox="-20 -20 1064 1064"><rect x="-12" y="-12" width="1048" height="1048" rx="40" fill="#fff" stroke="#C9C1AE" stroke-width="10"/><g transform="translate(0 900) scale(1 -1)">${HD(c).map((p, i) => `<path d="${p}" fill="${!k ? '#1B2A41' : i === k - 1 ? '#C23B22' : '#C9C4B6'}"/>`).join('')}</g></svg>`;
const T = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const d = require('./b1l0-data.js')[day], css = R('common.css'), qrl = R('qrcode.js');
const w = (id, tpl, L, qr) => { let h = R(tpl).replace('/*CSS*/', () => css).replace('/*TITLE*/', () => `第零課 ${L.name}`).replace('/*DATA*/', () => JSON.stringify({ book: d.book, title: d.title, ...L }).replace(/</g, '\\u003c')); if (qr) h = h.replace('<script>', () => `<script>${qrl}</script><script>`); fs.writeFileSync(path.join(__dirname, '..', `b1l0-${day}-${id}.html`), h); };
w('quiz', 'quiz0.src.html', { ...d.quiz, qs: d.quiz.qs.map(([s, a]) => { const v = Object.keys(T).find(x => [...s].some(c => T[x].includes(c))); return { a, o: [0, 1, 2, 3].map(n => [...s].map(c => T[v].includes(c) ? T[v][n] : c).join('')) }; }) });
for (const id of ['w1', 'w2']) if (d[id]) w(id, 'wall0.src.html', { ...d[id], qs: d[id].qs.map(q => ({ ...q, qt: tk(q.q), op: q.ten ? q.o.map(x => D[x]) : undefined, ...(q.pic ? { svg: R(`img0/${q.pic}.svg`), old: R(`img0/old_${q.pic}.svg`) } : {}) })) }, 1);
w('race', 'race.src.html', { ...d.race, qs: d.race.qs.map(q => { const { img, oi, sort, qt0, ...r } = q; return { ...r, qt: tk(qt0), ot: q.o.map(tk), ...(img ? { sv: zi(...img) } : { sv: zi(oi[0][0], 0) }), ...(oi ? { os: oi.map(x => zi(...x)) } : { od: [...sort].map(x => q.o.indexOf(x)) }) }; }) }, 1);
console.log('missing pinyin:', [...miss].join(' ') || 'none');
