// 第零課：node b1-src/build0.js [d1…d5 rv]（不寫＝全部）→ 根目錄 b1l0-dN-quiz／w1／w2／race.html、b1l0-review.html（公開版，不含老師代碼）
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const D = {}; (R('dict.txt') + ';有=yǒu;這個=zhège;不一樣=bù yíyàng;哪一種=nǎ yì zhǒng;哪國人=nǎ guó rén;最難=zuì nán;還是=háishì;聽到=tīngdào;活動=huódòng;最=zuì;是老師=shì lǎoshī;學生=xuéshēng;第=dì;幾=jǐ;筆=bǐ;紅色=hóngsè;最後一=zuìhòu yì;一=yī;哪一個=nǎ yí ge;哪個=nǎge;數字=shùzì;字=zì;是=shì;喜歡=xǐhuān;你=nǐ').split(/[;\n]/).forEach(e => { const [h, p] = e.split('='); if (h && p) D[h.trim()] = p.trim(); });
const M = Math.max(...Object.keys(D).map(k => k.length)), miss = new Set();
const tk = s => { const o = []; let i = 0; while (i < s.length) { let h = null; for (let L = Math.min(M, s.length - i); L; L--) if (D[s.slice(i, i + L)]) { h = s.slice(i, i + L); break; } if (!h) { h = s[i]; if (/[\u4e00-\u9fff]/.test(h)) miss.add(h); } o.push([h, D[h] || '']); i += h.length; } return o; };
const HD = c => JSON.parse(R(`img0/strokes/${c}.json`)).strokes;
const zi = (c, k) => `<svg viewBox="-20 -20 1064 1064"><rect x="-12" y="-12" width="1048" height="1048" rx="40" fill="#fff" stroke="#C9C1AE" stroke-width="10"/><g transform="translate(0 900) scale(1 -1)">${HD(c).map((p, i) => `<path d="${p}" fill="${!k ? '#1B2A41' : i === k - 1 ? '#C23B22' : '#C9C4B6'}"/>`).join('')}</g></svg>`;
const T = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const ALL = require('./b1l0-data.js'), css = R('common.css'), qrl = R('qrcode.js');
const flag = c => c ? 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, `img0/flags/${c}.png`)).toString('base64') : '';
const box = b => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="8" fill="#fff" stroke="#1B2A41" stroke-width="5"/>${b}</svg>`, ln = 'stroke="#C23B22" stroke-width="5" stroke-dasharray="9 6"';
const STI = [box(`<path d="M42 6V94" ${ln}/>`), box(`<path d="M6 46H94" ${ln}/>`), box(`<rect x="28" y="28" width="44" height="44" fill="none" ${ln}/>`), box('')];
const inner = c => zi(c, 0).replace(/^<svg[^>]*>/, '').replace('</svg>', '');
const eq = (a, b) => `<svg viewBox="-30 -30 2560 1100">${inner(a)}<text x="1240" y="680" font-size="420" text-anchor="middle" fill="#C23B22">＋</text><g transform="translate(1440 0)">${inner(b)}</g></svg>`;
const raceQ = q => { const { img, oi, sort, qt0, ...r } = q; if (q.t === 'cl') return { ...r, qt: tk(q.q), ot: q.o.map(tk) }; if (q.t !== 'zi') return r; return { ...r, qt: tk(qt0), ot: q.o.map(tk), ...(img ? { sv: zi(...img) } : oi ? { sv: zi(oi[0][0], 0) } : {}), ...(oi ? { os: oi.map(x => zi(...x)) } : sort ? { od: [...sort].map(x => q.o.indexOf(x)) } : {}) }; };
function build(day) {
 const d = ALL[day];
 const w = (id, tpl, L, qr) => { let h = R(tpl).replace('/*CSS*/', () => css).replace('/*TITLE*/', () => `第零課 ${L.name}`).replace('/*DATA*/', () => JSON.stringify({ book: d.book, title: d.title, ...L }).replace(/</g, '\\u003c')); if (qr) h = h.replace('<script>', () => `<script>${qrl}</script><script>`); fs.writeFileSync(path.join(__dirname, '..', `b1l0-${id}.html`), h); };
 if (d.sets) { w('review', 'race.src.html', { ...d, sets: d.sets.map(s => s.map(raceQ)) }, 1); return; }
 if (d.quiz) { const tone = typeof d.quiz.qs[0][0] === 'string'; w(day + '-quiz', 'quiz0.src.html', { ...d.quiz, tone, qs: d.quiz.qs.map(([s, a]) => { if (!tone) return { o: s, a: a + 1 }; const v = Object.keys(T).find(x => [...s].some(c => T[x].includes(c))); return { a, o: [0, 1, 2, 3].map(n => [...s].map(c => T[v].includes(c) ? T[v][n] : c).join('')) }; }) }); }
 for (const id of ['w1', 'w2']) if (d[id]) w(`${day}-${id}`, 'wall0.src.html', { ...d[id], qs: d[id].qs.map(q => { const { fl, st, zi: z, eq: e, ...r } = q; return { ...r, qt: tk(q.q), op: q.op || (q.ten ? q.o.map(x => D[x]) : undefined), ...(fl ? { fi: fl.map(flag) } : {}), ...(st ? { ic: STI } : {}), ...(z ? { svg: zi(z, 0) } : {}), ...(e ? { svg: eq(...e) } : {}), ...(q.pic ? { svg: R(`img0/${q.pic}.svg`), old: R(`img0/old_${q.pic}.svg`) } : {}) }; }) }, 1);
 if (d.race) w(day + '-race', 'race.src.html', { ...d.race, qs: d.race.qs.map(raceQ) }, 1);
}
(process.argv[2] ? process.argv.slice(2) : ['d1', 'd2', 'd3', 'd4', 'd5', 'rv']).forEach(x => ALL[x] && build(x));
console.log('missing pinyin:', [...miss].join(' ') || 'none');
