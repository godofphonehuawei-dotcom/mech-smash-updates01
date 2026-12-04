export default function(api) {
  'use strict';
  if (window.__MS_COMBAT_JUICE__) return;
  window.__MS_COMBAT_JUICE__ = true;
  const style = document.createElement('style');
  style.textContent = `
    #ms-combat-flash{position:fixed;inset:0;z-index:55;pointer-events:none;opacity:0;background:radial-gradient(circle,transparent 35%,rgba(255,90,35,.55))}
    #ms-combat-float{position:fixed;left:50%;top:34%;z-index:56;pointer-events:none;color:#fff;font:900 24px Fredoka,sans-serif;text-shadow:0 3px 0 #111,0 0 12px #ff6a28;transform:translate(-50%,0) scale(.7);opacity:0;white-space:nowrap}
    #ms-combat-flash.ms-hit{animation:msCombatFlash .18s ease-out}
    #ms-combat-float.ms-pop{animation:msCombatPop .48s ease-out}
    @keyframes msCombatFlash{0%{opacity:.9}100%{opacity:0}}
    @keyframes msCombatPop{0%{opacity:0;transform:translate(-50%,16px) scale(.6)}18%{opacity:1;transform:translate(-50%,-5px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-42px) scale(1)}}
  `;
  document.head.appendChild(style);
  const flash=document.createElement('div'); flash.id='ms-combat-flash';
  const label=document.createElement('div'); label.id='ms-combat-float';
  document.body.append(flash,label);
  let previous=new WeakMap(), shake=0, lastHit=0;
  const canvas=api.elements.canvas;
  const getHp=o=>Number(o?.hp ?? o?.health ?? o?.currentHp);
  const pop=()=>{
    label.textContent='💥 HIT!';
    label.classList.remove('ms-pop'); void label.offsetWidth; label.classList.add('ms-pop');
    flash.classList.remove('ms-hit'); void flash.offsetWidth; flash.classList.add('ms-hit');
  };
  api.addFrameHook(({dt,now})=>{
    const state=api.gameState;
    if(!state || state.paused || state.over) return;
    let hit=false;
    const enemies=Array.isArray(state.enemies)?state.enemies:[];
    for(const enemy of enemies){
      if(!enemy || typeof enemy!=='object') continue;
      const hp=Number(enemy.hp ?? enemy.health ?? enemy.currentHp);
      if(!Number.isFinite(hp)) continue;
      const old=previous.get(enemy);
      if(old!==undefined && hp<old) hit=true;
      previous.set(enemy,hp);
    }
    if(hit && now-lastHit>90){lastHit=now;shake=Math.max(shake,7);pop()}
    if(shake>0 && canvas){
      canvas.style.translate=(Math.random()*2-1)*shake+'px '+(Math.random()*2-1)*shake+'px';
      shake=Math.max(0,shake-dt*42);
      if(shake===0) canvas.style.translate='';
    }
  });
  api.notify('ติดตั้ง Combat Juice: เอฟเฟกต์สะเทือนและแฟลชเมื่อโจมตีโดนแล้ว');
}
