export default function(api){
 const FIRST=25,LAST=36,active=new Map(),clamp=v=>Math.max(0,Math.min(1,v));
 const baseDmg=(i,p)=>((api.weapons[i]&&api.weapons[i].dmg)||1)*((api.tiers[i]&&api.tiers[i].d)||1)*(p.od>0?2:1)*(p.rage>0?2.2:1)*(p.form>0?1.8:1);
 function mat(T,c,em=0){return new T.MeshStandardMaterial({color:c,emissive:em,metalness:.72,roughness:.25})}
 function addArmGun(m,T,name,color){
  const key='_msGun_'+name;if(m[key])return;
  const arm=name==='left'?m.armL:m.armR,g=new T.Group();g.name='skibidi_'+name+'_arm_cannon';g.position.set(0,-1.12,.28);arm.add(g);
  const steel=mat(T,0x8795a7),dark=mat(T,0x202a38),glow=new T.MeshBasicMaterial({color});
  const box=(w,h,d,ma,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),ma);o.position.set(x,y,z);g.add(o)};
  box(.58,.48,.55,dark,0,0,0);box(.22,.22,1.1,steel,0,-.02,.58);
  const barrel=new T.Mesh(new T.CylinderGeometry(.105,.14,.95,12),steel);barrel.rotation.x=Math.PI/2;barrel.position.set(0,-.02,.88);g.add(barrel);
  const ring=new T.Mesh(new T.TorusGeometry(.15,.035,8,18),glow);ring.position.set(0,-.02,1.38);g.add(ring);
  box(.14,.45,.18,dark,0,-.4,-.08);m[key]=g;
 }
 function addSSSWeapon(m,i,T){
  if(m._msSssWeapon)return;
  const g=new T.Group();g.name='sss_signature_weapon';m.armR.add(g);m._msSssWeapon=g;
  const steel=mat(T,0x9ba9ba),dark=mat(T,0x28313d),red=new T.MeshBasicMaterial({color:0xff3448});
  const box=(w,h,d,ma,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),ma);o.position.set(x,y,z);g.add(o)};
  if(i===33){
   box(.6,.7,.62,dark,0,-.18,.02);
   const b=new T.Mesh(new T.CylinderGeometry(.17,.2,1.1,12),steel);b.rotation.x=Math.PI/2;b.position.set(0,-.24,.62);g.add(b);
   const r=new T.Mesh(new T.TorusGeometry(.18,.04,8,20),red);r.position.set(0,-.24,1.17);g.add(r);
  }else if(i===34){
   const h=new T.Group();h.position.set(0,-.7,.25);g.add(h);
   const shaft=new T.Mesh(new T.CylinderGeometry(.07,.09,1.35,10),steel);shaft.position.y=-.35;h.add(shaft);
   box(.95,.55,.55,steel,0,-1.12,.12);box(.78,.1,.58,dark,0,-.82,.12);
  }else{
   for(let n=-1;n<=1;n++){const claw=new T.Mesh(new T.ConeGeometry(.1,.82,7),steel);claw.position.set(n*.22,-.48,.34);claw.rotation.x=-Math.PI/2;g.add(claw)}
  }
 }
 function start(ctx){
  const i=ctx.TI,m=ctx.mech;if(i<FIRST||i>=LAST||!m||!m.armR||!m.armL||!m.g)return false;
  const now=performance.now()/1000,old=active.get(i);if(old&&old.until>now)return true;
  const T=ctx.TH(),duration=({25:.62,26:.88,27:.95,28:1.05,29:1.12,30:1.35,31:1.42,32:1.05,33:1.55,34:.95,35:1.05})[i]||.8;
  if(i===29)addArmGun(m,T,'right',0x55cfff);
  if(i===31)addArmGun(m,T,'right',0xff3448);
  if(i===33||i===34||i===35)addSSSWeapon(m,i,T);
  const fx=new T.Group();fx.name='skibidi_attack_effects';m.g.add(fx);
  active.set(i,{i,m,T,fx,start:now,until:now+duration,fired:0,hit1:0,hit2:0});
  return true;
 }
 function update(){
  const now=performance.now()/1000;
  for(const [i,q] of active){
   const m=q.m,T=q.T,e=now-q.start,k=clamp(e/(q.until-q.start)),s=Math.sin(Math.PI*k),p=api.gameState.player,face=p.face,fx=Math.sin(face),fz=Math.cos(face),d=baseDmg(i,p);
   if(!m||!m.armR||!m.g){active.delete(i);continue}
   // Each character has its own readable attack choreography, not a shared arm raise.
   m.armR.rotation.x=-.6;m.armL.rotation.x=-.3;m.armR.rotation.z=0;m.armL.rotation.z=0;m.torso.rotation.x=0;m.torso.rotation.y=0;
   if(i===25){ // Camera Man: quick two-handed camera-flash jab
    const a=clamp(e/.16),b=clamp((e-.16)/.24);m.armR.rotation.x=-.6-1.55*a+1.1*b;m.armL.rotation.x=-.3-.75*s;m.torso.rotation.x=-.2*s;
    if(e>.14&&e<.42){q.fx.visible=true;q.fx.rotation.y=face;ringFx(q,0xefffff,3.5+e*8,.8);if(!q.hit1){q.hit1=1;api.strike(3.6,d,12,.05,0xeaf7ff)}}
   }else if(i===26){ // Speaker Man: cross-arm sonic clap
    m.armR.rotation.x=-.6-1.05*s;m.armL.rotation.x=-.3-1.05*s;m.armR.rotation.z=-.35*s;m.armL.rotation.z=.35*s;m.torso.rotation.x=-.12*s;
    if(e>.28&&e<.7){q.fx.visible=true;if(!q.hit1){q.hit1=1;api.strike(5.2,d*1.15,18,-.05,0x66dfff)}sonic(q,0x66dfff,5+e*9)}
   }else if(i===27){ // TV Man: screen opens wide, red screen pulse
    m.armR.rotation.x=-.6-1.15*s;m.armL.rotation.x=-.3-1.15*s;m.armR.rotation.z=-.7*s;m.armL.rotation.z=.7*s;m.torso.rotation.x=-.08*s;
    if(e>.35&&e<.72){q.fx.visible=true;if(!q.hit1){q.hit1=1;api.strike(6.2,d*1.2,10,-.1,0xff344f);for(const en of api.gameState.enemies){if(!en.dead&&Math.hypot(en.g.position.x-p.x,en.g.position.z-p.z)<7)en.stun=Math.max(en.stun||0,.65)}}screenPulse(q,0xff2448)}
   }else if(i===28){ // Big Speaker: rotating double sonic sweep
    m.armR.rotation.x=-.6-1.25*s;m.armL.rotation.x=-.3-1.25*s;m.armR.rotation.z=-1.1*s;m.armL.rotation.z=1.1*s;m.torso.rotation.y=.55*s;
    if(e>.22&&e<.82){q.fx.visible=true;sonic(q,0x43cfff,6+e*8);if(e>.35&&!q.hit1){q.hit1=1;api.strike(6.5,d*1.1,20,-.2,0x43cfff)}}
   }else if(i===29){ // Large Cameraman: raise mounted arm cannon and burst fire
    addArmGun(m,T,'right',0x55cfff);m.armR.rotation.x=-.6-1.28*s;m.armL.rotation.x=-.3-.15*s;m.torso.rotation.x=-.08*s;
    if(e>.48&&e<.9){q.fx.visible=true;if(!q.fired){q.fired=1;for(let n=-1;n<=1;n++)api.projectile(p.x+fx*2,p.z+fz*2,face+n*.075,31,1,.85,d*.58,15,0x55cfff,{y:2.45,trail:true})}}
   }else if(i===30){ // Titan Cameraman S: core charge, forward energy cannon
    m.armR.rotation.x=-.6-1.15*s;m.armL.rotation.x=-.3-1.15*s;m.torso.rotation.x=-.16*s;
    if(e>.35&&e<.95){q.fx.visible=true;coreCharge(q,0x42eaff);if(!q.fired&&e>.78){q.fired=1;api.projectile(p.x+fx*2.5,p.z+fz*2.5,face,38,1.15,1.05,d*1.65,21,0x42eaff,{y:2.7,trail:true})}}
   }else if(i===31){ // Titan Speakerman S: one-second arm raise then fire arm-mounted cannon
    addArmGun(m,T,'right',0xff3448);m.armR.rotation.x=-.6-1.45*clamp(e/1.02);m.armR.rotation.z=-.12*clamp(e/1.02);m.armL.rotation.x=-.3-.2*s;m.torso.rotation.x=-.1*s;
    if(e>.72&&e<1.25){q.fx.visible=true;coreCharge(q,0xff3448)}
    if(!q.fired&&e>=1.02){q.fired=1;for(let n=-1;n<=1;n++)api.projectile(p.x+fx*2.4,p.z+fz*2.4,face+n*.055,35,1,.9,d*.72,18,0xff3448,{y:2.7,trail:true});api.notify('Titan Speakerman S: ปืนที่แขนยิงแล้ว')}
   }else if(i===32){ // Titan TV: screen glare followed by a diagonal energy slash
    m.armR.rotation.x=-.6-1.45*s;m.armL.rotation.x=-.3-.55*s;m.armR.rotation.z=-.85*s;m.torso.rotation.y=-.25*s;
    if(e>.36&&e<.82){q.fx.visible=true;screenPulse(q,0xb54cff);if(!q.hit1){q.hit1=1;api.strike(6.8,d*1.35,18,-.05,0xb54cff)}}
   }else if(i===33){ // SSS Speakerman: charge for one second, then dual cannon shots
    m.armR.rotation.x=-.6-1.5*clamp(e/1.02);m.armL.rotation.x=-.3-1.35*clamp(e/1.02);m.armR.rotation.z=-.12;m.armL.rotation.z=.12;m.torso.rotation.x=-.12*s;
    if(e>.68&&e<1.25){q.fx.visible=true;coreCharge(q,0xff3448)}
    if(!q.fired&&e>=1.02){q.fired=1;for(const side of[-1,1])api.projectile(p.x+fx*2.4+side*.7,p.z+fz*2.4,face+side*.035,38,1.05,1,d,20,0xff3448,{y:2.75,trail:true});api.notify('Titan Speakerman Upgrade: ยิงปืนคู่จากแขน!')}
   }else if(i===34){ // SSS Cameraman: overhead hammer wind-up, then heavy ground slam
    m.armR.rotation.x=-.6-2.35*clamp(e/.48);m.armL.rotation.x=-.3-.55*s;m.torso.rotation.x=-.2*s;
    if(e>.38&&e<.78){q.fx.visible=true;hammerArc(q,0x4dbbff)}
    if(!q.hit1&&e>=.53){q.hit1=1;api.strike(7.2,d,26,-.2,0x4dbbff);groundSlam(q,0x4dbbff)}
   }else if(i===35){ // Cinema Man: forward punch, then claw slash / pierce
    if(e<.42){m.armR.rotation.x=-.6-1.8*clamp(e/.22);m.armL.rotation.x=-.3-.2*s;m.torso.rotation.x=-.16*s;if(e>.18&&!q.hit1){q.hit1=1;api.strike(4.4,d,13,-.1,0xe5e9f2);punchFlash(q,0xe5e9f2)}}
    else{const z=clamp((e-.42)/.34);m.armR.rotation.x=-.6-1.7*(1-z);m.armR.rotation.z=-.95*Math.sin(Math.PI*z);m.armL.rotation.x=-.3-.9*Math.sin(Math.PI*z);m.torso.rotation.y=.28*Math.sin(Math.PI*z);if(e>.52&&e<.92){q.fx.visible=true;clawSlash(q,0xb54cff)}if(!q.hit2&&e>=.66){q.hit2=1;api.strike(5.1,d,17,-.15,0xb54cff);api.strike(5.1,d,17,-.15,0xb54cff)}}
   }
   if(e>=q.until){m.armR.rotation.x=-.6;m.armL.rotation.x=-.3;m.armR.rotation.z=0;m.armL.rotation.z=0;m.torso.rotation.x=0;m.torso.rotation.y=0;m.g.remove(q.fx);active.delete(i)}
  }
 }
 function ringFx(q,color,r,op){const T=q.T,m=new T.Mesh(new T.TorusGeometry(r,.07,8,28),new T.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false}));m.position.set(0,2.1,1.2);m.rotation.x=.25;q.fx.add(m)}
 function sonic(q,color,r){const T=q.T;for(let j=0;j<2;j++){const m=new T.Mesh(new T.TorusGeometry(r+j*1.2,.055,8,32),new T.MeshBasicMaterial({color,transparent:true,opacity:.7,depthWrite:false}));m.position.set(0,2.25,1.05);m.rotation.x=Math.PI/2;q.fx.add(m)}}
 function screenPulse(q,color){if(q.fx.userData.screen)return;q.fx.userData.screen=1;const T=q.T;const m=new T.Mesh(new T.PlaneGeometry(1.8,1.25),new T.MeshBasicMaterial({color,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}));m.position.set(0,2.45,1.15);q.fx.add(m);const r=new T.Mesh(new T.TorusGeometry(1.25,.07,8,24),new T.MeshBasicMaterial({color,transparent:true,opacity:.75,depthWrite:false}));r.position.set(0,2.45,1.12);q.fx.add(r)}
 function coreCharge(q,color){if(q.fx.userData.core)return;q.fx.userData.core=1;const T=q.T;const a=new T.Mesh(new T.TorusGeometry(.55,.075,8,24),new T.MeshBasicMaterial({color,transparent:true,opacity:.9}));a.position.set(0,1.75,1.05);q.fx.add(a);const b=new T.Mesh(new T.SphereGeometry(.27,16,12),new T.MeshBasicMaterial({color,transparent:true,opacity:.65}));b.position.set(0,1.75,1.05);q.fx.add(b)}
 function hammerArc(q,color){if(q.fx.userData.hammer)return;q.fx.userData.hammer=1;const T=q.T;const m=new T.Mesh(new T.TorusGeometry(1.4,.1,8,30,Math.PI*1.4),new T.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.position.set(0,2.2,1.2);m.rotation.y=.5;q.fx.add(m)}
 function groundSlam(q,color){if(q.fx.userData.slam)return;q.fx.userData.slam=1;const T=q.T;for(let j=0;j<3;j++){const m=new T.Mesh(new T.TorusGeometry(2+j*1.5,.09,8,32),new T.MeshBasicMaterial({color,transparent:true,opacity:.75-j*.15,depthWrite:false}));m.rotation.x=Math.PI/2;m.position.set(0,.18+j*.015,0);q.fx.add(m)}}
 function punchFlash(q,color){if(q.fx.userData.punch)return;q.fx.userData.punch=1;const T=q.T;const m=new T.Mesh(new T.SphereGeometry(.45,12,10),new T.MeshBasicMaterial({color,transparent:true,opacity:.8}));m.position.set(0,2.1,1.3);q.fx.add(m)}
 function clawSlash(q,color){if(q.fx.userData.claw)return;q.fx.userData.claw=1;const T=q.T;for(let j=0;j<3;j++){const m=new T.Mesh(new T.TorusGeometry(1.2+j*.28,.055,7,24,Math.PI*.75),new T.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.position.set(0,2.15,1.2);m.rotation.z=-.7+j*.3;q.fx.add(m)}}
 api.addBasicAttackHook(start);api.addFrameHook(update);api.notify('โหลดท่าโจมตีเฉพาะตัว Skibidi R–SSS แล้ว');
}