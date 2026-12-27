// 第零課 20 天拼音複習：簡報和比賽共用。q：「L 正確 錯 錯 錯」＝聽老師唸；「詞=正確 錯 錯 錯」＝看漢字選拼音（用 _ 代表空格）
const D = (f, cmp, type, B, words, q) => ({ f, cmp: cmp.split('|').map(r => r.split(' ')), type, B, words, q: q.trim().split('\n').map(l => l.trim()) });
const V = s => s.split(' ');
module.exports = [
 D('j　q　x', 'jī jiā jiǎo jìn|qī qiā qiǎo qìn|xī xiā xiǎo xìn', 'guess', V('jī qī xī jiào qiào xiào jiǔ qiǔ xiǔ jù qù xù'), V('新 姓 請問 小姐 喜歡 謝謝'), `L qī jī xī chī
  新=xīn jīn qīn shīn
  叫=jiào qiào xiào zhào
  L xù jù qù shù
  七=qī jī xī chī`),
 D('zh　ch　sh　r', 'zhī zhè zhū zhàng|chī chè chū chàng|shī shè shū shàng|rì rè rù ràng', 'tone', V('珍珠 中國 知道 喜歡 學生 漂亮 老師 日本'), V('茶 吃 是 誰 什麼 老師'), `茶=chá zhá shá rá
  L shī zhī chī rī
  是=shì chì zhì rì
  珍珠=zhēnzhū chēnzhū zhēnchū shēnshū
  L rè zhè chè shè`),
 D('j　q　x', 'jiē jú jǐng jiàn|qiē qú qǐng qiàn|xiē xú xǐng xiàn', 'write', V('xī qù jiǎ xìng jiù qián'), V('學生 七 九 叫 大家 姓名'), `九=jiǔ qiǔ xiǔ zhǔ
  L jiē qiē xiē zhē
  介紹=jièshào qièshào jièxiào xièshào
  L qún jún xún chún
  去=qù jù xù chù`),
 D('zh　ch　sh　r', 'zhōu zhá zhǎo zhèn|chōu chá chǎo chèn|shōu shá shǎo shèn|rōu – rǎo rèn', 'join', [['zh', 'ōng'], ['ch', 'ī'], ['sh', 'uǐ'], ['r', 'én'], ['zh', 'ū'], ['ch', 'á'], ['sh', 'éi'], ['r', 'ì']], V('人 日本 中國 珍珠 水 知道'), `中國=Zhōngguó Chōngguó Zōngguó Zhōngkuó
  L chǐ zhǐ shǐ rǐ
  人=rén zhén shén chén
  十=shí zhí chí rí
  L zhàng chàng shàng ràng`),
 D('j q x　/　zh ch sh', 'jī qī xī|zhī chī shī|jù qù xù|zhù chù shù', 'bingo', V('jī qī xī zhī chī shī rì jiā shàng qù shū xiào'), V('先生 自我介紹 請問 學生 水果 十'), `L qū jū xū chū
  水=shuǐ chuǐ zhuǐ xuǐ
  幾=jǐ qǐ xǐ zhǐ
  L shā chā zhā xiā
  家=jiā qiā xiā zhā
  L zhōu chōu shōu rōu
  明天見=míngtiān_jiàn míngtiān_qiàn míngtiān_xiàn míngtiān_zhàn
  上課=shàngkè chàngkè zhàngkè xiàngkè
  L xiǎo jiǎo qiǎo shǎo
  日=rì lì shì zhì`),
 D('z　c　s', 'zī zǎo zuì zàn|cī cǎo cuì càn|sī sǎo suì sàn', 'guess', V('zì cì sì zǎo cǎo sǎo zuò cuò suǒ zài cài sài'), V('早上 昨天 再見 四 三 做'), `四=sì shì cì zì
  L zǎo cǎo sǎo zhǎo
  做=zuò cuò suò zhuò
  L cā sā zā chā
  三=sān shān zān cān`),
 D('z zh　c ch　s sh', 'zī cī sī|zhī chī shī|zǎo cǎo sǎo|zhǎo chǎo shǎo', 'tone', V('今天 明天 昨天 早上 上午 現在 生日 學校'), V('上課 中午 週末 生日 睡覺 歲'), `歲=suì shuì cuì zuì
  L zhǎng zǎng chǎng cǎng
  做飯=zuòfàn zhuòfàn cuòfàn suòfàn
  L shù sù cù chù
  早上=zǎoshàng cǎoshàng zhǎoshàng zǎosàng`),
 D('z zh　c ch　s sh', 'zài zhài|cài chài|sài shài', 'write', V('zuò zhōng cài chī sān shàng'), V('早飯 做飯 現在 上午 點鐘 四十'), `L cí chí zí sí
  上午=shàngwǔ sàngwǔ zhàngwǔ xiàngwǔ
  點鐘=diǎnzhōng diǎnzōng diǎnchōng diǎncōng
  L zǔ cǔ sǔ zhǔ
  十點=shídiǎn sídiǎn chídiǎn zhídiǎn`),
 D('z zh　c ch　s sh', 'zū cū sū|zhū chū shū|zàn càn sàn|zhàn chàn shàn', 'join', [['z', 'ǎo'], ['zh', 'ōu'], ['c', 'ài'], ['ch', 'uáng'], ['s', 'uì'], ['sh', 'uì'], ['z', 'uó'], ['s', 'ān']], V('晚上 早上 三歲 十四 昨天 起床'), `L suān shuān zuān zhuān
  自我=zìwǒ zhìwǒ cìwǒ sìwǒ
  L chén cén shén zhén
  四點=sìdiǎn shìdiǎn zìdiǎn cìdiǎn
  三月=sānyuè shānyuè zānyuè cānyuè`),
 D('z c s　/　zh ch sh', 'zì cì sì|zhì chì shì|zǎn cǎn sǎn|zhǎn chǎn shǎn', 'bingo', V('zì zhǐ cì chī sì shí zǎo zhǎo cài chá sān shān'), V('四十四 再見 週末 歲 睡覺 上午'), `L cè chè sè shè
  四月=sìyuè shìyuè cìyuè zìyuè
  L shēng sēng chēng zhēng
  三歲=sānsuì shānsuì sānshuì shānshuì
  L cāi chāi zāi zhāi
  四十四=sìshísì shìshísì sìsísì shìsísì
  上=shàng sàng zhàng càng
  L sǎo shǎo zǎo zhǎo
  這=zhè zè chè sè
  L sǎn shǎn cǎn zǎn`),
 D('an ang　en eng', 'bān bāng|pán páng|fēn fēng|mén méng', 'guess', V('bān bāng fàn fàng mén méng shēn shēng kàn kàng fēn fēng'), V('看 玩 紅 本 蛋糕 中文'), `看=kàn kàng kèn kèng
  L bān bāng bēn bēng
  紅=hóng hún hén háng
  L shēn shēng shān shāng
  本=běn běng bǎn bǎng`),
 D('in ing　ian iang', 'xīn xīng|qín qíng|lián liáng|jiǎn jiǎng', 'tone', V('蛋糕 英文 鉛筆 便宜 禮物 顏色 點心 開心'), V('錢 件 想 請 點心 便宜'), `錢=qián qiáng qín qíng
  L xīn xīng xiān xiāng
  想=xiǎng xiǎn xǐng xǐn
  L lán láng lín líng
  件=jiàn jiàng jìn jìng`),
 D('an ang　en eng', 'chán cháng|chén chéng|dàn dàng|fēn fēng', 'write', V('fàn máng fēng hěn cháng běn'), V('常 朋友 英文 紅色 東西 蛋'), `常=cháng chán chéng chén
  L fēng fēn fāng fān
  蛋=dàn dàng dèn dèng
  L míng mín mián méng
  紅色=hóngsè húnsè hángsè hénsè`),
 D('un ong　uan uang', 'dūn dōng|chún chóng|guān guāng|huán huáng', 'join', [['zh', 'ǒng'], ['ch', 'uān'], ['s', 'òng'], ['q', 'ián'], ['h', 'óng'], ['x', 'iǎng'], ['q', 'ǐng'], ['x', 'īn']], V('穿 種 送 鉛筆 元 請'), `種=zhǒng zhǔn zhǎng zhěn
  L yīn yīng yān yāng
  穿=chuān chuāng chūn chōng
  L qín qíng qián qiáng
  送=sòng sùn sàng sèng`),
 D('n　/　ng', 'nán náng|lěn lěng|pín píng|tān tāng', 'bingo', V('nán máng fàn fàng mén lěng xīn xīng qián xiǎng hóng chuān'), V('男 冷 瓶 天氣 餐廳 您'), `L tāng tān dāng dān
  男=nán náng nín níng
  冷=lěng lěn lǎng lǎn
  L guān guāng gūn gōng
  瓶=píng pín pián péng
  L shàn shàng shèn shèng
  天=tiān tiāng tīn tīng
  L chuáng chuán chún chóng
  您=nín níng nián niáng
  L zhēn zhēng zhān zhāng`),
 D('ü　/　u　/　i', 'nǚ nǔ nǐ|lǜ lù lì|yú wú yí', 'guess', V('nǚ nǔ nǐ lǜ lù lì yú wú yí jù zhù jì'), V('綠 女 去 元 月 學校'), `女=nǚ nǔ lǚ lǔ
  L lù lǜ nù nǜ
  元=yuán yán yún wán
  L jú zhú qú chú
  月=yuè yè yuàn wò`),
 D('e　/　uo', 'gē guō|kè kuò|hé huó|rè ruò', 'tone', V('咖啡 天氣 牛奶 紅茶 餐廳 果汁 飲料 夏天'), V('餓 渴 喝 熱 多 果汁'), `餓=è wò èr ài
  L kè kuò kù kào
  熱=rè ruò rì ròu
  L guō gē gū gōu
  多=duō dū dōu dāo`),
 D('ua　uo　uai　ui', 'guā guō guāi guī|huá huó huái huí|kuà kuò kuài kuì', 'write2', V('huā kuài guì wǒ huí shuō'), V('貴 塊 花 位 玩 喜歡'), `貴=guì kuì guài gài
  L huā huō hū hā
  塊=kuài kuì kài guài
  L wān wēn wāng yān
  位=wèi wài huì wò`),
 D('uan　un　ong', 'duān dūn dōng|chuān chūn chōng|wǎn wěn wǎng', 'join', [['ch', 'ūn'], ['d', 'ōng'], ['h', 'uā'], ['g', 'uì'], ['d', 'uǒ'], ['k', 'uài'], ['j', 'uǎn'], ['x', 'ué']], V('萬 碗 朵 最 春天 冬天'), `萬=wàn wèn wàng yàn
  L xuě xiě xuǎn xǔ
  朵=duǒ dǒu dǔ tuǒ
  L lún lóng luán lán
  最=zuì zuò zài zhuì`),
 D('ü　e　uo　u–', 'yuè yè wò|xué xié huó|yuán yán wán|yún yín wén', 'bingo', V('lǜ nǚ qù yuè xué è hē duō guó huā guì chūn'), V('綠色 牛肉麵 快樂 多少 秋天 好喝'), `L yú wú yí yóu
  綠=lǜ lù nǜ lì
  和=hé huó hú háo
  L shuō shōu shū shē
  學=xué xié xú shué
  L chūn chuān chōng chuāng
  回=huí huái huó hú
  L juǎn jiǎn zhuǎn jǔ
  國=guó gé gú kuó
  L tuì tuō tài duì`)];
module.exports.parse = l => { if (l[0] === 'L' && l[1] === ' ') { const o = l.slice(2).split(' '); return { t: 'listen', q: o[0], o, w: o[0] }; } const [h, r] = l.split('='), o = r.split(' ').map(x => x.replace(/_/g, ' ')); return { t: 'py', q: h, o, w: `${h} ${o[0]}` }; };
