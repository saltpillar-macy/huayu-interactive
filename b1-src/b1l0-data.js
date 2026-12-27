// 第零課手機活動。od＝選項順序（數字照大小排，不打散）；o 的第一個是正確答案
// 比賽的字圖和小測驗、問答牆的圖由 build0.js 產生
const N = '一二三四五六七八九十';
const cnt = (z, a, opts, w) => ({ t: 'zi', q: `「${z}」有幾筆？`, qt0: '有幾筆？', en: 'How many strokes?', img: [z, 0], o: [a, ...[...opts].filter(x => x !== a)], sort: opts, w });
const ord = (z, k, a, opts, w) => ({ t: 'zi', q: `「${z}」紅色是第幾筆？`, qt0: '紅色是第幾筆？', en: 'The red stroke is number …?', img: [z, k], o: [a, ...[...opts].filter(x => x !== a)], sort: opts, w });
const which = (z, qt0, en, ks, w) => ({ t: 'zi', q: `「${z}」${qt0}`, qt0, en, o: ks.map(String), oi: ks.map(k => [z, k]), w });
const CTRY = [['tw','台灣','Táiwān'],['cn','中國','Zhōngguó'],['kr','韓國','Hánguó'],['jp','日本','Rìběn'],['vn','越南','Yuènán'],['id','印尼','Yìnní'],['th','泰國','Tàiguó'],['ph','菲律賓','Fēilǜbīn'],['ca','加拿大','Jiānádà'],['us','美國','Měiguó'],['mx','墨西哥','Mòxīgē'],['br','巴西','Bāxī'],['gb','英國','Yīngguó'],['fr','法國','Fǎguó'],['de','德國','Déguó'],['es','西班牙','Xībānyá']];
// part＝部件（字、紅色筆畫）；has：哪個字有這個部件；odd：哪個字不一樣；ls：聽老師唸
const has = (p, a, o, w) => ({ t: 'zi', q: `哪個字有「${p}」？`, qt0: '哪個字有這個？', en: 'Which character has this part?', img: [p, 0], o: [a, ...o], zi: 1, w });
const odd = (a, o, w) => ({ t: 'zi', q: `哪個字不一樣？（${[a, ...o].join(' ')}）`, qt0: '哪個字不一樣？', en: 'Which one is different? Look at the parts.', o: [a, ...o], zi: 1, w });
const ls = (o, w) => ({ t: 'listen', q: o[0], o, w: w || o[0] });
const py = (q, o, w) => ({ t: 'py', q, o, w: w || `${q} ${o[0]}` });
const hz = (q, o, w) => ({ t: 'hz', q, o, w: w || `${o[0]} ${q}` });
const ST = ['左右', '上下', '包圍', '獨體'];
const st = (c, a, w) => ({ q: '是哪一種？', en: 'What kind of structure?', zi: c, o: ST, st: 1, a, w });
const cmp = (x, y, o, a, w) => ({ q: '是哪個字？', en: 'Put the two parts together.', eq: [x, y], o, a, w });
module.exports = {
 d1: { book: '時代華語1　第零課', title: '第一天',
  w1: { name: '你是哪國人？', key: 'B1L0D1W1', qs: [{ q: '你是哪國人？', en: 'Where are you from?', o: [...CTRY.map(x => x[1]), '別的'], op: [...CTRY.map(x => x[2]), 'other'], fl: [...CTRY.map(x => x[0]), ''], many: 1 }] } },
 d2: { book: '時代華語1　第零課', title: '第二天',
  quiz: { name: '小測驗：聽一聽，是第幾聲？', key: 'B1L0D2Q', qs: [['à', 4], ['yí', 2], ['wǔ', 3], ['ē', 1], ['yǐ', 3], ['wú', 2], ['ā', 1], ['è', 4]] },
  w1: { name: '你喜歡哪個數字？', key: 'B1L0D2W1', qs: [{ q: '你喜歡哪個數字？', en: 'Which number do you like?', o: [...N], ten: 1 }] },
  w2: { name: '圖變字', key: 'B1L0D2W2', qs: [
   { pic: '日', o: ['口', '日', '月', '木'], a: 1, w: '日 rì　sun; day' },
   { pic: '水', o: ['水', '火', '木', '人'], a: 0, w: '水 shuǐ　water' },
   { pic: '木', o: ['火', '山', '木', '口'], a: 2, w: '木 mù　tree; wood' },
   { pic: '火', o: ['人', '水', '山', '火'], a: 3, w: '火 huǒ　fire' },
   { pic: '月', o: ['日', '月', '口', '水'], a: 1, w: '月 yuè　moon; month' },
   { pic: '口', o: ['口', '日', '山', '月'], a: 0, w: '口 kǒu　mouth' }].map(x => ({ q: '是哪個字？', en: 'Which character is it?', ...x })) },
  race: { name: '數筆畫＋筆順', key: 'B1L0D2', id: 'r', limit: 20, qs: [
   cnt('人', '二', '一二三四', '人：兩筆。先撇，再捺。'),
   cnt('五', '四', '二三四五', '五：四筆。中間「橫折」是一筆。'),
   which('五', '哪一個是第一筆？', 'Which one is the FIRST stroke?', [1, 2, 3, 4], '先寫上面的橫。'),
   ord('三', 2, '二', '一二三四', '三：由上到下，中間是第二筆。'),
   cnt('他', '五', '四五六七', '他：左邊兩筆，右邊三筆，一共五筆。'),
   which('六', '哪一個是第一筆？', 'Which one is the FIRST stroke?', [1, 2, 3, 4], '由上到下，先寫上面的點。'),
   cnt('九', '二', '一二三四', '九：兩筆。「橫折彎鉤」是一筆。'),
   ord('我', 7, '七', '四五六七', '我：七筆，右上的點最後寫。'),
   which('五', '哪一個是最後一筆？', 'Which one is the LAST stroke?', [4, 1, 2, 3], '最下面的橫最後寫。'),
   cnt('你', '七', '五六七八', '你：左邊兩筆，右邊五筆，一共七筆。')] } },
 d3: { book: '時代華語1　第零課', title: '第三天',
  quiz: { name: '小測驗：j、q、x', key: 'B1L0D3Q', qs: [[['jī', 'qī', 'xī'], 1], [['jí', 'qí', 'xí'], 2], [['jù', 'qù', 'xù'], 1], [['jǐ', 'qǐ', 'xǐ'], 0], [['jú', 'qú', 'xú'], 0], [['jì', 'qì', 'xì'], 2], [['jǔ', 'qǔ', 'xǔ'], 1], [['jū', 'qū', 'xū'], 2]] },
  w1: { name: '哪個最難？', key: 'B1L0D3W1', qs: [{ q: 'j、q、x，哪個最難？', en: 'Which sound is the hardest?', o: ['j', 'q', 'x', '都不難'], op: ['', '', '', 'All easy!'] }] },
  w2: { name: '你是老師還是學生？', key: 'B1L0D3W2', qs: [{ q: '你是老師還是學生？', en: 'Are you a teacher or a student?', o: ['老師', '學生'], op: ['lǎoshī', 'xuéshēng'] }] },
  race: { name: '找部件＋找不一樣', key: 'B1L0D3', id: 'r', limit: 20, qs: [
   has('亻', '他', ['我', '人', '是'], '他：左邊是「亻」，意思是人。'),
   odd('我', ['你', '他', '們'], '你、他、們都有「亻」，我沒有。'),
   has('口', '吃', ['你', '是', '他'], '吃：左邊是「口」，用嘴巴吃。'),
   has('女', '她', ['他', '們', '不'], '她：左邊是「女」。'),
   odd('校', ['好', '媽', '姐'], '好、媽、姐都有「女」，校是「木」。'),
   has('日', '明', ['林', '你', '好'], '明：左邊是「日」，右邊是「月」。'),
   odd('叫', ['說', '請', '謝'], '說、請、謝都有「言」，叫是「口」。'),
   has('木', '林', ['明', '吃', '她'], '林：兩個「木」。'),
   odd('你', ['吃', '叫', '哪'], '吃、叫、哪左邊都是「口」，你是「亻」。'),
   has('亻', '們', ['姐', '林', '生'], '們：左邊是「亻」。我們、你們、他們都有。')] } },
 d4: { book: '時代華語1　第零課', title: '第四天',
  quiz: { name: '小測驗：聽數字', key: 'B1L0D4Q', qs: [[['14', '40', '44', '41'], 0], [['11', '17', '71', '77'], 1], [['14', '40', '44', '41'], 1], [['66', '69', '96', '99'], 1], [['12', '20', '21', '22'], 3], [['33', '35', '53', '55'], 2], [['11', '18', '81', '88'], 2], [['10', '19', '90', '99'], 1]] },
  w1: { name: 'an 還是 ang？', key: 'B1L0D4W1', qs: [['an', 'ang', 1, 'bāng'], ['an', 'ang', 0, 'fàn'], ['en', 'eng', 0, 'mén'], ['an', 'ang', 1, 'máng'], ['en', 'eng', 1, 'lěng']].map(([x, y, a, w]) => ({ q: '你聽到哪個？', en: 'Which one do you hear?', o: [x, y], a, w, ear: 1 })) },
  w2: { name: '結構分類', key: 'B1L0D4W2', qs: [st('他', 0, '他：左邊＋右邊'), st('是', 1, '是：上面＋下面'), st('國', 2, '國：外面＋裡面'), st('人', 3, '人：一個，不能分開'), st('姐', 0, '姐：左邊＋右邊'), st('李', 1, '李：上面＋下面')] },
  race: { name: '聽一聽：zh／z、ch／c、sh／s', key: 'B1L0D4', id: 'r', limit: 20, qs: [
   ls(['zhī', 'zī', 'chī', 'cī']), ls(['cā', 'chā', 'zā', 'zhā']), ls(['sì', 'shì', 'cì', 'chì']), ls(['shū', 'sū', 'zhū', 'zū']), ls(['zé', 'zhé', 'cè', 'chè']),
   ls(['chǐ', 'cǐ', 'zhǐ', 'zǐ']), ls(['shí', 'sí', 'chí', 'cí']), ls(['zū', 'zhū', 'cū', 'chū']), ls(['zhè', 'zè', 'shè', 'sè']), ls(['cù', 'chù', 'sù', 'shù'])] } },
 d5: { book: '時代華語1　第零課', title: '第五天',
  quiz: { name: '小測驗：聲母、韻母', key: 'B1L0D5Q', qs: [[['bà', 'pà', 'mà', 'fà'], 1], [['dú', 'tú', 'nú', 'lú'], 0], [['gē', 'kē', 'hē', 'dē'], 2], [['jī', 'qī', 'xī', 'shī'], 1], [['zhǐ', 'chǐ', 'shǐ', 'zǐ'], 0], [['cā', 'chā', 'sā', 'zā'], 0], [['lán', 'láng', 'nán', 'náng'], 1], [['bái', 'béi', 'páo', 'póu'], 0], [['nǚ', 'nǔ', 'lǚ', 'lǔ'], 2], [['gǒu', 'gǎo', 'kǒu', 'kǎo'], 0]] },
  w1: { name: '拼字', key: 'B1L0D5W1', qs: [
   cmp('亻', '也', ['他', '她', '你', '們'], 0, '亻＋也＝他 tā'), cmp('女', '子', ['李', '好', '姐', '學'], 1, '女＋子＝好 hǎo'), cmp('日', '月', ['林', '是', '明', '早'], 2, '日＋月＝明 míng'),
   cmp('亻', '門', ['你', '國', '他', '們'], 3, '亻＋門＝們 men'), cmp('木', '子', ['李', '林', '校', '好'], 0, '木＋子＝李 Lǐ'), cmp('亻', '尔', ['他', '你', '們', '是'], 1, '亻＋尔＝你 nǐ')] },
  w2: { name: '你最喜歡哪個活動？', key: 'B1L0D5W2', qs: [{ q: '你最喜歡哪個活動？', en: 'Which activity do you like best?', o: ['賓果', '悄悄話', '手心寫字', '圖變字', '全班比賽', '認識新同學'], op: ['Bingo', 'Whisper', 'Write on hand', 'Picture → 字', 'Class race', 'New classmates'], word: 1 }] },
  race: { name: '大比賽', key: 'B1L0D5', id: 'r', limit: 20, qs: [
   py('你們', ['nǐmen', 'nímen', 'nǐmén', 'lǐmen']),
   hz('sìshí', ['四十', '十四', '四', '十']),
   ls(['kǒu', 'gǒu', 'kǎo', 'hǒu'], '口 kǒu＝mouth'),
   cnt('小', '三', '二三四五', '小：三筆。先寫中間。'),
   py('先生', ['xiānshēng', 'qiānshēng', 'xiānsēng', 'xiāngshēng']),
   odd('國', ['他', '們', '姐'], '他、們、姐是左右結構，國是包圍結構。'),
   ls(['chá', 'zhá', 'cá', 'shá'], '茶 chá＝tea'),
   hz('wǒmen', ['我們', '你們', '他們', '他']),
   { t: 'cl', q: '我不是老師，我是＿＿＿。', o: ['學生', '是', '你們', '不'], w: '我不是老師，我是學生。' },
   hz('tàitai', ['太太', '小姐', '先生', '老師'])] } } };
module.exports.CTRY = CTRY;
const RV = require('./b1l0-review.js');
module.exports.rv = { book: '時代華語1', title: '每日拼音複習', name: '拼音複習比賽', key: 'B1L0', id: 'v', limit: 15, qs: [], sets: RV.map(d => d.q.map(RV.parse)) };
