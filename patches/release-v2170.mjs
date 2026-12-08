/* v21.7.0: the features ship inside index.html. This patch only tells players on an older base to update. */
export default async function(api){
if(String(window.MECH_SMASH_APP_VERSION||'')>='21.7.0')return;
try{
 const k='ms_v2170_notified';
 if(!localStorage.getItem(k)){localStorage.setItem(k,'1');api.notify('v21.7.0: ตู้อีโว Hyper UTS + ดันเจี้ยน UTS · กรุณาอัปเดตเกมเต็ม (ปุ่ม Update หน้าแรก)')}
}catch(e){console.warn('[v2170]',e)}
}
