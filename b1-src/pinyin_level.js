// 第 5–8 課：依課省略拼音（製作說明第二節）。簡報 lib2.js 和手機網頁 build.js 共用。
// level(tokens, lesson)：tokens = [{h 漢字, p 拼音, keep 手動指定}]，回傳新的 tokens（可能拆開），不該加拼音的 p 變成 ''。
// 顯示：LO[課]～本課的生詞、還沒教過的詞、補充詞。不顯示：更早學過的詞、人名。
const LO = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 3, 6: 3, 7: 5, 8: 6 };
const W = {
 0: '八 不 二 九 老師 六 你 你們 七 人 三 十 是 四 他 太太 他們 我 我們 五 先生 小姐 學生 一',
 1: '愛 不客氣 茶 吃 大家 國 好 喝 很 叫 可愛 嗎 美國 名字 哪 奶茶 呢 妳 你好 朋友 漂亮 請問 日本 誰 什麼 水 水果 她 台灣 同學 謝謝 喜歡 新 姓 姓名 英國 珍珠奶茶 知道 中國 自我介紹',
 2: '啊 爸爸 的 點鐘 點 飯 分 孩子 號 回 幾 幾點 家 家人 今天 課 快樂 來 累 媽媽 忙 沒 沒問題 明天 明天見 起床 去 日 上課 上午 生日 睡覺 歲 圖書館 晚飯 晚上 問題 午飯 下課 現在 下午 星期 星期天 學校 要 有 月 再見 早飯 早上 中午 週末 做 做飯 昨天',
 3: '啊 白色 白 本 筆 常 穿 大 蛋 蛋糕 點心 東西 都 朵 個 貴 好看 和 紅色 紅 花 件 開心 看 塊 兩 禮物 買 那 那些 便宜 錢 鉛筆 請 書 送 甜 甜點 玩 想 小 顏色 衣服 英文 一起 一些 元 怎麼樣 這 這些 枝 種 中文',
 4: '百 杯 杯子 餐廳 春天 點 店 冬天 多 多 多少 餓 飯館 給 果汁 還是 好 好吃 好喝 紅茶 家 咖啡 渴 了 冷 零 綠茶 綠色 綠 賣 每 麵 男 您 牛奶 牛肉麵 女 瓶 瓶子 千 請 秋天 熱 商店 少 太 天 天氣 碗 萬 位 夏天 也 一點 一共 飲料 有的 找錢 最',
 5: '吧 半 幫 冰淇淋 不錯 床 窗戶 廚房 電視 弟弟 棟 房間 房子 哥哥 跟 狗 後面 家具 間 姐姐 咖啡廳 可是 客廳 裡面 貓 沒空 妹妹 門 哪裡 那裡 鳥 旁邊 前面 錢包 巧克力 沙發 曬太陽 上面 台 太陽 聽 外面 下面 下午茶 音樂 椅子 有 有空 再 在 張 找 這裡 隻 桌子',
 6: '棒球 比賽 部 不要 唱歌 打 得 電腦 電影 電影院 風景 高興 歌 海 海邊 後天 畫 畫畫 會 幾 覺得 腳踏車 可以 快 籃球 輛 慢 跑 跑步 平常 騎 前天 球 山 上網 首 手機 說 說話 踢 跳舞 聽說 網球 興趣 休息 學 學習 應該 有時候 有點兒 有趣 游泳 運動 真 支 只 自行車 足球',
 7: '錶 超級市場 車站 車子 從 到 到 等 地方 地鐵 地圖 飯店 方便 飛 飛機 飛機場 封 附近 公車 韓國 火車 寄 架 機場 計程車 街 捷運 近 開車 藍色 藍 了 路 旅館 馬路 汽車 起飛 上車 市場 手錶 舒服 司機 條 下車 先 線 信 信封 一定 又 郵局 遠 怎麼 站 找 走 走路 坐',
 8: '矮 吧 百貨公司 長 電梯 短 對不起 對了 高 跟 公斤 關 黑 黑色 黃 黃色 斤 今年 舊 開 快 快要 褲子 老 流行 樓 樓上 樓梯 樓下 沒關係 明年 難 男生 年 年輕 女生 怕 牌子 胖 皮包 去年 裙子 容易 時間 瘦 雙 所以 襪子 為什麼 鞋子 因為 有名 雜誌 最近',
};
const COUNT = [24, 40, 55, 53, 59, 55, 58, 58, 54]; // 索引上的詞數，自我檢查用
// 同一個詞的其他寫法
const ALT = { 0: '妳們 她們', 1: '喜 歡', 14: '國家', 4: '一點兒 每天', 5: '姊姊 電視機 後 裡 前 上 外 下 沒有空 哪兒 那兒 這兒 晒太陽', 3: '常常 看書', 6: '有的時候 有一點兒', 7: '超市' };
const NAMES = new Set('中明 友美 宜文 國安 小美 小明 小芳 大衛 友成 漢思 李 王 林 陳 黃老師 李小姐 李先生 李老師 王老師 王先生 林小姐'.split(' '));
const L = {}; for (const [k, s] of [...Object.entries(W), ...Object.entries(ALT)]) s.split(' ').forEach(w => (L[w] = L[w] || new Set()).add(+k));
for (const k in W) if (W[k].split(' ').length !== COUNT[k]) throw new Error(`第 ${k} 課詞數不對：${W[k].split(' ').length}≠${COUNT[k]}`);
const NUM = /^[一二三四五六七八九十兩幾百千萬零\d:]+$/, DET = /^(這|那|哪|每)$/, STOP = /[，。？！；：、]/;
const PLACE = new Set('裡 裡面 外 外面 上 上面 下 下面 前 前面 後 後面 旁邊 這裡 那裡 哪裡 這兒 那兒 哪兒 台灣 學校 圖書館 餐廳 咖啡廳 客廳 廚房 房間 國家 店 商店 飲料店 朋友家 對面 中間'.split(' '));
const VS = new Set('熱 冷 餓 渴 累 忙 貴 便宜 大 小 多 少 漂亮 可愛 甜 新 紅 白 開心 快樂'.split(' '));
// 同字不同課：看句子判斷是哪一課的用法
const back = (t, i, skip) => { let j = i - 1; while (j >= 0 && (skip.test(t[j].h) || !t[j].h.trim())) j--; return t[j] ? t[j].h : ''; };
const none = /^$/, sentenceQ = (t, i) => { for (let j = i; j < t.length; j++) { if (/？/.test(t[j].h)) return true; if (/[。！]/.test(t[j].h)) return false; } return false; };
const AMB = {
  上: (t, i) => t[i + 1] && /^(中文|英文|日文|課|什麼)$/.test(t[i + 1].h) ? 2 : 5, // 上中文課（第 2 課）、桌子上（第 5 課）
  點: (t, i) => /^＿/.test(back(t, i, none)) || NUM.test(back(t, i, none)) || /^(半|多)$/.test(t[i + 1] ? t[i + 1].h : '') ? 2 : 4,
  一點: (t, i) => /^(上午|下午|早上|晚上|中午|現在)$/.test(back(t, i, none)) || /^(半|多|鐘)/.test(t[i + 1] ? t[i + 1].h : '') ? 2 : 4,
  家: (t, i) => { const b = back(t, i, none); return DET.test(b) || NUM.test(b) ? 4 : 2; },
  好: (t, i) => t[i + 1] && VS.has(t[i + 1].h) ? 4 : 1,
  有: (t, i) => PLACE.has(back(t, i, /^(沒|都|也|只)$/)) ? 5 : 2,
  沒有: (t, i) => PLACE.has(back(t, i, /^(都|也)$/)) ? 5 : 2,
  啊: (t, i) => { const b = back(t, i, none); return !b || /[：:「]$/.test(b.trim()) || STOP.test(b) ? 2 : 3; },
  幾: (t, i) => t.slice(i).some(x => /[。！]/.test(x.h)) && !sentenceQ(t, i) ? 6 : 2,
  了: (t, i) => { for (let j = i - 1; j >= 0 && !STOP.test(t[j].h); j--) if (t[j].h === '太') return 4; return 7; },
  跟: (t, i) => { for (let j = i + 1; j < t.length && !STOP.test(t[j].h); j++) if (/^(一起|去|來|說|說話|看|吃|喝|玩|買|學|住|見面)$/.test(t[j].h)) return 8; return 5; }, // 連接詞第 5 課、介詞第 8 課
  吧: (t, i) => sentenceQ(t, i) ? 8 : 5,
};
const seen = new Set(); // 沒有列在索引裡、照規則判斷的詞（製作時看一次）
function split(h) { const o = []; let i = 0; while (i < h.length) { let w = null; for (let n = h.length - i; n; n--) if (n < h.length && L[h.slice(i, i + n)]) { w = h.slice(i, i + n); break; } if (!w) return null; o.push(w); i += w.length; } return o; }
const lessonOf = (t, i, les) => { const s = L[t[i].h]; if (AMB[t[i].h]) return AMB[t[i].h](t, i); if (!s) return null; const a = [...s].filter(x => x <= les); return a.length ? Math.max(...a) : Math.min(...s); };
function level(tokens, les) {
  const lo = LO[les] || 0; if (!lo) return tokens;
  // 「一張」「兩個」這種數字＋量詞：拆開，只有量詞加拼音
  const t = tokens.flatMap(x => { const m = !x.keep && !L[x.h] && x.p && x.h.match(/^([一二三四五六七八九十兩]+)(.)$/); if (!m || NUM.test(m[2]) || !L[m[2]]) return [x]; const py = x.p.split(' '); return [{ ...x, h: m[1], p: py.slice(0, -1).join(' ') }, { ...x, h: m[2], p: py[py.length - 1] }]; });
  return t.map((x, i) => {
    if (!x.p || x.keep) return x; let n;
    if (NAMES.has(x.h)) n = -1;
    else if ((n = lessonOf(t, i, les)) == null) { const s = split(x.h); n = s ? Math.max(...s.map(w => Math.min(...L[w]))) : 99; seen.add(`${x.h}${n < lo ? '（不加）' : '（加）'}`); }
    return n >= lo ? x : { ...x, p: '' };
  });
}
module.exports = { level, seen, LO, L };
