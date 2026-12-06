"""即時作答牆產生器
（GitHub 版是公開版，不放任何人的表單；老師自己的 Google Sites 版：加 --sites 輸出路徑，設定讀 /home/claude/build/cfg.json，不放進 GitHub。）
用法：python3 build.py B4L5            → 產生 ../wall-b4l5.html 和 ../answer.html（正式版，連到老師的 Google 表單）
      python3 build.py B4L5 --demo     → 產生 out/ 示範版（不連表單，答案存在瀏覽器，給 Playwright 測試用）
題組寫在 wall.src.html 的 SETS 裡，key 就是課別（例如 B4L5）。"""
import sys,json,re,os
here=os.path.dirname(os.path.abspath(__file__))
P=lambda f:os.path.join(here,f)
lesson=sys.argv[1]; demo='--demo' in sys.argv
sites=sys.argv[sys.argv.index('--sites')+1] if '--sites' in sys.argv else ''
out=P('out') if demo else os.path.dirname(here)
os.makedirs(out,exist_ok=True)
core=open(P('wall-core.js'),encoding='utf-8').read()
if sites:
    cfg=json.load(open(os.path.join(os.path.dirname(here),'..','build','cfg.json')))
    core=core.replace("form:'',","form:'%s',"%cfg['form']).replace("e:{s:'',q:'',n:'',a:''}","e:{s:'%s',q:'%s',n:'%s',a:'%s'}"%tuple(cfg['e'][k] for k in 'sqna')).replace("sheet:'',","sheet:'%s',"%cfg['sheet']).replace("gid:'0'","gid:'%s'"%cfg['gid'])
src=open(P('wall.src.html'),encoding='utf-8').read()
m=re.search(lesson+r":\{book:'([^']+)',title:'([^']+)'",src)
if not m: sys.exit('wall.src.html 的 SETS 裡沒有 '+lesson)
book,title=m.groups()
wall=re.sub(r"var LESSON='[^']*';","var LESSON='%s';"%lesson,src).replace('{{BOOK}}',book).replace('/*CORE*/',core)
name='wall-'+lesson.lower()
pages={name:wall,'answer':open(P('answer.src.html'),encoding='utf-8').read().replace('/*CORE*/',core)}
base='https://saltpillar-macy.github.io/huayu-interactive/'
meta={name:('即時作答牆・'+book+'〈'+title+'〉','投影用：學生用手機回答，句子、文字雲、投票即時出現在大螢幕。'),
      'answer':('即時作答牆・學生作答','掃描老師投影的 QR code，用手機回答，答案會出現在大螢幕上。')}
for n,s in pages.items():
    if not demo:
        s=re.sub(r'<meta property="og:[^>]*>\n?','',s)
        t,d=meta[n]
        og=f'<meta property="og:title" content="{t}">\n<meta property="og:description" content="{d}">\n<meta property="og:image" content="{base}wall-og.png">\n<meta property="og:url" content="{base}{n}.html">\n<meta property="og:type" content="website">'
        s=s.replace('<!--OG-->',og) if '<!--OG-->' in s else s.replace('<style>',og+'\n<style>',1)
    if sites:
        if n==name: open(sites,'w',encoding='utf-8').write(s); print('ok',sites)
        continue
    open(os.path.join(out,n+'.html'),'w',encoding='utf-8').write(s)
if not sites: print('ok',out,list(pages))
