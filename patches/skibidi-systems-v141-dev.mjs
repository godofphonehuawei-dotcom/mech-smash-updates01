/* MECH SMASH · Skibidi systems work-in-progress
   Deliberately NOT added to manifest.json. No character model factories are used here. */
export default function(api){
 if(window.__MS_SKIBIDI_SYSTEMS_DEV__)return;
 const T=window.THREE,gs=()=>api.gameState,R=api.roster,S=R.save,body=api.elements.body;
 if(!T||!R||!S||!api.addFrameHook)throw Error('Skibidi systems: game API unavailable');
 window.__MS_SKIBIDI_SYSTEMS_DEV__=true;
 const names=['Camera Man','Speaker Man','Large Speakerman','Large Cameraman (Gun)','Large Cameraman (Heavy Gun)','Titan Cameraman','Titan Speakerman','Titan TV Man','Speaker','Camera','TV'];
 const rarity=['R','R','C','C','C','S','S','S','SSS','SSS','SSS'];
 const rates=[33.4,31.4,10,9,8,3,2.5,2,.3,.25,.15];
 const colors=[0x69e8ff,0xff5263,0xff4058,0x72ddff,0x9ceaff,0x5edfff,0xff303f,0xb58aff,0xff293e,0x72e5ff,0xb68aff];
 const cooldowns=[[8,6],[8,7],[9,10],[7,8],[9,11],[12,14],[10,11],[13,12],[12,10],[13,12],[14,12]];
 const extra=api.extraSkills||{};
 Object.assign(extra,{
  19:{s3n:'Core Flame Burst'},20:{s3n:'Jetpack Sonic Rush'},21:{s3n:'Teleport Ambush'},
  22:{s3n:'Jetpack Dive',u2n:'Red Core Annihilation'},
  23:{s3n:'Mechanical Hammer',u2n:'Maximum Core Flame'},
  24:{s3n:'Detachable TV Assault',u2n:'Three Screens Converge'}
 });
 const modes=api.modes;
 if(modes[4])Object.assign(modes[4],{n:'Skibidi Hard',win:15,sand:500,first:0});
 if(modes[5])Object.assign(modes[5],{n:'Skibidi Very Hard',win:30,sand:1000,first:0});
 const scene=gs().scene,fx=[],shots=[],warnings=[],decor=new T.Group();let stageOn=false,lastMode='';
 const mat=(c,em=0)=>new T.MeshStandardMaterial({color:c,metalness:.45,roughness:.5,emissive:em||0,emissiveIntensity:em?1.2:0});
 function addBox(g,w,h,d,c,x,y,z){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
 function addRing(g,r,t,c,x,y,z){const m=new T.Mesh(new T.TorusGeometry(r,t,8,48),mat(c,c));m.position.set(x,y,z);m.rotation.x=Math.PI/2;g.add(m);return m}
 function makeSewer(){
  while(decor.children.length)decor.remove(decor.children[0]);
  addBox(decor,84,1,84,0x17242c,0,-.8,0);
  addBox(decor,84,20,2,0x25343a,0,9,-40);addBox(decor,84,20,2,0x25343a,0,9,40);
  addBox(decor,2,20,84,0x25343a,-40,9,0);addBox(decor,2,20,84,0x25343a,40,9,0);
  for(let x=-32;x<=32;x+=16){
   const arch=new T.Mesh(new T.TorusGeometry(37,.48,10,48,Math.PI),mat(0x53636a));arch.rotation.z=Math.PI;arch.position.set(x,0,0);arch.scale.set(1,.55,1);decor.add(arch);
   addBox(decor,1.1,1.1,78,0x68777b,x,18,0);
   addBox(decor,1.6,.7,78,0x35474e,x,-.05,0);
  }
  for(const side of [-1,1])for(let z=-30;z<=30;z+=12){
   const pipe=new T.Mesh(new T.CylinderGeometry(.55,.55,76,16),mat(0x718087));pipe.rotation.x=Math.PI/2;pipe.position.set(side*34,7,z);decor.add(pipe);
   addRing(decor,1.1,.12,0x40c7bd,side*33,7,z);
  }
  const water=new T.Mesh(new T.PlaneGeometry(68,68),new T.MeshStandardMaterial({color:0x123e45,transparent:true,opacity:.32,roughness:.2}));water.rotation.x=-Math.PI/2;water.position.y=-.25;decor.add(water);
 }
 makeSewer();
 api.addFrameHook(({dt})=>{
  const g=gs(),event=g.mode&&(g.mode.n==='Skibidi Hard'||g.mode.n==='Skibidi Very Hard');
  if(event&&!stageOn){g.scene.add(decor);stageOn=true;lastMode=g.mode.n;api.notify('SEWER TUNNEL · พื้นที่อีเวนต์พร้อมแล้ว')}
  if(!event&&stageOn){g.scene.remove(decor);stageOn=false}
  if(event&&lastMode!==g.mode.n)lastMode=g.mode.n;
  for(let i=shots.length-1;i>=0;i--){const q=shots[i];q.life-=dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.y=Math.atan2(q.v.x,q.v.z);if(q.life<=0){g.scene.remove(q.m);shots.splice(i,1);continue}
   for(const e of g.enemies){if(e.dead||e.thrown||q.hit.has(e))continue;const p=e.g.position;if(Math.hypot(p.x-q.m.position.x,p.z-q.m.position.z)<(e.sz||1)+q.rad){q.hit.add(e);api.hitEnemy(e,q.damage,p.x-g.player.x,p.z-g.player.z,q.force);if(q.splash)areaAt(p.x,p.z,q.splash,q.damage*.55,q.force,q.color)}}
  }
  for(let i=fx.length-1;i>=0;i--){const q=fx[i];q.life-=dt;q.m.scale.multiplyScalar(1+dt*1.4);q.m.material.opacity=Math.max(0,q.life/q.max);if(q.life<=0){g.scene.remove(q.m);q.m.geometry.dispose();q.m.material.dispose();fx.splice(i,1)}}
  for(let i=warnings.length-1;i>=0;i--){const q=warnings[i];q.t-=dt;q.ring.material.opacity=.25+.6*Math.abs(Math.sin(performance.now()/120));if(q.t<=0){const p=g.player;if(Math.hypot(p.x-q.x,p.z-q.z)<q.r){p.hp=Math.max(1,p.hp-q.damage);p.inv=Math.max(p.inv,.5);api.notify('ระวัง! กรดโจมตีโดนแล้ว')}g.scene.remove(q.ring);warnings.splice(i,1)}}
  if(!event||g.over||g.paused)return;
  const hard=g.mode.n==='Skibidi Hard',p=g.player;
  for(const e of g.enemies){if(e.dead||e.thrown)continue;e.msCd=(e.msCd||1)-dt;
   if(e.ty===3&&e.msCd<=0){e.msCd=hard?5.8:4.8;const x=p.x+Math.sin(p.face)*2,z=p.z+Math.cos(p.face)*2;warn(x,z,5,hard?90:120,0xff2738)}
   if(e.ty===2&&e.msCd<=0){e.msCd=6;const dx=p.x-e.g.position.x,dz=p.z-e.g.position.z;beamLine(e.g.position.x,e.g.position.z,dx,dz,28,hard?100:135,0xffb13b)}
   if(e.ty===1&&e.msCd<=0){e.msCd=4.2;const dx=p.x-e.g.position.x,dz=p.z-e.g.position.z;const d=Math.hypot(dx,dz)||1;if(d<12){p.hp=Math.max(1,p.hp-(hard?55:75));p.inv=Math.max(p.inv,.25)}}
   if(e.ty===4){bossLogic(e,dt,hard)}
  }
  // Mini-boss roles on waves 5 and 10: Berserker and Hendeca-Laser.
  if(g.wave===5||g.wave===10)for(const e of g.enemies)if(!e.dead&&!e.msMini&&(e.ty===2||e.ty===3)){e.msMini=1;e.bossName=g.wave===5?'BERSERKER':'HENDECA-LASER';e.hp*=2.6;e.mh=e.hp;e.msCd=2;api.notify('MINI-BOSS: '+e.bossName)}
 });
 function puff(x,y,z,c,r=3){const g=gs(),m=new T.Mesh(new T.TorusGeometry(r,.08,8,32),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85}));m.position.set(x,y,z);m.rotation.x=Math.PI/2;g.scene.add(m);fx.push({m,life:.42,max:.42})}
 function warn(x,z,r,damage,color){const g=gs(),m=new T.Mesh(new T.CircleGeometry(r,32),new T.MeshBasicMaterial({color,transparent:true,opacity:.5,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.08,z);g.scene.add(m);warnings.push({ring:m,x,z,r,damage,t:1.05})}
 function areaAt(x,z,r,damage,force,color){const g=gs();puff(x,.12,z,color||0xffd66d,r);for(const e of g.enemies){if(e.dead||e.thrown)continue;const p=e.g.position,dx=p.x-x,dz=p.z-z;if(Math.hypot(dx,dz)<r+(e.sz||1))api.hitEnemy(e,damage,dx,dz,force||12)}}
 function beamLine(x,z,dx,dz,range,damage,color){const g=gs(),n=Math.hypot(dx,dz)||1,fx=dx/n,fz=dz/n;const m=new T.Mesh(new T.CylinderGeometry(.28,.28,range,10),new T.MeshBasicMaterial({color,transparent:true,opacity:.8}));m.rotation.x=Math.PI/2;m.rotation.z=Math.atan2(fx,fz);m.position.set(x+fx*range/2,2,z+fz*range/2);g.scene.add(m);fxs(m,.22);for(const e of g.enemies){if(e.dead||e.thrown)continue;const p=e.g.position,al=(p.x-x)*fx+(p.z-z)*fz,side=Math.abs((p.x-x)*fz-(p.z-z)*fx);if(al>0&&al<range&&side<2.2+(e.sz||1))api.hitEnemy(e,damage,p.x-x,p.z-z,10)}}
 function fxs(m,life){fx.push({m,life,max:life})}
 function projectile(x,z,angle,speed,damage,color,life=1.3,rad=1,splash=0){const g=gs(),m=new T.Mesh(new T.SphereGeometry(rad,10,8),new T.MeshBasicMaterial({color,emissive:color}));m.position.set(x,2.5,z);g.scene.add(m);shots.push({m,v:new T.Vector3(Math.sin(angle)*speed,0,Math.cos(angle)*speed),damage,color,life,rad,splash,force:14,hit:new Set()})}
 function front(range,damage,color,width=3){const p=gs().player,fx=Math.sin(p.face),fz=Math.cos(p.face);puff(p.x+fx*range/2,.12,p.z+fz*range/2,color,range/2);for(const e of gs().enemies){if(e.dead||e.thrown)continue;const dx=e.g.position.x-p.x,dz=e.g.position.z-p.z,al=dx*fx+dz*fz,side=Math.abs(dx*fz-dz*fx);if(al>0&&al<range&&side<width+(e.sz||1))api.hitEnemy(e,damage,dx,dz,16)}}
 function active(){const g=gs();return !g.over&&!g.paused}
 function useSkill(slot){const g=gs(),p=g.player,i=g.selectedIndex,d=R.tiers[i].d,base=colors[i-14]||0x65dfff;if(!active()||i<14||i>24)return false;
  const setcd=(key,v)=>p[key]=v;const area=(r,mult,c=base,k=18)=>areaAt(p.x,p.z,r,d*mult,k,c);
  if(slot===1&&p.skcd>0||slot===2&&p.sk2>0||slot===3&&p.sk3>0)return false;
  if(slot===1)setcd('skcd',cooldowns[i-14][0]);if(slot===2)setcd('sk2',cooldowns[i-14][1]);if(slot===3)setcd('sk3',18);
  const f=p.face,fx=Math.sin(f),fz=Math.cos(f);
  if(slot===1){
   if(i===14){area(9,1.1,0xbcecff,4);for(const e of g.enemies)if(Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<9)e.stun=1.1}
   else if(i===15){area(8,1.25,0xff5068,22)}
   else if(i===16){front(6,d*2.2,base,2.4)}
   else if(i===17){projectile(p.x+fx*1.8,p.z+fz*1.8,f,38,d*2.1,base,1.3,.65)}
   else if(i===18){projectile(p.x+fx*1.8,p.z+fz*1.8,f,30,d*2.8,base,1.6,1.1,3.5)}
   else if(i===19){projectile(p.x+fx*2,p.z+fz*2,f,52,d*3.2,base,1.5,.5)}
   else if(i===20){area(10,2.4,base,18);p.inv=Math.max(p.inv,.35)}
   else if(i===21){p.inv=Math.max(p.inv,.7);front(18,d*3.1,base,4)}
   else if(i===22){area(12,2.8,base,24)}
   else if(i===23){projectile(p.x+fx*2,p.z+fz*2,f,58,d*3.7,base,1.5,.6)}
   else if(i===24){area(13,3,base,18);for(const e of g.enemies)if(Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<13)e.stun=1.2}
  }else if(slot===2){
   if(i===14){front(28,d*1.7,0xd9f5ff,2)}
   else if(i===15){front(20,d*2.2,0xff5263,7)}
   else if(i===16){area(13,2.6,base,26)}
   else if(i===17){for(let k=-1;k<=1;k++)projectile(p.x,p.z,f+k*.12,35,d*1.9,base,1.4,.6)}
   else if(i===18){for(let k=-1;k<=1;k++)projectile(p.x,p.z,f+k*.16,32,d*2.3,base,1.5,.9,3)}
   else if(i===19){p.sh=5;area(8,1.8,0x7beaff,20)}
   else if(i===20){for(let k=-1;k<=1;k++)projectile(p.x,p.z,f+k*.25,34,d*2.1,base,1.5,.9,2)}
   else if(i===21){front(30,d*3.2,0xb88cff,4)}
   else if(i===22){for(let k=-1;k<=1;k++)projectile(p.x,p.z,f+k*.2,36,d*2.4,base,1.4,.9)}
   else if(i===23){p.sh=5;area(9,2.2,0x7beaff,24)}
   else if(i===24){front(34,d*3.1,0xc5a0ff,5)}
  }else if(slot===3){
   if(i===19){area(16,3.7,0xff753d,24)}
   if(i===20){p.inv=Math.max(p.inv,1);area(14,3.4,0xff344e,20)}
   if(i===21){p.inv=Math.max(p.inv,1.2);const e=g.enemies.filter(x=>!x.dead&&!x.thrown).sort((a,b)=>Math.hypot(a.g.position.x-p.x,a.g.position.z-p.z)-Math.hypot(b.g.position.x-p.x,b.g.position.z-p.z))[0];if(e){p.x=e.g.position.x- Math.sin(f)*3;p.z=e.g.position.z-Math.cos(f)*3;areaAt(e.g.position.x,e.g.position.z,8,d*3.5,16,0xb58aff)}}
   if(i===22){p.inv=Math.max(p.inv,.9);area(17,4.2,0xff354e,24)}
   if(i===23){area(12,4.5,0xffd45c,28)}
   if(i===24){area(18,4.1,0xc39aff,12);for(const e of g.enemies)if(Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<18)e.stun=1.5}
  }
  api.notify((R.skills[i].sk&&slot===1?R.skills[i].sk:slot===2?R.skills[i].s2:extra[i]?.s3n||'Skill')+'!');
  return true;
 }
 // Capture the active v1.4.0 handlers before replacing anything, preserving all non-Skibidi characters.
 const current=api.actions;
 const old={skill:current.skill,skill2:current.skill2,skill3:current.skill3,ult:current.ult,ult2:current.ult2};
 current.skill=function(){if(gs().selectedIndex>=14)useSkill(1);else old.skill()};
 current.skill2=function(){if(gs().selectedIndex>=14)useSkill(2);else old.skill2()};
 current.skill3=function(){if(gs().selectedIndex>=19)useSkill(3);else if(gs().selectedIndex<14)old.skill3?.()};
 current.ult=function(){const i=gs().selectedIndex,p=gs().player;if(i<14)return old.ult();if(i<16)return;if(!active()||p.ult<100)return;p.ult=0;const d=R.tiers[i].d;if(i===16)areaAt(p.x,p.z,17,d*5.5,28,0xff4058);if(i===17){for(let k=-1;k<=1;k++)projectile(p.x,p.z,p.face+k*.16,30,d*5.2,0x72ddff,1.5,1,4)}if(i===18)areaAt(p.x,p.z,22,d*6,30,0x9ceaff);if(i===19)areaAt(p.x,p.z,22,d*7,30,0x5edfff);if(i===20)front(42,d*7,0xff263b,6);if(i===21){front(38,d*7.5,0xb58aff,7);for(const e of gs().enemies)if(!e.dead)e.stun=1.4}if(i===22)areaAt(p.x,p.z,25,d*7,28,0xff3850);if(i===23)areaAt(p.x,p.z,24,d*8,30,0x73e5ff);if(i===24)areaAt(p.x,p.z,26,d*7.5,14,0xb58aff);api.notify(R.skills[i].u+'!')};
 current.ult2=function(){const i=gs().selectedIndex,p=gs().player;if(i<22||i>24){if(i<14)old.ult2?.();return}if(!active()||p.ult2<100)return;p.ult2=0;const d=R.tiers[i].d;if(i===22)front(50,d*10,0xff203b,9);if(i===23)areaAt(p.x,p.z,32,d*11,34,0xffa52f);if(i===24){areaAt(p.x,p.z,34,d*10,10,0xc7a5ff);for(const e of gs().enemies)if(!e.dead)e.stun=2}api.notify(extra[i].u2n+'!')};
 // SSS star buffs: the existing damage-per-star scaling is preserved; stars also charge ultimates faster.
 api.addHitHook(({player})=>{const i=gs().selectedIndex;if(i>=22&&i<=24){const lv=Math.min(5,(S.lv[i]||0));return{ultBonus:lv*.25,ult2Bonus:lv*.25}}return null});
 // Gacha cinematic + archive + duplicate/star workshop.
 const panel=document.getElementById('msSkibidi'),rev=document.getElementById('msReveal');
 if(panel&&rev){
  const css=document.createElement('style');css.textContent='#msReveal{cursor:pointer}#msReveal .rarityFlash{position:absolute;inset:0;opacity:0;pointer-events:none;animation:msFlash .65s ease-out}#msReveal.sss{background:#fff;color:#111}#msReveal.sss .card{background:#111;color:#fff;border-width:5px}#msReveal .crackText{font-size:24px;font-weight:900;color:#111}#msReveal .cineFX{font-size:48px;animation:msCine .8s infinite alternate}#msReveal.speaker .cineFX{animation:msWave .55s infinite alternate}#msReveal.camera .cineFX{animation:msHammer .7s infinite alternate}#msReveal.tv .cineFX{animation:msScreens .8s infinite alternate}@keyframes msWave{to{transform:scale(1.65);filter:drop-shadow(0 0 20px #ff3048)}}@keyframes msHammer{to{transform:rotate(-35deg) scale(1.3)}}@keyframes msScreens{to{letter-spacing:12px;transform:scale(1.2)}}#msSkibidi .extraPanel{max-width:680px;margin:8px auto;padding:9px;border:1px solid #65738a;border-radius:12px;background:#0e1726}#msSkibidi .extraPanel button{margin:3px;font-size:12px}#msArchive{display:none;position:fixed;inset:0;z-index:100040;background:#070b14f5;color:#fff;padding:18px;overflow:auto}#msArchive button{background:#17243a;color:white;border:1px solid #8ddfff;border-radius:10px;padding:9px;margin:4px}@keyframes msFlash{0%{opacity:1}100%{opacity:0}}@keyframes msCine{to{transform:scale(1.4) rotate(12deg);filter:brightness(1.8)}}';document.head.appendChild(css);
  const extraUI=document.createElement('div');extraUI.className='extraPanel';extraUI.innerHTML='<b>⭐ SSS STAR WORKSHOP</b><div id="msStars"></div><button id="msArchiveOpen">📼 Cinematic Archive</button><div class="note">ใช้ชิ้นส่วนดาวสำรอง 1 ชิ้น เพื่อเพิ่มดาวและพลังโจมตี 20% ต่อดาว (สูงสุด 5)</div>';panel.appendChild(extraUI);
  const archive=document.createElement('div');archive.id='msArchive';archive.innerHTML='<h2>📼 CINEMATIC ARCHIVE</h2><div id="msArchiveList"></div><button id="msArchiveClose">ปิดคลัง</button>';body.appendChild(archive);
  function save(){api.save();const w=document.getElementById('msWallet');if(w)w.textContent='ทราย: '+(S.sand||0)+' · Scrap: '+S.scrap;const wal=document.getElementById('wal');if(wal)wal.textContent='Scrap: '+S.scrap+' · ⏳ ทราย: '+S.sand}
  function starUI(){const root=document.getElementById('msStars');root.innerHTML='';[22,23,24].forEach(i=>{const q=R.tiers[i],lv=S.lv[i]||0,bk=S.bk[i]||0;const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0';const label=document.createElement('span');label.textContent=q.m+' · '+lv+'/5 ★ · สำรอง '+bk;const b=document.createElement('button');b.textContent=lv>=5?'เต็มแล้ว':'อัปดาว 1 ชิ้น';b.disabled=lv>=5||bk<1;b.onclick=()=>{if((S.bk[i]||0)<1||lv>=5)return;S.bk[i]--;S.lv[i]=(S.lv[i]||0)+1;q.d=q.bd*(1+.2*S.lv[i]);save();starUI();api.notify(q.m+' เพิ่มเป็น '+S.lv[i]+' ดาว')};row.append(label,b);root.append(row)})}
  starUI();
  const archiveList=document.getElementById('msArchiveList');
  function openArchive(){archiveList.innerHTML='';[22,23,24].forEach(i=>{if(!S.sssSeen?.[i])return;const b=document.createElement('button');b.textContent=R.tiers[i].m+' · เล่น Cinematic ซ้ำ';b.onclick=()=>cinematic({i,result:'ARCHIVE'},true);archiveList.appendChild(b)});if(!archiveList.children.length)archiveList.textContent='ยังไม่มี Cinematic ที่ปลดล็อก';archive.style.display='block'}
  document.getElementById('msArchiveOpen').onclick=openArchive;document.getElementById('msArchiveClose').onclick=()=>archive.style.display='none';
  let busy=false;
  function waitTap(text,allowSkip=true,timeout=0){return new Promise(resolve=>{const sub=rev.querySelector('#msSub');sub.textContent=text;let done=false,timer=null,skip=null;const clean=()=>{rev.removeEventListener('click',fn);if(timer)clearTimeout(timer);if(skip)skip.remove()};const fn=()=>{if(done)return;done=true;clean();resolve()};rev.addEventListener('click',fn);if(allowSkip){skip=document.createElement('button');skip.textContent='ข้าม';skip.style.cssText='position:absolute;bottom:25px;right:22px;z-index:2';skip.onclick=e=>{e.stopPropagation();fn()};rev.appendChild(skip)}if(timeout)timer=setTimeout(fn,timeout)})}
  async function cinematic(o,replay=false){rev.onclick=null;const i=o.i,q=R.tiers[i],sss=i>=22,SClass=i>=19&&i<=21;rev.style.display='flex';rev.className='';rev.querySelector('#msCard').textContent='???';rev.querySelector('#msSub').textContent='';rev.querySelector('#msCard').style.borderColor='#fff';rev.querySelector('#msCard').style.color='#fff';
   const flash=document.createElement('div');flash.className='rarityFlash';flash.style.background=rarity[i-14]==='R'?'#fff':rarity[i-14]==='C'?'#45a9ff':rarity[i-14]==='S'?'#9b58ff':'#d78b3e';rev.appendChild(flash);await new Promise(r=>setTimeout(r,550));flash.remove();
   if(sss){rev.classList.add('sss');rev.classList.remove('speaker','camera','tv');rev.classList.add(i===22?'speaker':i===23?'camera':'tv');rev.querySelector('.toilet').style.display='none';const seen=!!S.sssSeen?.[i];if(!seen&&!replay){let cracks=0;while(cracks<5){rev.querySelector('#msSub').textContent='แตะเพื่อทำให้จอแตก '+(cracks+1)+'/5';await waitTap('แตะจอเพื่อทุบ!',false);cracks++}}else if(replay){await waitTap('แตะเพื่อเริ่ม Cinematic (แตะอีกครั้งเพื่อข้าม)',true)}
    const titles=['SPEAKER · RED CORE ANNIHILATION','CAMERA · MAXIMUM CORE FLAME','TV · THREE SCREENS CONVERGE'];const symbols=['🔊','🔨','📺'];rev.querySelector('#msCard').textContent=titles[i-22];rev.querySelector('#msCard').style.color=q.c;rev.querySelector('#msSub').textContent=symbols[i-22]+' SPECIAL REVEAL';const icon=document.createElement('div');icon.className='cineFX';icon.textContent=symbols[i-22];rev.insertBefore(icon,rev.querySelector('#msCard'));await new Promise(r=>setTimeout(r,850));icon.remove();rev.querySelector('#msSub').textContent='แตะเพื่อไปต่อ';await waitTap('แตะเพื่อปิด',true);S.sssSeen=S.sssSeen||{};S.sssSeen[i]=1;save()
   }else if(SClass){rev.querySelector('#msCard').textContent=q.m;rev.querySelector('#msCard').style.color=q.c;rev.querySelector('#msSub').textContent='TITAN ARRIVES · แตะเพื่อข้าม';await waitTap('TITAN ARRIVES · แตะเพื่อข้าม',true,4000)}
   rev.querySelector('#msCard').textContent=q.m;rev.querySelector('#msCard').style.color=q.c;rev.querySelector('#msSub').textContent=o.result==='NEW'?'✨ ตัวละครใหม่!':o.result==='STAR'?'★ ได้ชิ้นส่วนดาว +1':'ซ้ำ · ได้ทราย +'+(o.refund||0);if(!sss&&!SClass)await new Promise(r=>setTimeout(r,600));await waitTap('แตะเพื่อดูใบถัดไป',true);rev.style.display='none';
  }
  async function roll(n){if(busy)return;const cost=n===10?500:50;if((S.sand||0)<cost){api.notify('ทรายไม่พอ ต้องใช้ '+cost);return}busy=true;S.sand-=cost;const out=[];
   for(let k=0;k<n;k++){[22,23,24].forEach(i=>S.pity[i]=(S.pity[i]||0)+1);let i;if(S.pity[22]>=280)i=22;else if(S.pity[23]>=300)i=23;else if(S.pity[24]>=370)i=24;else if(k===9)i=pick([16,17,18,19,20,21,22,23,24]);else i=pick([14,15,16,17,18,19,20,21,22,23,24]);if(i>=22)S.pity[i]=0;
    let result='NEW',refund=0;if(S.own[i]){if(i>=22){if((S.lv[i]||0)+(S.bk[i]||0)<5){S.bk[i]=(S.bk[i]||0)+1;result='STAR'}else{refund=200;S.sand+=refund;result='SAND'}}else{refund=i<16?5:i<19?10:25;S.sand+=refund;result='SAND'}}else S.own[i]=1;out.push({i,result,refund});save();if(n===10&&k===9){rev.style.display='flex';rev.className='';rev.querySelector('#msCard').textContent='🚨 FINAL CARD';rev.querySelector('#msSub').textContent='10-PULL GUARANTEE';await new Promise(r=>setTimeout(r,700))}await cinematic(out[out.length-1]);}
   save();starUI();busy=false;api.notify('สุ่มสำเร็จ '+n+' ครั้ง');}
  function pick(list){let sum=list.reduce((a,i)=>a+rates[i-14],0),v=Math.random()*sum;for(const i of list){v-=rates[i-14];if(v<0)return i}return list[list.length-1]}
  panel.querySelector('#msOne').onclick=()=>roll(1);panel.querySelector('#msTen').onclick=()=>roll(10);api.eventRollOverride=roll;
 }
 // Boss identity / phases and distinct attack patterns, without swapping or generating character models.
 function bossLogic(e,dt,hard){if(!hard)return;e.msPhase=e.msPhase||1;e.msAttack=(e.msAttack||2)-dt;const hp=e.hp/(e.mh||e.hp);const next=hp<.33?3:hp<.66?2:1;if(next!==e.msPhase){e.msPhase=next;e.msAttack=.8;api.notify('G-TOILET · PHASE '+next+'/3');const p=e.g.position;puff(p.x,2,p.z,0xff3030,12)}
  if(e.msAttack<=0){e.msAttack=next===1?5.5:next===2?4.4:3.4;const p=e.g.position,pl=gs().player;if(next===1)warn(pl.x,pl.z,6,110,0xff3030);else if(next===2){for(let k=-1;k<=1;k++)warn(pl.x+Math.sin(pl.face+k*.45)*7,pl.z+Math.cos(pl.face+k*.45)*7,4,95,0xff7733)}else{warn(pl.x,pl.z,10,180,0xff2020);e.stun=0}}
 }
 api.notify('Skibidi systems DEV loaded · no character models changed');
}