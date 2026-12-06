/* 作答牆共用：讀寫 Google 表單／試算表（沒有設定時改用本機示範模式） */
var WALL_CFG={
 form:'',            // https://docs.google.com/forms/d/e/…/formResponse
 e:{s:'',q:'',n:'',a:''}, // 場次、題號、名字、答案 的 entry 代碼
 sheet:'',           // 回覆試算表 ID
 gid:'0'
};
var TEACHER='#老師';
/* 老師設定代碼：把表單和試算表的代碼包成一串字，放在網址 ?k= 或這台裝置的瀏覽器裡（公開版程式裡不放任何人的表單） */
var WALL_CODE='';
function wallEncode(cfg){var f=(cfg.form.match(/forms\/d\/e\/([\w-]+)/)||[])[1];var e=['s','q','n','a'].map(function(x){return (cfg.e[x]||'').replace('entry.','')});
 return [f].concat(e).concat([cfg.sheet,cfg.gid||0]).join('.')}
function wallDecode(k){var p=String(k).split('.');if(p.length!==7||!/^\d+$/.test(p[1]+p[2]+p[3]+p[4]+p[6]))return null;
 return {form:'https://docs.google.com/forms/d/e/'+p[0]+'/formResponse',e:{s:'entry.'+p[1],q:'entry.'+p[2],n:'entry.'+p[3],a:'entry.'+p[4]},sheet:p[5],gid:p[6]}}
(function(){
 if(WALL_CFG.form){WALL_CODE=wallEncode(WALL_CFG);return}
 var k='';try{var m=location.search.match(/[?&]k=([\w.-]+)/);if(m)k=m[1]}catch(e){}
 if(k&&wallDecode(k)){try{localStorage.setItem('wallK',k)}catch(e){}}else{try{k=localStorage.getItem('wallK')||''}catch(e){k=''}}
 var c=k&&wallDecode(k);if(c){WALL_CFG.form=c.form;WALL_CFG.e=c.e;WALL_CFG.sheet=c.sheet;WALL_CFG.gid=c.gid;WALL_CODE=k}
})();
var WallAPI=(function(){
 function live(){return !!(WALL_CFG.form&&WALL_CFG.sheet)}
 // 純數字、日期樣子的文字前面加一個看不見的字，避免試算表把它變成數字後讀不到
 function safe(v){v=String(v==null?'':v);return /^[\s\d.,\/\-:+%$]+$/.test(v)&&v.trim()?'​'+v:v}
 function clean(v){return String(v==null?'':v).replace(/​/g,'')}
 function parseT(v){if(typeof v==='string'){var m=v.match(/Date\(([^)]*)\)/);if(m){var p=m[1].split(',').map(Number);return new Date(p[0],p[1],p[2],p[3]||0,p[4]||0,p[5]||0).getTime()}}return 0}
 function gviz(q){
  var u='https://docs.google.com/spreadsheets/d/'+WALL_CFG.sheet+'/gviz/tq?tqx=out:json&headers=1&gid='+WALL_CFG.gid+'&tq='+encodeURIComponent(q)+'&_='+Date.now();
  return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}).then(function(t){
   var j=JSON.parse(t.slice(t.indexOf('(')+1,t.lastIndexOf(')')));
   if(j.status==='error')throw new Error((j.errors&&j.errors[0]&&j.errors[0].detailed_message)||'讀取失敗');
   return (j.table.rows||[]).map(function(r){return (r.c||[]).map(function(c){return c?(c.v!=null?c.v:c.f):null})});
  });
 }
 // 示範模式：用瀏覽器儲存當資料庫（同一台電腦的兩個分頁可以互相看到）
 var MK='wallMockRows';
 function mock(){try{return JSON.parse(localStorage.getItem(MK)||'[]')}catch(e){return []}}
 function row(r){return {t:r[0],s:clean(r[1]),q:clean(r[2]),n:clean(r[3]),a:clean(r[4])}}
 return {
  live:live,
  post:function(o){
   if(!live()){var a=mock();a.push([Date.now(),o.s,o.q,o.n,o.a]);try{localStorage.setItem(MK,JSON.stringify(a))}catch(e){}return Promise.resolve()}
   var b=new URLSearchParams();b.append(WALL_CFG.e.s,safe(o.s));b.append(WALL_CFG.e.q,safe(o.q));b.append(WALL_CFG.e.n,safe(o.n));b.append(WALL_CFG.e.a,safe(o.a));
   return fetch(WALL_CFG.form,{method:'POST',mode:'no-cors',body:b});
  },
  session:function(s){
   if(!live())return Promise.resolve(mock().filter(function(r){return r[1]===s}).map(row));
   return gviz("select A,B,C,D,E where B='"+s.replace(/'/g,'')+"'").then(function(rs){return rs.map(function(r){return row([parseT(r[0]),r[1],r[2],r[3],r[4]])})});
  },
  latestCtrl:function(){
   if(!live()){var a=mock().filter(function(r){return r[3]===TEACHER});return Promise.resolve(a.length?row(a[a.length-1]):null)}
   return gviz("select A,B,C,D,E where D='"+TEACHER+"' order by A desc limit 1").then(function(rs){return rs.length?row([parseT(rs[0][0]),rs[0][1],rs[0][2],rs[0][3],rs[0][4]]):null});
  },
  sessions:function(){
   if(!live()){var m={};mock().forEach(function(r){if(r[3]!==TEACHER)m[r[1]]=(m[r[1]]||0)+1});return Promise.resolve(Object.keys(m).map(function(k){return {s:k,n:m[k]}}).reverse())}
   return gviz("select B, count(A) where D<>'"+TEACHER+"' group by B").then(function(rs){return rs.map(function(r){return {s:clean(r[0]),n:r[1]}}).reverse()});
  },
  sheetUrl:function(){return live()?'https://docs.google.com/spreadsheets/d/'+WALL_CFG.sheet+'/edit':''}
 };
})();
