/* v21.7.4: the features ship inside index.html. This patch only tells players on an older base to update. */
export default async function(api){
if(String(window.MECH_SMASH_APP_VERSION||'')>='21.7.4')return;
try{
 const k='ms_v2174_notified';
 if(!localStorage.getItem(k)){localStorage.setItem(k,'1');api.notify('v21.7.4: อัลติ 1 Hyper UTS ตึกล้มถล่มทับตัว ซากตึกกองมิด แล้วพลังระเบิดออกมา · กรุณาอัปเดตเกมเต็ม (ปุ่ม Update หน้าแรก)')}
}catch(e){console.warn('[v2174]',e)}
}
