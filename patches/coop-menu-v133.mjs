export default function(api){
  if(window.__msCoopMenu133)return;
  window.__msCoopMenu133=true;
  const mount=()=>{
    const nav=document.getElementById('nav');
    const panel=document.getElementById('coopPanel');
    if(!nav||!panel)return false;
    if(document.getElementById('ms-coop-menu'))return true;
    const button=document.createElement('button');
    button.id='ms-coop-menu';
    button.className='nb';
    button.dataset.p='home';
    button.style.borderColor='#4ad8ff';
    button.style.color='#4ad8ff';
    button.innerHTML='🤝 CO-OP<small>เล่นกับเพื่อนสูงสุด 4 คน</small>';
    button.addEventListener('click',()=>{
      panel.style.display='flex';
      const status=document.getElementById('cS');
      if(status)status.textContent='สร้างห้องใหม่หรือกรอกเลขห้องเพื่อเข้าร่วม';
    });
    nav.appendChild(button);
    api.notify('🤝 เพิ่มปุ่ม CO-OP ในเมนูหลักแล้ว');
    return true;
  };
  if(!mount()){
    const observer=new MutationObserver(()=>{if(mount())observer.disconnect()});
    observer.observe(document.documentElement,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),15000);
  }
}
