export default function(api){
  if(window.__msPacificRimNoPity134)return;
  window.__msPacificRimNoPity134=true;
  try{
    const save=api.saveData;
    if(save&&typeof save==='object')save.pity={};
    api.save();
    api.notify('MECH SMASH v1.3.5 พร้อมแล้ว · ปิดระบบ Pity และการันตี');
  }catch(e){console.error('[MECH SMASH Pacific Rim update]',e)}
}
