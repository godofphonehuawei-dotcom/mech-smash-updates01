export default function(api){
  'use strict';
  if(window.__MS_LOCAL_ACCOUNT_V132__)return;
  window.__MS_LOCAL_ACCOUNT_V132__=true;
  const KEY='ms_local_account_v1', SESSION='ms_local_session_v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
  const enc=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
  const derive=async(pass,salt)=>{const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);return enc(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt.match(/../g).map(x=>parseInt(x,16))),iterations:150000,hash:'SHA-256'},key,256))};
  const salt=()=>enc(crypto.getRandomValues(new Uint8Array(16)));
  const style=document.createElement('style');
  style.textContent=`
  #msAccShade{position:fixed;inset:0;z-index:100001;background:rgba(2,7,18,.94);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;font-family:Fredoka,'Trebuchet MS',sans-serif;color:#fff;touch-action:manipulation}
  #msAccCard{width:min(390px,100%);box-sizing:border-box;padding:24px 20px;background:linear-gradient(160deg,#172b45,#080f1d);border:2px solid #48cfff;border-radius:22px;box-shadow:0 0 35px #168bff55;text-align:center}
  #msAccCard h2{margin:0 0 8px;color:#8be4ff;font-size:28px}
  #msAccCard p{margin:4px 0 14px;color:#c9eaff;font-size:14px}
  #msAccCard input{display:block;width:100%;box-sizing:border-box;margin:9px 0;padding:13px;border:2px solid #477caa;border-radius:12px;background:#081321;color:#fff;font:600 17px Fredoka,sans-serif;outline:none}
  #msAccCard button{width:100%;margin-top:9px;padding:13px;border:0;border-radius:12px;background:linear-gradient(90deg,#27b9ef,#70e1ff);color:#061526;font:700 18px Fredoka,sans-serif}
  #msAccCard button.secondary{background:#293b54;color:#fff;font-size:15px}
  #msAccError{min-height:20px;color:#ff8c8c;font-size:13px}
  #msAccChip{position:fixed;left:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);z-index:45;padding:7px 11px;border:1px solid #70dfff;border-radius:12px;background:#07182ddd;color:#dff8ff;font:700 13px Fredoka,sans-serif;box-shadow:0 2px 10px #0008;touch-action:manipulation}
  `;
  document.head.appendChild(style);
  let shade=null,chip=null;
  function modal(mode){
    if(shade)shade.remove();
    const acc=read(),register=mode==='register';
    shade=document.createElement('div');shade.id='msAccShade';
    shade.innerHTML='<section id="msAccCard"><h2>🤖 MECH SMASH</h2><p>'+(register?'สร้างบัญชีผู้เล่นในโทรศัพท์เครื่องนี้':'เข้าสู่บัญชี MECH SMASH')+'</p><input id="msAccName" maxlength="18" autocomplete="username" placeholder="ชื่อผู้เล่น"><input id="msAccPass" type="password" maxlength="64" autocomplete="'+(register?'new-password':'current-password')+'" placeholder="รหัสผ่าน (อย่างน้อย 4 ตัว)"><div id="msAccError"></div><button id="msAccSubmit">'+(register?'สร้างบัญชี':'เข้าสู่เกม')+'</button><button id="msAccCancel" class="secondary" style="display:none">ยกเลิก</button><p style="font-size:11px;margin:12px 0 0;opacity:.72">บัญชีนี้เก็บไว้ในโทรศัพท์เครื่องนี้เท่านั้น ไม่ใช่บัญชีออนไลน์</p></section>';
    document.body.appendChild(shade);
    const name=shade.querySelector('#msAccName'),pass=shade.querySelector('#msAccPass'),err=shade.querySelector('#msAccError'),cancel=shade.querySelector('#msAccCancel');
    if(!register&&acc)name.value=acc.name;
    name.readOnly=!register;
    cancel.style.display=register?'none':'block';cancel.onclick=()=>shade.remove();
    shade.querySelector('#msAccSubmit').onclick=async()=>{
      const n=(name.value||'').trim(),p=pass.value||'';
      if(!n){err.textContent='กรุณาตั้งชื่อผู้เล่น';return}
      if(p.length<4){err.textContent='รหัสผ่านต้องมีอย่างน้อย 4 ตัว';return}
      const btn=shade.querySelector('#msAccSubmit');btn.disabled=true;btn.textContent='กำลังตรวจสอบ…';
      try{
        if(register){
          if(read()){err.textContent='มีบัญชีในเครื่องนี้แล้ว';btn.disabled=false;btn.textContent='สร้างบัญชี';return}
          const s=salt(),hash=await derive(p,s);
          localStorage.setItem(KEY,JSON.stringify({name:n,salt:s,hash,createdAt:Date.now()}));
        }else{
          const a=read();if(!a||a.name!==n||await derive(p,a.salt)!==a.hash){err.textContent='ชื่อผู้เล่นหรือรหัสผ่านไม่ถูกต้อง';btn.disabled=false;btn.textContent='เข้าสู่เกม';return}
        }
        localStorage.setItem(SESSION,'1');if(shade)shade.remove();shade=null;mountChip();api.notify('ยินดีต้อนรับ '+n+' 👋');
      }catch(e){err.textContent='บันทึกบัญชีไม่ได้ กรุณาตรวจสอบพื้นที่จัดเก็บ';btn.disabled=false;btn.textContent=register?'สร้างบัญชี':'เข้าสู่เกม'}
    };
    setTimeout(()=>{(register?name:pass).focus()},100);
  }
  function mountChip(){
    const a=read();if(!a||localStorage.getItem(SESSION)!=='1')return;
    if(!chip){chip=document.createElement('button');chip.id='msAccChip';document.body.appendChild(chip);chip.onclick=()=>{if(confirm('ออกจากบัญชี '+(read()?.name||'')+' หรือไม่?')){localStorage.removeItem(SESSION);modal('login')}}}
    chip.textContent='👤 '+a.name;
  }
  const a=read();
  if(!a){modal('register')}
  else if(localStorage.getItem(SESSION)==='1'){mountChip()}
  else{modal('login')}
  api.notify('อัปเดต 1.32: ระบบบัญชีในเครื่องพร้อมใช้งาน');
}
