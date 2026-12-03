export default async function(api){
'use strict';
if(window.__MS_FULL_UPDATER__)return;window.__MS_FULL_UPDATER__=true;
const MANIFEST='https://raw.githubusercontent.com/godofphonehuawei-dotcom/mech-smash-updates01/main/manifest.json',DB='mech-smash-update-cache',STORE='patches',ID='full-game-html';
const cmp=(a,b)=>{const x=String(a).split('.').map(n=>+n||0),y=String(b).split('.').map(n=>+n||0);for(let i=0;i<Math.max(x.length,y.length);i++){let d=(x[i]||0)-(y[i]||0);if(d)return d}return 0};
const open=()=>new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const get=async id=>{const d=await open();return new Promise((ok,no)=>{const r=d.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)})};
const put=async v=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction(STORE,'readwrite');t.objectStore(STORE).put(v);t.oncomplete=ok;t.onerror=()=>no(t.error)})};
const apply=code=>{document.open();document.write(code);document.close()};
const digest=async code=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code)))].map(n=>n.toString(16).padStart(2,'0')).join('');
const version=()=>window.MECH_SMASH_APP_VERSION||api.baseVersion||'0.0.0';
const cached=await get(ID).catch(()=>null);if(cached&&cmp(cached.version,version())>0){apply(cached.code);return}
const manifest=await fetch(MANIFEST,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('โหลดข้อมูลอัปเดตไม่ได้');return r.json()});
if(!manifest.gameVersion||!manifest.gameUrl||!manifest.gameSha256||cmp(manifest.gameVersion,version())<=0)return;
async function install(){
const r=await fetch(manifest.gameUrl,{cache:'no-store'});if(!r.ok)throw Error('ดาวน์โหลดเกมไม่สำเร็จ ('+r.status+')');
const code=await r.text(),hash=await digest(code);if(hash.toLowerCase()!==manifest.gameSha256.toLowerCase())throw Error('ตรวจสอบไฟล์เกมไม่ผ่าน');
await put({id:ID,sha256:hash,code,version:manifest.gameVersion});localStorage.setItem('ms_full_updater_bootstrapped','1');apply(code);
}
const initial=!localStorage.getItem('ms_full_updater_bootstrapped');
const style=document.createElement('style');style.textContent='#ms-full-shade{position:fixed;inset:0;z-index:100002;background:#020711df;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}#ms-full-card{position:relative;width:min(430px,100%);background:#111b2b;border:2px solid #53cfff;border-radius:20px;padding:22px;color:white;box-sizing:border-box}#ms-full-card h2{margin:0 38px 8px 0;color:#70ddff}#ms-full-card p{white-space:pre-wrap;line-height:1.5}#ms-full-x{position:absolute;right:10px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:#34445d;color:white;font-size:24px}#ms-full-actions{display:flex;gap:10px}#ms-full-actions button{flex:1;padding:12px;border:0;border-radius:11px;font-weight:bold}#ms-full-yes{background:#42d4ff;color:#071321}#ms-full-no{background:#34445d;color:white}#ms-full-status{font-size:13px;color:#b9d4e8}';document.head.appendChild(style);
const shade=document.createElement('div');shade.id='ms-full-shade';shade.innerHTML='<section id="ms-full-card"><button id="ms-full-x" aria-label="ปิด">×</button><h2>🚀 มีอัปเดต MECH SMASH!</h2><b id="ms-full-version"></b><p id="ms-full-notes"></p><p id="ms-full-status">พร้อมดาวน์โหลดไฟล์เกมเวอร์ชันใหม่</p><div id="ms-full-actions"><button id="ms-full-yes">อัปเดตเลย</button><button id="ms-full-no">ไว้ภายหลัง</button></div></section>';document.body.appendChild(shade);
const close=()=>shade.remove();shade.querySelector('#ms-full-x').onclick=close;shade.querySelector('#ms-full-no').onclick=close;
shade.querySelector('#ms-full-version').textContent=version()+' → '+manifest.gameVersion;shade.querySelector('#ms-full-notes').textContent=manifest.releaseNotes||'ปรับปรุงเกมเวอร์ชันใหม่';
const yes=shade.querySelector('#ms-full-yes'),status=shade.querySelector('#ms-full-status');
yes.onclick=async()=>{yes.disabled=true;shade.querySelector('#ms-full-no').disabled=true;shade.querySelector('#ms-full-x').disabled=true;status.textContent='กำลังดาวน์โหลดและตรวจสอบไฟล์เกม…';try{await install()}catch(e){status.textContent='อัปเดตไม่สำเร็จ: '+e.message+' (เซฟเดิมยังอยู่)';yes.disabled=false;shade.querySelector('#ms-full-no').disabled=false;shade.querySelector('#ms-full-x').disabled=false}};
if(initial){shade.remove();try{await install()}catch(e){document.body.appendChild(shade);status.textContent='ติดตั้งอัปเดตครั้งแรกไม่สำเร็จ: '+e.message}}
}