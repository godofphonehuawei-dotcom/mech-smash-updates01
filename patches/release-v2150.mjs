/* Hyper UTS playable in-game (v21.5.0).
   The playable Hyper UTS ships inside the full game file (index.html v21.5.0):
   real model + bone-driven skills + ultimates SONIC HELLFIRE / RESONANT GENESIS.
   This patch is a no-op when the game already has it built in; on an older base it asks the player
   to run the full game update, because the feature depends on in-game internals that a patch cannot rebuild. */
export default async function(api){
if(window.__MS_HUTS_PLAY_V2150__)return;
window.__MS_HUTS_PLAY_V2150__=true;
let built=false;
try{built=typeof TIERS!=='undefined'&&TIERS.some(t=>t&&t.huts)}catch(e){}
if(built||window.__MS_HUTS_PLAY_BUILTIN__)return;
try{
 const k='ms_v2150_notified';
 if(!localStorage.getItem(k)){
  localStorage.setItem(k,'1');
  api.notify('v21.5.0: Hyper UTS เล่นในเกมได้ · กรุณาอัปเดตเกมเต็ม (ปุ่ม Update หน้าแรก) เพื่อรับตัวละครใหม่');
 }
}catch(e){console.warn('[v2150]',e)}
}
