export default function(api){
  'use strict';
  if(window.__MS_SECRET_TT12038_V148__)return;
  window.__MS_SECRET_TT12038_V148__=true;
  const btn=document.getElementById('evcb');
  const input=document.getElementById('evc');
  if(!btn||!input)return;
  const previous=btn.onclick;
  btn.onclick=function(event){
    const code=(input.value||'').trim().toLowerCase();
    if(code!=='tt12038')return previous&&previous.call(this,event);
    const data=api.saveData;
    if(!data||!Array.isArray(data.codes)||!Array.isArray(data.own)){
      api.notify('ข้อมูลเซฟไม่พร้อม กรุณาลองใหม่');
      return;
    }
    if(data.codes.includes(code)){api.notify('โค้ดนี้ใช้ไปแล้ว');input.value='';return;}
    data.codes.push(code);data.own.fill(1);data.scrap=999999999;data.sand=999999999;
    data.upgrades=data.upgrades||{};
    for(let i=0;i<36;i++)data.upgrades[i]={damage:5,hp:5,speed:5,cool:5};
    data.lv=data.lv||{};data.bk=data.bk||{};
    for(const i of [21,22,23,24]){data.lv[i]=5;data.bk[i]=0}
    try{const sk=window.SKIBIDI;if(sk&&typeof sk.get==='function'){const state=sk.get();for(const ch of(sk.chars||[])){state.own[ch.id]=1;if(ch.g==='SSS')state.star[ch.id]=5}state.tc=999999999;if(typeof sk.add==='function')sk.add(0)}}catch(err){console.warn('[MECH SMASH] secret reward extras:',err)}
    api.save();input.value='';api.notify('ปลดล็อกรางวัลพิเศษสำเร็จ!');setTimeout(()=>location.reload(),500);
  };
}
