# Siteden uygulamanın www klasörünü üretir: kod uygulamanın içinde gelir, dışarıdan kod indirilmez
import shutil,os,re
K='/home/claude/gh/site' if os.path.isdir('/home/claude/gh/site') else 'site';W='www'
shutil.rmtree(W,ignore_errors=True);shutil.copytree(K,W,ignore=shutil.ignore_patterns('sw.js','surum.txt','.nojekyll','manifest.webmanifest','gizlilik.html','destek.html'))
p=W+'/index.html';s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
r('<script src="yerel.js"></script>','<script src="kopru.js"></script>\n<script src="yerel.js"></script>')
r('<link rel="manifest" href="manifest.webmanifest">','')
# siteye özgü "ana ekrana ekle" anlatımı ve kendini güncelleme uygulamada yok
i=s.index("${window.NAT?'':`<h3>Telefonuna ekle</h3>");j=s.index("`}",i)+2;s=s[:i]+s[j:]
i=s.index("const SURUM=");j=s.index("setTimeout(surum,2500);",i)+len("setTimeout(surum,2500);");s=s[:i]+s[j:]
r('id="gsun">Siteyi GitHub barındırır, her sitede olduğu gibi IP adresini görebilir.','id="gsun">')
r('tarayıcı verisini silersen gider','uygulamayı silersen gider')
# çentik ve durum çubuğu payı
r('</head>','<style>:root{--ust:env(safe-area-inset-top,0px)}header{padding-top:var(--ust)}#harita:not(.ro) .sb{top:calc(55px + var(--ust))!important}dialog{max-height:calc(100dvh - var(--ust) - 44px)!important}dialog>div,dialog>form{padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))!important}body{-webkit-touch-callout:none}#cep{display:none!important}</style></head>')
open(p,'w',encoding='utf-8').write(s)
y=W+'/yerel.js';t=open(y,encoding='utf-8').read();a="fetch('durum.json'";assert t.count(a)==1;t=t.replace(a,"fetch('https://plaxyos.github.io/audaski/durum.json'");a=" if ('serviceWorker'";i=t.index(a);j=t.index('\n',i);t=t[:i]+t[j:];open(y,'w',encoding='utf-8').write(t)
for k in('Android','googleapis','serviceWorker','surum.txt'):
    for f in(s,t):assert k not in f,k
print('www hazır')
