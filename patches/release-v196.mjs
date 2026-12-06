export default function(api){
  if(window.__msV196CodesInstalled)return;
  window.__msV196CodesInstalled=true;
  const button=document.getElementById('evcb');
  const input=document.getElementById('evc');
  if(!button||!input)return;
  const KEY_CODES={
    'keykeykey-oalgo-oalgo':{kind:'evo-key',amount:10},
    'update-toilet':{kind:'toilet-coin',amount:1000}
  };
  button.addEventListener('click',function(event){
    const code=String(input.value||'').trim().toLowerCase();
    const reward=KEY_CODES[code];
    if(!reward)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const save=api.saveData;
    if(!save)return;
    if(!Array.isArray(save.codes))save.codes=[];
    if(save.codes.includes(code)){
      try{api.notify('โค้ดนี้ใช้ไปแล้ว')}catch(e){}
      input.value='';
      return;
    }
    try{
      if(reward.kind==='evo-key'){
        let data={};
        try{data=JSON.parse(localStorage.getItem('evoG1')||'{}')||{}}catch(e){}
        data.k=Math.max(0,Number(data.k)||0)+reward.amount;
        localStorage.setItem('evoG1',JSON.stringify(data));
      }else{
        if(!window.SKIBIDI||typeof window.SKIBIDI.add!=='function')throw new Error('ระบบ Toilet Coin ยังไม่พร้อม');
        window.SKIBIDI.add(reward.amount);
      }
      save.codes.push(code);
      api.save();
      input.value='';
      try{api.notify('รับรางวัลแล้ว')}catch(e){}
    }catch(error){
      try{api.notify('แลกรหัสไม่สำเร็จ')}catch(e){}
      console.error('[MECH SMASH v19.6 code]',error);
    }
  },true);
}
