export default function(api){
 if(window.__MS_SKIBIDI_V140__)return;window.__MS_SKIBIDI_V140__=true;
 const R=api.roster,S=R.save,T=window.THREE,body=api.elements.body;
 if(!T||!R||!S)throw Error('Skibidi update: game API unavailable');
 const N=[
 ['Camera Man','R',33.4,0xdce6ec,0x596b7a,0x1a2630,0x69e8ff,720,1.05],
 ['Speaker Man','R',31.4,0xd8d0c5,0x87333b,0x24171b,0xff5263,760,1.08],
 ['Large Speakerman','C',10,0xc9c1b8,0x393b44,0x151920,0xff4058,1250,1.35],
 ['Large Cameraman (Gun)','C',9,0xdce5e9,0x53616c,0x202b35,0x72ddff,1320,1.4],
 ['Large Cameraman (Heavy Gun)','C',8,0xcbd7df,0x394958,0x131d28,0x9ceaff,1450,1.48],
 ['Titan Cameraman','S',3,0xdbe5ec,0x354c60,0x101d29,0x5edfff,2600,2.2],
 ['Titan Speakerman','S',2.5,0xc9b9b2,0x63232d,0x180c15,0xff303f,2500,2.25],
 ['Titan TV Man','S',2,0x293246,0x111725,0x080a12,0xb58aff,2550,2.3],
 ['Speaker','SSS',.3,0xd7c4b6,0x801a27,0x170b12,0xff293e,3600,3.3],
 ['Camera','SSS',.25,0xe2e9ed,0x344f64,0x0b1722,0x72e5ff,3800,3.5],
 ['TV','SSS',.15,0x293246,0x151827,0x070912,0xb68aff,3700,3.4]
 ];
 const W=[
 ['Camera Flash',7,'Pistol Burst',5,''],
 ['Soundwave Push',7,'Sonic Burst',6,''],
 ['Heavy Punch',7,'Sonic Wave',8,'Speaker Shockwave'],
 ['Heavy Shot',6,'Stun Rifle',8,'Rocket Barrage'],
 ['Heavy Cannon',8,'Rocket Salvo',9,'Explosive Barrage'],
 ['Railgun Charge',10,'Plasma Shield',12,'Core Flame'],
 ['Sonic Blast',9,'Dual Plasma Cannon',8,'Red Core Beam'],
 ['Red Death Screen',12,'Purple Energy Blade',7,'Core Disintegration'],
 ['Sonic Overload',10,'Dual Plasma Barrage',8,'Massive Soundwave'],
 ['Railgun Overcharge',11,'Plasma Shield Bash',9,'Gravity Singularity'],
 ['Triple Screen Hypnosis',12,'Purple Energy Blade',8,'Death Screen']
 ];
 const tiers=R.tiers,skills=R.skills;
 tiers.splice(14,11,...N.map((q,i)=>({r:q[1]==='R'?1:q[1]==='C'?2:q[1]==='S'?3:7,m:q[0],n:q[1],tg:q[1],rt:q[2],c:'#'+q[3].toString(16).padStart(6,'0'),W:q[3],R:q[4],D:q[5],G:q[6],hp:q[7],d:q[8],bd:q[8],s:i<16?8.5:i<19?9.5:11,kit:i,ev:1,id:'skibidi-'+i})));
 skills.splice(14,11,...W.map((q,i)=>({w:N[i][0],sk:q[0],cd:q[1],s2:q[2],cd2:q[3],u:q[4],sw:.45,h:.4,a:'s',r:i<16?4.5:6,dmg:i<16?1.4:2.5,kb:14,cone:-.1,col:N[i][6]})));
 R.stars.splice(0,R.stars.length,22,23,24);
 Object.keys(R.pity).forEach(k=>delete R.pity[k]);R.pity[22]=280;R.pity[23]=300;R.pity[24]=370;
 Object.keys(R.duplicate).forEach(k=>delete R.duplicate[k]);R.duplicate[22]=200;R.duplicate[23]=200;R.duplicate[24]=200;
 S.own=Array.from({length:25},(_,i)=>S.own&&S.own[i]?1:0);S.lv=S.lv||{};S.bk=S.bk||{};S.pity=S.pity||{};
 [22,23,24].forEach(i=>{tiers[i].d=tiers[i].bd*(1+.2*(S.lv[i]||0))});
 function makeModel(i){
  const q=N[i-14],ix=i-14,g=new T.Group(),parts=[],legL=new T.Group(),legR=new T.Group(),armL=new T.Group(),armR=new T.Group(),torso=new T.Group();
  const gold=(S.lv[i]||0)>=5,base=gold?0xd5a53a:q[3],trim=gold?0xffe58a:q[4],dark=gold?0x76501a:q[5],glow=gold?0xffd84a:q[6];
  const mat=c=>new T.MeshStandardMaterial({color:c,metalness:.55,roughness:.35,emissive:(c===glow?c:0),emissiveIntensity:1.1});
  const box=(p,w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);parts.push(m);return m};
  const cyl=(p,r,h,c,x,y,z)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,20),mat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);parts.push(m);return m};
  const sphere=(p,r,c,x,y,z)=>{const m=new T.Mesh(new T.SphereGeometry(r,18,14),mat(c));m.position.set(x,y,z);p.add(m);parts.push(m);return m};
  const sc=ix>=5?1.42:ix>=2?1.16:1;g.add(torso);torso.position.y=2.1;
  box(torso,1.9*sc,1.7*sc,1.05,base,0,.65,0);box(torso,1.25*sc,.42,1.12,trim,0,.82,.02);box(torso,.72,.5,.12,glow,0,.72,.58);
  legL.position.set(-.52*sc,.9,0);legR.position.set(.52*sc,.9,0);g.add(legL,legR);
  for(const l of [legL,legR]){box(l,.72,1.35,.78,dark,0,-.55,0);box(l,.82,.45,1.05,trim,0,-1.25,.16)}
  armL.position.set(-1.12*sc,3.1,0);armR.position.set(1.12*sc,3.1,0);torso.add(armL,armR);
  for(const a of [armL,armR]){box(a,.58,.9,.65,dark,0,-.45,0);box(a,.72,.55,.78,trim,0,-1.05,.06);sphere(a,.34,base,0,-1.48,.08)}
  const head=new T.Group();head.position.set(0,4.55,.05);g.add(head);
  if([0,3,4,5,9].includes(ix)){
   if(ix===0)cyl(head,.48,1.05,base,0,0,0);
   else{box(head,1.05,1.05,.78,base,0,0,0);box(head,.72,.55,.1,dark,0,-.05,.43);box(head,.48,.2,.08,glow,0,-.02,.5)}
   if(ix===3||ix===4||ix===5){const gun=new T.Group();gun.position.set(1.35,2.2,.15);torso.add(gun);box(gun,.38,.48,1.35,dark,0,0,.45);cyl(gun,.12,1.25,glow,0,0,1.2)}
   if(ix===9){box(armR,.24,1.8,.24,dark,0,-2,0);box(armR,1.25,.7,.72,trim,0,-2.9,.15)}
  }else if([1,2,6,8].includes(ix)){
   const rad=ix===1?.46:ix===8?.85:ix===2?.68:.55;cyl(head,rad,.58,base,0,0,0);
   const count=(ix===2||ix===8)?3:1;for(let k=0;k<count;k++)cyl(head,rad*.9,.1,glow,0,(k-(count-1)/2)*.42,.32);
   if(ix===6||ix===8)for(const s of [-1,1]){cyl(head,.52,.22,dark,s*.9,0,0);cyl(head,.34,.24,glow,s*.9,0,.18)}
  }else{
   const n=ix===7||ix===10?3:1;for(let k=0;k<n;k++){const x=(k-(n-1)/2)*.78;box(head,.72,1.15,.2,0x080a12,x,0,0);box(head,.61,1.02,.06,glow,x,0,.13);box(head,.5,.12,.03,0xf0eaff,x,-.3,.17)}
  }
  if(ix>=5)for(const s of [-1,1]){box(torso,.4,1.15,.45,trim,s*1.1,1.65,-.1);box(torso,.85,.2,.75,dark,s*1.25,1.9,-.45)}
  if(ix===2||ix===8)for(const s of [-1,1]){cyl(torso,.58,.24,glow,s*1.3,1.2,-.2);cyl(torso,.38,.28,dark,s*1.3,1.2,0)}
  if(ix>=8)for(let k=0;k<3;k++){const m=new T.Mesh(new T.TorusGeometry(1.2+k*.24,.035,8,28),mat(glow));m.position.set(0,3.5,-.7-k*.08);g.add(m);parts.push(m)}
  g.scale.setScalar(sc);return{g,legL,legR,armL,armR,torso,parts};
 }
 api.setModelFactory((i,b,original)=>i>=14&&i<=24?makeModel(i):original(i,b));
 const extra=api.extraSkills||{};extra[19]={s3n:'Core Flame Burst'};extra[20]={s3n:'Jetpack Sonic Rush'};extra[21]={s3n:'Teleport Ambush'};extra[22]={s3n:'Jetpack Dive',u2n:'Red Core Annihilation'};extra[23]={s3n:'Mechanical Hammer',u2n:'Maximum Core Flame'};extra[24]={s3n:'Detachable TV Assault',u2n:'Three Screens Converge'};
 const old=[api.actions.skill,api.actions.skill2,api.actions.ult,api.actions.skill3,api.actions.ult2],gs=()=>api.gameState,active=()=>!gs().over&&!gs().paused;
 function area(range,damage,force){const p=gs().player;for(const e of gs().enemies){if(e.dead||e.thrown)continue;const dx=e.g.position.x-p.x,dz=e.g.position.z-p.z;if(Math.hypot(dx,dz)<range+e.sz){api.hitEnemy(e,damage,dx,dz,force||12);e.stun=Math.max(e.stun||0,.4)}}}
 function line(range,damage){const p=gs().player;for(const e of gs().enemies){if(e.dead||e.thrown)continue;const dx=e.g.position.x-p.x,dz=e.g.position.z-p.z,along=dx*Math.sin(p.face)+dz*Math.cos(p.face),side=Math.abs(dx*Math.cos(p.face)-dz*Math.sin(p.face));if(along>0&&along<range&&side<3+e.sz)api.hitEnemy(e,damage,dx,dz,14)}}
 api.actions.skill=function(){const i=gs().selectedIndex,p=gs().player;if(i<14||i>24)return old[0]();if(!active()||p.skcd>0)return;p.skcd=skills[i].cd;const d=tiers[i].d;
  if(i===14)area(7,.8*d,2);else if(i===15)area(6,1.1*d,18);else if(i===16)area(5,2.1*d,22);else if(i===17||i===18||i===19||i===23)line(24+(i>=19?12:0),2*d);else if(i===20)area(9,2.2*d,16);else if(i===21||i===24)area(12,2.5*d,2);else area(12,2.8*d,22);api.notify(skills[i].sk+'!');
 };
 api.actions.skill2=function(){const i=gs().selectedIndex,p=gs().player;if(i<14||i>24)return old[1]();if(!active()||p.sk2>0)return;p.sk2=skills[i].cd2;const d=tiers[i].d;
  if(i===14)line(24,1.3*d);else if(i===15||i===16)area(9,1.8*d,20);else if(i===17||i===18||i===20)line(32,2.4*d);else if(i===19||i===23){p.sh=5;area(8,1.5*d,20)}else if(i===21||i===24)area(10,2.8*d,2);else line(36,3*d);api.notify(skills[i].s2+'!');
 };
 api.actions.ult=function(){const i=gs().selectedIndex,p=gs().player;if(i<14||i>24)return old[2]();if(i<16)return;if(!active()||p.ult<100)return;p.ult=0;const d=tiers[i].d;area(i>=22?24:16,(i>=22?6:5)*d,i===21||i===24?2:24);api.notify(skills[i].u+'!')};
 api.actions.skill3=function(){const i=gs().selectedIndex,p=gs().player;if(i<19||i>24)return old[3]?.();if(!active()||p.sk3>0)return;p.sk3=16;area(14,3*tiers[i].d,22);api.notify(extra[i].s3n)};
 api.actions.ult2=function(){const i=gs().selectedIndex,p=gs().player;if(i<22||i>24)return old[4]?.();if(!active()||p.ult2<100)return;p.ult2=0;area(30,8*tiers[i].d,28);api.notify(extra[i].u2n)};
 const weights=N.map(q=>q[2]);
 function pick(indices){let sum=indices.reduce((a,i)=>a+weights[i-14],0),r=Math.random()*sum;for(const i of indices){r-=weights[i-14];if(r<0)return i}return indices[indices.length-1]}
 function roll(n){const cost=n===10?500:50;if((S.sand||0)<cost){api.notify('ทรายไม่พอ ต้องใช้ '+cost);return}S.sand-=cost;const out=[];let last=14;
  for(let k=0;k<n;k++){[22,23,24].forEach(i=>S.pity[i]=(S.pity[i]||0)+1);let i;
   if(S.pity[22]>=280)i=22;else if(S.pity[23]>=300)i=23;else if(S.pity[24]>=370)i=24;else if(k===9)i=pick([16,17,18,19,20,21,22,23,24]);else i=pick([14,15,16,17,18,19,20,21,22,23,24]);
   if(i>=22)S.pity[i]=0;let result='NEW',refund=0;
   if(S.own[i]){if(i>=22){if((S.lv[i]||0)+(S.bk[i]||0)<5){S.bk[i]=(S.bk[i]||0)+1;result='STAR'}else{refund=200;S.sand+=refund;result='SAND'}}else{refund=i<16?5:i<19?10:25;S.sand+=refund;result='SAND'}}else S.own[i]=1;
   out.push({i,result,refund});last=i;
  }
  api.save();refreshWallet();reveal(out);return out;
 }
 api.eventRollOverride=roll;
 const style=document.createElement('style');style.textContent='#msSkibidi{position:fixed;inset:0;z-index:100020;background:radial-gradient(ellipse at 50% 20%,#263650,#070a12 72%);color:#fff;display:none;overflow:auto;touch-action:pan-y;font-family:Fredoka,sans-serif;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px calc(env(safe-area-inset-bottom,0px) + 12px);box-sizing:border-box}#msSkibidi button{font:700 14px Fredoka,sans-serif;color:#fff;background:#18243a;border:2px solid #6edfff;border-radius:12px;padding:8px 10px}#msSkibidi .head{display:flex;justify-content:space-between;align-items:center}#msSkibidi h2{margin:2px;color:#ffdb72;font-size:24px}#msSkibidi .layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(110px,32%);gap:10px;align-items:center;max-width:680px;margin:8px auto}#msSkibidi canvas{width:100%;height:min(42vh,300px);background:radial-gradient(#26344b,#090d16);border:1px solid #6edfff;border-radius:16px;touch-action:pan-y}#msSkibidi .info{text-align:center}#msSkibidi #msName{font-size:22px;font-weight:700}#msSkibidi .roster{display:flex;gap:6px;overflow-x:auto;padding:6px;max-width:680px;margin:auto}#msSkibidi .roster button{flex:0 0 auto;font-size:12px}#msSkibidi .rates{max-width:680px;margin:8px auto;background:#101827;border:1px solid #52627a;border-radius:12px;padding:8px;font-size:12px;display:grid;grid-template-columns:repeat(2,1fr);gap:4px}#msSkibidi .actions{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:8px}#msSkibidi .actions button{font-size:17px;border-color:#ffd24d}#msSkibidi .note{text-align:center;font-size:11px;color:#aebbd0;margin:6px auto}#msReveal{position:fixed;inset:0;z-index:100030;background:#03050a;display:none;align-items:center;justify-content:center;flex-direction:column;text-align:center;gap:12px;padding:20px;box-sizing:border-box}#msReveal .toilet{width:140px;height:110px;border-radius:50% 50% 25% 25%;background:linear-gradient(135deg,#f0f5f8,#778491 60%,#303b48);box-shadow:0 0 35px #8ab9ff;position:relative;animation:msSuck 1s infinite}#msReveal .toilet:before{content:\"\";position:absolute;left:35px;top:-55px;width:70px;height:72px;border-radius:48%;background:#b9c2c9;box-shadow:inset -10px -5px 0 #65717e}#msReveal .card{font-size:34px;font-weight:900;padding:12px 20px;border:3px solid white;border-radius:14px;background:#18243a;transform:rotateY(90deg);animation:msFlip .55s .5s forwards}#msReveal.sss{background:radial-gradient(#fff,#0a1020 65%);overflow:hidden}#msReveal.sss .toilet{display:none}#msReveal .crack{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(115deg,transparent 48%,rgba(255,255,255,.95) 49%,transparent 50%),linear-gradient(35deg,transparent 48%,rgba(255,255,255,.8) 49%,transparent 50%);transition:opacity .2s}#msReveal .crack.on{opacity:1}#msReveal .weapon{position:absolute;left:50%;top:50%;width:180px;height:180px;transform:translate(-50%,-50%);opacity:0;pointer-events:none}#msReveal.cinematic .weapon{opacity:1}#msReveal.speaker .weapon:before{content:"";position:absolute;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle,#fff 0 8%,#ff7a86 25%,#e00025 60%,transparent 72%);box-shadow:0 0 40px #ff173b;left:60px;top:60px;animation:msOrb 1.1s ease-in-out 2}#msReveal.camera .weapon:before{content:"";position:absolute;width:26px;height:155px;background:linear-gradient(90deg,#28384a,#d6e4ef,#526a7c);left:78px;top:8px;border-radius:8px;transform-origin:50% 90%;animation:msHammer .8s ease-in 2}#msReveal.camera .weapon:after{content:"";position:absolute;width:100px;height:28px;background:#8da4b8;border:5px solid #dce8f0;border-radius:8px;left:38px;top:8px;animation:msHammer .8s ease-in 2}#msReveal.tv .weapon:before{content:"";position:absolute;width:190px;height:12px;left:-5px;top:85px;background:linear-gradient(90deg,transparent,#d8c5ff,#7e36ff,transparent);box-shadow:0 0 28px #9a5cff;transform:rotate(-35deg);animation:msSlash .65s ease-in-out 2}#msReveal.cinematic .card{animation:msShatter .5s 1.3s forwards}#msReveal .card{position:relative;z-index:2}#msReveal .crack{z-index:3}#msReveal .weapon{z-index:4}@keyframes msOrb{0%{transform:translate(-70px,55px) scale(.4) rotate(0)}50%{transform:translate(40px,-45px) scale(1.5) rotate(180deg)}100%{transform:translate(150px,35px) scale(.25) rotate(360deg)}}@keyframes msHammer{0%{transform:rotate(-75deg)}65%{transform:rotate(35deg)}100%{transform:rotate(0)}}@keyframes msSlash{0%{transform:translate(-120px,70px) rotate(-35deg) scaleX(.1)}100%{transform:translate(80px,-60px) rotate(-35deg) scaleX(1.5)}}@keyframes msShatter{to{opacity:.25;transform:scale(1.25) rotate(4deg);filter:blur(3px)}}@keyframes msSuck{50%{transform:scale(.8) rotate(10deg);filter:brightness(1.5)}}@keyframes msFlip{to{transform:rotateY(0)}}@media(max-width:520px){#msSkibidi .layout{grid-template-columns:1fr}#msSkibidi canvas{height:32vh}}';
 document.head.appendChild(style);
 const panel=document.createElement('section');panel.id='msSkibidi';panel.innerHTML='<div class="head"><h2>🚽 SKIBIDI TOILET · SUMMON</h2><button id="msClose">✕ ปิด</button></div><div id="msWallet" style="text-align:center;color:#ffe28a"></div><div class="layout"><canvas id="msPreview" width="520" height="420"></canvas><div class="info"><div id="msName"></div><div id="msTier"></div><div id="msRate"></div><div id="msOwned"></div><div class="note">ลากโมเดลเพื่อหมุน · แตะตัวละครเพื่อดูโมเดล 3D</div></div></div><div class="roster" id="msRoster"></div><div class="rates" id="msRates"></div><div class="actions"><button id="msOne">สุ่ม 1 ครั้ง · 50 ทราย</button><button id="msTen">สุ่ม 10 ครั้ง · 500 ทราย</button><button id="msArchive">▶ เล่นคัตซีน SSS ซ้ำ</button></div><div id="msStatus" style="text-align:center;color:#ffd978"></div><div class="note">ครั้งที่ 10 รับประกัน C ขึ้นไป · ตัวซ้ำ R +5 / C +10 / S +25 ทราย · SSS ซ้ำได้ดาวสูงสุด 5</div>';
 body.appendChild(panel);const rev=document.createElement('div');rev.id='msReveal';rev.innerHTML='<div class="toilet"></div><div class="card" id="msCard">???</div><div id="msSub">แตะเพื่อไปต่อ</div>';body.appendChild(rev);
 let selected=14,renderer=null,scene=null,camera=null,preview=null,raf=0,rot=0,drag=false,lastX=0;
 const canvas=panel.querySelector('#msPreview');
 try{renderer=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(520,420,false);scene=new T.Scene();camera=new T.PerspectiveCamera(35,520/420,.1,100);camera.position.set(7,5,11);camera.lookAt(0,3,0);scene.add(new T.HemisphereLight(0xdceeff,0x273043,1.8));const light=new T.DirectionalLight(0xffffff,2.2);light.position.set(5,10,8);scene.add(light);const floor=new T.Mesh(new T.CircleGeometry(4,48),new T.MeshStandardMaterial({color:0x18263a,metalness:.4,roughness:.6}));floor.rotation.x=-Math.PI/2;floor.position.y=-.1;scene.add(floor)}catch(e){renderer=null}
 function showModel(i){selected=i;if(preview)scene.remove(preview.g);preview=makeModel(i);scene.add(preview.g);rot=0;const q=tiers[i];panel.querySelector('#msName').textContent=q.m;panel.querySelector('#msName').style.color=q.c;panel.querySelector('#msTier').textContent=q.n+' RARITY';panel.querySelector('#msTier').style.color=q.c;panel.querySelector('#msRate').textContent='โอกาสออก '+q.rt+'%';panel.querySelector('#msOwned').textContent=S.own[i]?'ปลดล็อกแล้ว · '+(i>=22?(S.lv[i]||0)+'★':'มีในคลัง'):'ยังไม่ได้ปลดล็อก';panel.querySelectorAll('#msRoster button').forEach((b,k)=>b.style.borderColor=k+14===i?q.c:'#64748b')}
 function tick(){raf=requestAnimationFrame(tick);if(renderer&&scene){if(preview)preview.g.rotation.y=rot;renderer.render(scene,camera)}}
 function refreshWallet(){panel.querySelector('#msWallet').textContent='ทราย: '+(S.sand||0)+' · Scrap: '+S.scrap}
 function refresh(){refreshWallet();const roster=panel.querySelector('#msRoster');roster.innerHTML='';N.forEach((q,k)=>{const b=document.createElement('button');b.textContent=q[0];b.style.borderColor=tiers[k+14].c;b.onclick=()=>showModel(k+14);roster.appendChild(b)});panel.querySelector('#msRates').innerHTML=N.map((q,k)=>'<span style="color:'+tiers[k+14].c+'">'+q[0]+' · '+q[2]+'%</span>').join('');showModel(selected)}
 function open(){panel.style.display='block';refresh();if(!raf)tick()}
 function close(){panel.style.display='none';rev.style.display='none'}
 panel.querySelector('#msClose').onclick=close;panel.querySelector('#msOne').onclick=()=>roll(1);panel.querySelector('#msTen').onclick=()=>roll(10);
 canvas.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(drag){rot+=(e.clientX-lastX)*.012;lastX=e.clientX}});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointercancel',()=>drag=false);
 function showSSSCinematic(i,done,replay=false){
  const q=tiers[i],first=!replay&&!(S.sssSeen&&S.sssSeen[i]);
  if(first){S.sssSeen=S.sssSeen||{};S.sssSeen[i]=1;api.save()}
  const kind=i===22?'speaker':i===23?'camera':'tv';
  rev.className='sss '+kind;rev.style.display='flex';panel.style.display='none';
  rev.innerHTML='<div class="crack" id="msCrack"></div><div class="weapon"></div><div class="card" id="msCard"></div><div id="msSub"></div>';
  const card=rev.querySelector('#msCard'),sub=rev.querySelector('#msSub'),crack=rev.querySelector('#msCrack');
  card.textContent=q.m;card.style.borderColor=q.c;card.style.color=q.c;
  let phase='crack',taps=0,finished=false;
  sub.textContent=first?'แตะหน้าจอ 5 ครั้งเพื่อแตกร้าว!':'คัตซีน SSS · แตะเพื่อข้ามได้';
  const finish=()=>{if(finished)return;finished=true;rev.style.display='none';done&&done()};
  const play=()=>{phase='cinematic';rev.classList.add('cinematic');sub.textContent=first?'กำลังปลดปล่อยพลัง SSS…':'แตะเพื่อข้ามคัตซีน';setTimeout(()=>{if(finished)return;phase='done';sub.textContent='แตะเพื่อรับตัวละคร';},2300)};
  rev.onclick=()=>{if(phase==='crack'){taps++;crack.classList.add('on');crack.style.opacity=String(Math.min(1,taps/5));crack.style.transform='scale('+(.7+taps*.09)+')';sub.textContent='รอยร้าว '+taps+'/5';if(taps>=5)setTimeout(play,220);return}if(phase==='cinematic'){if(!first)finish();return}if(phase==='done')finish()};
  if(!first)play();
 }
 function revealResults(out){
  let n=0;
  function next(){
   if(n>=out.length){rev.style.display='none';panel.style.display='block';refresh();panel.querySelector('#msStatus').textContent='สุ่มสำเร็จ '+out.length+' ครั้ง';return}
   const o=out[n++],q=tiers[o.i];
   if(o.i>=22){showSSSCinematic(o.i,()=>setTimeout(next,180));return}
   panel.style.display='none';rev.className='';rev.style.display='flex';
   rev.innerHTML='<div class="toilet"></div><div class="card" id="msCard"></div><div id="msSub"></div>';
   const card=rev.querySelector('#msCard');card.textContent=q.m;card.style.borderColor=q.c;card.style.color=q.c;
   rev.querySelector('#msSub').textContent=o.result==='NEW'?'✨ ตัวละครใหม่!':o.result==='STAR'?'★ ได้ดาวสำรอง +1':'ซ้ำ · ได้ทราย +'+o.refund;
   rev.onclick=()=>{rev.style.display='none';setTimeout(next,180)};
  }
  next();
 }
 panel.querySelector('#msArchive').onclick=()=>{if(selected<22){panel.querySelector('#msStatus').textContent='เลือกตัวละคร SSS ก่อน';return}if(!S.own[selected]){panel.querySelector('#msStatus').textContent='ต้องปลดล็อกตัวละครก่อน';return}showSSSCinematic(selected,()=>{panel.style.display='block';refresh()},true)};
 function reveal(out){revealResults(out)}
 const nav=api.menu&&api.menu.nav;if(nav){const b=[...nav.querySelectorAll('button')].find(x=>x.textContent.includes('ตู้อีเวนต์'));if(b){b.innerHTML='🚽 SKIBIDI EVENT<small>กาชาตัวละคร · โมเดล 3D</small>';b.onclick=e=>{e.preventDefault();open()}}}
 // Enable the event-only Acid Striker telegraph; the main game's classic mode stays unchanged.
 api.skibidiAcidTelegraph=true;
 // Build a light sewer-tunnel arena only while a Skibidi event mode is active.
 let sewerStage=null;
 function buildSewerStage(){
  if(sewerStage)return sewerStage;
  const scene=api.gameState.scene;sewerStage=new T.Group();sewerStage.visible=false;scene.add(sewerStage);
  const steel=new T.MeshStandardMaterial({color:0x344653,metalness:.82,roughness:.32});
  const rust=new T.MeshStandardMaterial({color:0x633d32,metalness:.55,roughness:.55});
  const glow=new T.MeshStandardMaterial({color:0xff3434,emissive:0xff1616,emissiveIntensity:1.8});
  const dim=new T.MeshStandardMaterial({color:0x172630,metalness:.65,roughness:.7});
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;sewerStage.add(m);return m};
  const floor=new T.Mesh(new T.RingGeometry(24,39,96),new T.MeshStandardMaterial({color:0x24323b,metalness:.72,roughness:.8,transparent:true,opacity:.48}));floor.rotation.x=-Math.PI/2;floor.position.y=.035;sewerStage.add(floor);
  [7.5,10.5].forEach((y,k)=>add(new T.TorusGeometry(36,.28,10,96),k?rust:steel,0,y,0,Math.PI/2));
  add(new T.TorusGeometry(34,.16,8,96),steel,0,3.2,0,Math.PI/2);
  for(let k=0;k<24;k++){
   const a=k*Math.PI/12,x=Math.cos(a)*36,z=Math.sin(a)*36;
   add(new T.CylinderGeometry(.2,.25,10,8),k%3===0?rust:steel,x,5,z);
   add(new T.BoxGeometry(1.4,.16,.55),dim,x,10.9,z,0,-a,0);
   if(k%4===0){add(new T.SphereGeometry(.24,10,8),glow,x,9.6,z);const light=new T.PointLight(0xff3434,1.4,13);light.position.set(x,9.4,z);sewerStage.add(light)}
   const grate=add(new T.BoxGeometry(.16,.08,7),dim,Math.cos(a)*31,.08,Math.sin(a)*31,0,-a,0);
  }
  for(let k=0;k<8;k++){const a=k*Math.PI/4,x=Math.cos(a)*29,z=Math.sin(a)*29;add(new T.CylinderGeometry(.32,.32,14,12),steel,x,3.5,z,0,0,Math.PI/2)}
  return sewerStage;
 }
 api.onGameStart=(index,mode)=>{const g=buildSewerStage();g.visible=!!(mode&&/^Skibidi /.test(mode.n||''))};
 // Replace the arena enemies with recognizable fan-made Skibidi-style toilet silhouettes.
 api.setEnemyFactory((ty,original)=>{
  const e=original(ty),g=new T.Group(),parts=[],arms=[],legs=[];
  const bodyMat=c=>new T.MeshStandardMaterial({color:c,metalness:.22,roughness:.58});
  const add=(p,geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;p.add(m);parts.push(m);return m};
  const bowl=bodyMat(ty===3?0x8b1f27:ty===4?0x3b414a:0xd7dce0),rim=bodyMat(ty===3?0xff303d:0x8b9aa8),skin=bodyMat(ty===4?0xc3b3a0:0xb7a18e),dark=bodyMat(0x20232a),glow=bodyMat(ty===3?0xff2638:ty===4?0xff3030:0x65e6ff);
  add(g,new T.CylinderGeometry(1.15,1.35,1.15,24),bowl,0,0.7,0,1,1,.95);
  add(g,new T.TorusGeometry(1.1,.13,10,28),rim,0,1.3,0,1,1,.9);
  add(g,new T.CylinderGeometry(.68,.82,.28,24),dark,0,1.32,0,1,1,.95);
  const head=new T.Group();head.position.set(0,2.05,.12);g.add(head);
  add(head,new T.SphereGeometry(ty===4?1.05:.72,18,14),skin,0,.25,.1,1,1.08,.9);
  add(head,new T.BoxGeometry(ty===4?1.4:1,.18,.16),dark,0,.42,.72);
  add(head,new T.SphereGeometry(.1,10,8),glow,-.23,.43,.78);
  add(head,new T.SphereGeometry(.1,10,8),glow,.23,.43,.78);
  add(head,new T.BoxGeometry(.45,.12,.12),dark,0,.05,.83);
  if(ty===1){for(const side of [-1,1]){const a=new T.Group();a.position.set(side*1.1,1.55,0);g.add(a);arms.push(a);add(a,new T.TorusGeometry(.72,.12,8,24),rim,0,0,0,1,1,1);add(a,new T.CylinderGeometry(.12,.12,.35,12),glow,0,0,0)}}
  else if(ty===2){const rotor=new T.Group();rotor.position.set(0,4.2,0);g.add(rotor);for(let k=0;k<4;k++){const blade=add(rotor,new T.BoxGeometry(.18,.12,2.2),dark,0,0,0,1,1,1);blade.rotation.y=k*Math.PI/2}e.rotor=rotor}
  else if(ty===3){for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*1.1,1.8,0);g.add(arm);arms.push(arm);add(arm,new T.BoxGeometry(.35,1.4,.35),dark,0,-.55,0);add(arm,new T.ConeGeometry(.22,.8,8),glow,0,-1.4,.2)}}
  else if(ty===4){ // G-Toilet / Chief Scientist Mech boss silhouette
   add(g,new T.BoxGeometry(2.5,1.4,1.5),dark,0,2.2,-.65);
   for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*1.5,2.7,-.4);g.add(arm);arms.push(arm);add(arm,new T.BoxGeometry(.6,1.6,.7),rim,0,-.5,0);add(arm,new T.CylinderGeometry(.28,.28,1.4,12),glow,0,-1.5,.35)}
   for(let k=0;k<6;k++)add(g,new T.BoxGeometry(.18,.6,.18),glow,(k-2.5)*.38,3.1,-1.1);
  }
  if(ty!==1&&ty!==3&&ty!==4){for(const side of [-1,1]){const leg=new T.Group();leg.position.set(side*.55,.5,0);g.add(leg);legs.push(leg);add(leg,new T.BoxGeometry(.35,.9,.4),dark,0,-.25,0)}}
  while(arms.length<2){const a=new T.Group();a.position.set(arms.length?1.15:-1.15,1.9,0);g.add(a);add(a,new T.BoxGeometry(.38,1.2,.42),rim,0,-.5,0);arms.push(a)}
  while(legs.length<2){const l=new T.Group();l.position.set(legs.length?.5:-.5,.45,0);g.add(l);add(l,new T.BoxGeometry(.38,.8,.48),dark,0,-.2,0);legs.push(l)}
  if(ty===4)g.scale.setScalar(2.3);else if(ty===2)g.scale.setScalar(1.2);else g.scale.setScalar(ty===1?1.25:1);
  e.g=g;e.parts=parts;e.arms=arms;e.legs=legs;e.tail=null;e.cry=null;e.ph=0;
  e.bossName=ty===4?(api.gameState.mode&&api.gameState.mode.n==='Skibidi Very Hard'?'G-Toilet':'Chief Scientist Mech'):e.bossName;
  e.bossColor=ty===4?0xff3030:e.bossColor;
  e.bossReward=ty===4?100:0;
  return e;
 });
 // Event rewards: hard 15 waves = 500 sand; very hard 30 waves = 1000 sand.
 if(api.modes[4])Object.assign(api.modes[4],{n:'Skibidi Hard',win:15,sand:500,first:0});
 if(api.modes[5])Object.assign(api.modes[5],{n:'Skibidi Very Hard',win:30,sand:1000,first:0});
 refresh();api.notify('ติดตั้ง Skibidi Update 1.4.0 · กาชาและโมเดล 3D พร้อม');
}