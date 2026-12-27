// yalnızca derleme sunucusundaki denemede eklenir: kaydı başlatır, ekrana ölçüm yazar
setTimeout(()=>{document.querySelector('[data-tab=gunluk]').click();document.querySelector('[data-a=kbas]').click()},5000);
const dk_=document.createElement('pre');dk_.style.cssText='position:fixed;left:8px;right:8px;bottom:150px;z-index:99999;background:#000;color:#0f0;font:13px monospace;padding:8px;margin:0;white-space:pre-wrap';document.body.append(dk_);
const say=[];const eski=GPS.ekle;GPS.ekle=(K,r,z)=>{say.push([Date.now(),document.hidden?1:0]);return eski(K,r,z)};
setInterval(()=>{let b=0;for(let i=1;i<say.length;i++)b=Math.max(b,say[i][0]-say[i-1][0]);dk_.textContent=`konum ${say.length}, arka planda ${say.filter(x=>x[1]).length}, en uzun ara ${(b/1000).toFixed(1)} sn\nkayıt noktası ${KY.K?.p.length}, yol ${KY.K?.f?Math.round(KY.K.f.d):0} m, hata ${KY.hata||'yok'}`},1000);
window.addEventListener('error',e=>{dk_.textContent+='\nHATA '+e.message});
