export default async function(api){
  'use strict';
  // Repair touch input for the Luck x2 and star-upgrade controls in the inventory.
  // The original inventory delegates actions from click; Android WebViews can
  // occasionally lose the synthesized click after a touch/pointer sequence.
  if(window.__MS_ASTRO_INVENTORY_POINTER_FIX_V2131__)return;
  window.__MS_ASTRO_INVENTORY_POINTER_FIX_V2131__=true;
  try{if(typeof window.__msRenderAstroInventory==='function')window.__msRenderAstroInventory()}catch(e){}
  const bind=()=>{
    const iv=document.getElementById('agi');
    if(!iv||iv.dataset.msPointerBridge==='1')return !!iv;
    iv.dataset.msPointerBridge='1';
    iv.addEventListener('pointerup',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('button[data-a="up"],button[data-a="luck"]');
      if(!b||!iv.contains(b))return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      // Route the physical touch through the inventory's existing, tested action handler.
      b.click();
    },true);
    return true;
  };
  if(!bind()&&document.body){
    const mo=new MutationObserver(()=>{
      if(bind())mo.disconnect();
    });
    mo.observe(document.body,{childList:true,subtree:true});
  }
  if(api&&api.notify)api.notify('แก้การกดใช้โชค x2 และอัปเกรดดาวแล้ว');
}