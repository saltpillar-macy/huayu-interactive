// 第零課手機活動。od＝選項順序（數字照大小排，不打散）；o 的第一個是正確答案
// 比賽的字圖和小測驗、問答牆的圖由 build0.js 產生
const N = '一二三四五六七八九十';
const cnt = (z, a, opts, w) => ({ t: 'zi', q: `「${z}」有幾筆？`, qt0: '有幾筆？', en: 'How many strokes?', img: [z, 0], o: [a, ...[...opts].filter(x => x !== a)], sort: opts, w });
const ord = (z, k, a, opts, w) => ({ t: 'zi', q: `「${z}」紅色是第幾筆？`, qt0: '紅色是第幾筆？', en: 'The red stroke is number …?', img: [z, k], o: [a, ...[...opts].filter(x => x !== a)], sort: opts, w });
const which = (z, qt0, en, ks, w) => ({ t: 'zi', q: `「${z}」${qt0}`, qt0, en, o: ks.map(String), oi: ks.map(k => [z, k]), w });
module.exports = {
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
   cnt('你', '七', '五六七八', '你：左邊兩筆，右邊五筆，一共七筆。')] } } };
