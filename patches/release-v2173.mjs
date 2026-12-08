/* v21.7.3: the features ship inside index.html. This patch only tells players on an older base to update. */
export default async function(api){
if(String(window.MECH_SMASH_APP_VERSION||'')>='21.7.3')return;
try{
 const k='ms_v2173_notified';
 if(!localStorage.getItem(k)){localStorage.setItem(k,'1');api.notify('v21.7.3: Hyper UTS ลอยด้วยเจ็ทแพ็คตอนเคลื่อนที่ + อัลติ 1 ตึกถล่ม/หายตัว/บินขึ้น · กรุณาอัปเดตเกมเต็ม (ปุ่ม Update หน้าแรก)')}
}catch(e){console.warn('[v2173]',e)}
}
