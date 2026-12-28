// Site kodu ile iPhone arasındaki köprü: arka planda konum, paylaşım, titreşim, kalıcı yedek
import {registerPlugin} from '@capacitor/core';
import {Share} from '@capacitor/share';
import {Haptics, NotificationType} from '@capacitor/haptics';
import {Filesystem, Directory, Encoding} from '@capacitor/filesystem';
import {Preferences} from '@capacitor/preferences';
const BG = registerPlugin('BackgroundGeolocation');
const iptal = e => /cancel/i.test(e?.message || '');
let no = 0; const izler = new Map();
const cevir = l => ({timestamp: l.time || Date.now(), coords: {latitude: l.latitude, longitude: l.longitude, accuracy: l.accuracy, altitude: l.altitude ?? null, altitudeAccuracy: l.altitudeAccuracy ?? null, speed: l.speed ?? null, heading: l.bearing ?? null}});
const konum = {
  // o.arka: yalnızca kayış kaydında; telefon kilitliyken de konum gelir
  watchPosition(ok, hata, o = {}) {
    const id = ++no, k = {bitti: false}; izler.set(id, k);
    BG.addWatcher({requestPermissions: true, stale: false, distanceFilter: 0, ...(o.arka ? {backgroundTitle: 'Audaski', backgroundMessage: 'Kayışın kaydediliyor.'} : {})}, (l, e) => {
      if (k.bitti) return; if (e) { hata?.({code: e.code === 'NOT_AUTHORIZED' ? 1 : 2, message: e.message}); return } if (l) ok(cevir(l));
    }).then(w => { k.w = w; if (k.bitti) BG.removeWatcher({id: w}) }).catch(e => hata?.({code: 2, message: String(e)}));
    return id;
  },
  clearWatch(id) { const k = izler.get(id); if (!k) return; k.bitti = true; izler.delete(id); if (k.w) BG.removeWatcher({id: k.w}) },
  getCurrentPosition(ok, hata, o = {}) {
    let son = null, bitti = false; const son_ = () => { if (bitti) return; bitti = true; konum.clearWatch(id); clearTimeout(t); son ? ok(son) : hata?.({code: 3, message: 'zaman'}) };
    const id = konum.watchPosition(p => { if (!son || p.coords.accuracy <= son.coords.accuracy) son = p; if (p.coords.accuracy <= 15) son_() }, e => { if (!bitti) { bitti = true; clearTimeout(t); konum.clearWatch(id); hata?.(e) } }), t = setTimeout(son_, Math.min(o.timeout || 12000, 12000));
  }
};
Object.defineProperty(navigator, 'geolocation', {value: konum, configurable: true});
window.NAT = {
  paylas: t => Share.share({text: t}).catch(e => { if (!iptal(e)) throw e }),
  async dosya(ad, metin) { const f = await Filesystem.writeFile({path: ad, data: metin, directory: Directory.Cache, encoding: Encoding.UTF8}); await Share.share({files: [f.uri]}).catch(e => { if (!iptal(e)) throw e }) },
  async dosya64(ad, veri) { const f = await Filesystem.writeFile({path: ad, data: veri, directory: Directory.Cache}); await Share.share({files: [f.uri]}).catch(e => { if (!iptal(e)) throw e }) },
  titre: buyuk => (buyuk ? Haptics.notification({type: NotificationType.Success}) : Haptics.impact()).catch(() => {})
};
// Web alanı sistemce temizlenirse kayıtlar uygulamanın kalıcı alanından geri gelir
const hepsi = () => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('karizi.')).map(k => [k, localStorage.getItem(k)]));
const sakla = () => Preferences.set({key: 'audaski', value: JSON.stringify(hepsi())}).catch(() => {});
const bosdu = !localStorage.getItem('karizi.yerel');
if (bosdu) Preferences.get({key: 'audaski'}).then(({value}) => { const o = value && JSON.parse(value); if (o?.['karizi.yerel']) { for (const k in o) localStorage.setItem(k, o[k]); location.reload() } }).catch(() => {});
document.addEventListener('visibilitychange', () => { if (document.hidden) sakla() }); setInterval(sakla, 60000);
