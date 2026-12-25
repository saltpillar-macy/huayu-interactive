"""每日十題產生器：python3 daily-src/build.py b4l5 [--sites 輸出路徑] [--demo]
GitHub 版（預設）不連任何表單，只有「複製成績」；網址帶 ?k=設定代碼 時，成績直接進那張表單（不用 Google Sites）；--sites 產生老師自己的 Google Sites 版（連到 cfg.json 的表單）。
需要 daily-src/<課>-data.js（題庫）和 <課>-cfg.json 或 cfg.json（老師的表單）。"""
import sys,os,json,re
here=os.path.dirname(os.path.abspath(__file__));P=lambda f:os.path.join(here,f)
key=sys.argv[1].lower();demo='--demo' in sys.argv
data=open(P(key+'-data.js'),encoding='utf-8').read()
book=re.search(r"book:'([^']+)'",data).group(1);title=re.search(r"title:'([^']+)'",data).group(1)
cfgf=P(key+'-cfg.json') if os.path.exists(P(key+'-cfg.json')) else P('cfg.json')
sites=sys.argv[sys.argv.index('--sites')+1] if '--sites' in sys.argv else ''
cfg=json.load(open(cfgf)) if sites else {'form':'','e':{}}
s=open(P('daily.src.html'),encoding='utf-8').read().replace('/*DATA*/',data).replace('{{BOOK}}',book).replace("/*CFG*/{form:'',e:{}}",json.dumps(cfg,ensure_ascii=False))
name='daily-'+key;base='https://saltpillar-macy.github.io/huayu-interactive/'
if not demo:
    og=f'<meta property="og:title" content="每日十題・{book}〈{title}〉">\n<meta property="og:description" content="每天 10 題、10 分鐘，交出馬上看到分數和解說。">\n<meta property="og:image" content="{base}daily-og.png">\n<meta property="og:url" content="{base}{name}.html">\n<meta property="og:type" content="website">'
    s=s.replace('<!--OG-->',og)
if sites: dest=sites
else:
    out=P('out') if demo else os.path.dirname(here); os.makedirs(out,exist_ok=True); dest=os.path.join(out,name+'.html')
open(dest,'w',encoding='utf-8').write(s);print('ok',dest)
