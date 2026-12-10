import segno,re,html
q=segno.make('https://saltpillar-macy.github.io/huayu-interactive/answer.html',error='m')
svg=q.svg_inline(scale=10,border=2,dark='#1E2A36',light='#FFFFFF')
svg=svg.replace('<svg width="410" height="410" class="segno">','<svg aria-label="學生作答頁 QR code" viewBox="0 0 410 410" style="width:400px;height:400px">').replace(' class="qrline"','')
assert 'viewBox' in svg
W='https://saltpillar-macy.github.io/huayu-interactive/wall-b4l5.html'
TAG={'word':('一個詞','#4F8FC9'),'vote':('投票','#E07A3F'),'order':('句子重組','#B06A9E'),'open':('開放句子','#4FA077'),'scale':('同意程度','#D9574B')}
slides={
 'wall-1':(['1'],[('word','你家每天最多的垃圾是什麼？請用一個詞回答。',None)],
   '暖身聊完以後用。上課前已經在平板打開作答牆、選好班級並按「開始」（見第 2 頁）。點「▶ 點這裡打開第 1 題」，學生用手機回答。看文字雲：最大的詞就是全班最多的垃圾，可以順便複習這些生詞。約 3 分鐘。'),
 'wall-1b':(['2'],[('vote','你的國家主要怎麼處理垃圾？',None)],
   '接著第 1 題。點「▶ 點這裡打開第 2 題」。投完票開「看補充」：臺灣最主要是燃燒，第二是埋在地下。請幾位同學說說自己國家的情況。約 3 分鐘。'),
 'wall-2':(['3'],[('order','把詞語排成一個句子。','幾次／塑膠袋／就／破了／用不了')],
   '「沒 V 幾／V 不了幾」的課本練習做完以後用。點「▶ 點這裡打開第 3 題」。大家排完，先看全班排出的各種句子，再開「公布答案」：塑膠袋用不了幾次就破了。約 3 分鐘。'),
 'wall-2b':(['4'],[('open','有沒有哪個環保習慣，你做了幾天以後，很快就決定放棄了？',None)],
   '接著第 3 題。點「▶ 點這裡打開第 4 題」。可以先開「先藏答案」，都送出後再一起翻開，挑 2–3 句講評。需要時開「看範例」。約 4 分鐘。'),
 'wall-3':(['5'],[('open','說說你家的垃圾：用「光……就……」。',None)],
   '「光……就……」的練習做完以後用。作答牆按題號 5。挑一句好句子、一句可以改的句子，全班一起改。需要時開「看範例」。約 4 分鐘。'),
 'wall-4':(['6'],[('vote','哪一句是對的？','A 這就是我們所說的資源回收。\nB 這就是所我們說的資源回收。\nC 這就是我們說所的資源回收。\nD 這就是我們所說資源回收。')],
   '「S 所 V 的 O」講完、語法一快速檢核之前用。作答牆按題號 6。看長條圖，請選錯的同學說說想法，再開「公布答案」（A）。約 3 分鐘。'),
 'wall-5':(['7'],[('open','用「靠……過日子」說說你認識的一個人：他靠什麼生活？',None)],
   '「靠……過日子」的練習做完以後用。作答牆按題號 7。開「顯示名字」，請幾位同學多說一點。約 4 分鐘。'),
 'wall-6':(['8'],[('open','你用回收的東西做過什麼？是認真做的，還是只是「做著玩」的？',None)],
   '「V 著玩」的練習做完以後用。作答牆按題號 8。約 4 分鐘。'),
 'wall-7':(['9'],[('open','給學校一個資源回收的建議，再用「這樣一來」說好處。',None)],
   '「這樣一來」的練習做完以後用，也可以當語法二的總結。作答牆按題號 9。請全班選出最好的建議。約 5 分鐘。'),
 'wall-8':(['10'],[('scale','「亂丟垃圾的人，應該被罰很多錢。」你同意嗎？','非常不同意／不同意／還好／同意／非常同意')],
   '短文「問題與討論」3–4 題之後用（談各國處理垃圾的制度和民眾怎麼配合）。作答牆按題號 10。看完分布，請同意和不同意的各一位說理由：「我（不）同意，因為……」。約 5 分鐘。'),
}
for sid,(nums,qs,note) in slides.items():
    title='第 '+'、'.join(nums)+' 題'
    body=''
    for (t,qq,extra),n in zip(qs,nums):
        lab,col=TAG[t]
        body+=f'<div style="display:flex;flex-direction:column;gap:16px;background:#2A6450;border:3px solid #4E8A70;border-radius:28px;padding:28px 36px"><div style="display:flex;align-items:center;gap:20px"><p style="font-size:32px;line-height:1.3;font-weight:700;background:{col};color:#FFFDF8;padding:4px 22px;border-radius:999px;white-space:nowrap">{lab}</p><p style="font-size:32px;line-height:1.3;font-weight:700;background:#F2C14E;padding:4px 22px;border-radius:999px;white-space:nowrap"><a href="{W}?q={n}" style="color:#1E2A36">▶ 點這裡打開第 {n} 題</a></p></div><p style="font-size:60px;line-height:1.45;color:#F3EFE6">{html.escape(qq)}</p>'
        if extra: body+=f'<p style="font-size:40px;line-height:1.5;color:#F2C14E">{html.escape(extra).replace(chr(10),"<br>")}</p>'
        body+='</div>'
    sec=f'''<section id="{sid}" data-transition="fade" style="background:#1F4D3A;color:#F3EFE6;font-family:'Noto Sans TC', Arial, sans-serif;padding:64px 110px 56px 150px;display:flex;flex-direction:column;gap:28px;">
<div style="position:absolute;left:0;top:0;width:28px;height:1080px;background:#F2C14E"></div>
<h2 style="font-size:72px;font-weight:700;line-height:1.3;color:#F3EFE6"><span style="color:#F2C14E">作答牆｜</span>{title}</h2>
<div style="flex:1;display:flex;gap:64px;align-items:center">
<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:56px">{body}</div>
<div style="width:440px;display:flex;flex-direction:column;align-items:center;gap:16px;background:#FFFDF8;border-radius:28px;padding:20px 20px 24px">{svg}<p style="font-size:36px;line-height:1.3;font-weight:700;color:#1E2A36">手機掃描作答</p></div>
</div>
<aside>{html.escape(note)}</aside>
</section>
'''
    open(f'project/slides/{sid}.html','w',encoding='utf-8').write(sec)
print('ok',len(svg))
