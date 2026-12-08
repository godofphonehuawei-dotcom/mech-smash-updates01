export default async function(api){
  'use strict';
  // Bridge Android WebView pointer input to the existing delegated inventory click handler.
  if(window.__MS_ASTRO_INVENTORY_POINTER_FIX_V2131__)return;
  window.__MS_ASTRO_INVENTORY_POINTER_FIX_V2131__=true;
  try{if(typeof window.__msRenderAstroInventory==='function')window.__msRenderAstroInventory()}catch(e){}
  let lastButton=null,lastAt=0;
  document.addEventListener('click',e=>{
    if(!e.isTrusted||!lastButton)return;
    const b=e.target&&e.target.closest&&e.target.closest('button[data-a]');
    if(b===lastButton&&performance.now()-lastAt<800){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();lastButton=null}
  },true);
  const bind=()=>{
    const iv=document.getElementById('agi');
    if(!iv||iv.dataset.msPointerBridge==='1')return !!iv;
    iv.dataset.msPointerBridge='1';
    iv.addEventListener('pointerup',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('button[data-a]');
      if(!b||!iv.contains(b))return;
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      lastButton=b;lastAt=performance.now();b.click();
    },true);
    return true;
  };
  if(!bind()&&document.body){
    const mo=new MutationObserver(()=>{if(bind())mo.disconnect()});
    mo.observe(document.body,{childList:true,subtree:true});
  }
  if(api&&api.notify)api.notify('ซ่อมระบบสัมผัสหน้าคลังแล้ว');
}
