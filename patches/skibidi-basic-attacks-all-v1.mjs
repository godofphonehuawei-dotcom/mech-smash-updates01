export default function(api){
  const FIRST=25,LAST=36,active=new Map();
  const colors=[0xdce7f0,0xff3948,0x55aaff,0xff3948,0x45cfff,0x45cfff,0xff3948,0xb050ff,0xff3948,0x39bfff,0xb050ff];
  const clamp=v=>Math.max(0,Math.min(1,v));
  function damage(i,p){const w=api.weapons[i],t=api.tiers[i];return (w.dmg||1)*t.d*(p.od>0?2:1)*(p.rage>0?2.2:1)*(p.form>0?1.8:1)}
  function visibleArm(m){const v=m&&m.skv;return v?.rig?.armR||v?.bones?.find(b=>b.role==='armR')?.o||null}
  function attachWeapon(q){
    if(q.i<33||q.i>35)return;const arm=visibleArm(q.m);if(!arm||q.weapon)return;
    const T=q.T,g=new T.Group();g.name='mech_basic_'+q.i;g.position.set(0,-.92,.34);arm.add(g);q.weapon=g;
    const mat=c=>new T.MeshStandardMaterial({color:c,metalness:.72,roughness:.28});
    const box=(w,h,d,c,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));o.position.set(x,y,z);g.add(o)};
    if(q.i===33){box(.58,.82,.66,0x303944,0,-.18,.02);const barrel=new T.Mesh(new T.CylinderGeometry(.18,.22,1.05,12),mat(0x7d8999));barrel.rotation.x=Math.PI/2;barrel.position.set(0,-.28,.55);g.add(barrel);const muzzle=new T.Mesh(new T.TorusGeometry(.19,.045,8,20),new T.MeshBasicMaterial({color:0xff4055}));muzzle.position.set(0,-.28,1.08);g.add(muzzle)}else if(q.i===34){box(.22,1.45,.24,0x596575,0,-.5,0);box(1.05,.72,.62,0x9aa8b8,.12,-1.42,0);box(.9,.13,.68,0x27313e,.12,-1.0,.02);box(.12,.12,.12,0x38cfff,.12,-1.42,.35)}
    else if(q.i===35)for(let n=-1;n<=1;n++){const b=new T.Mesh(new T.ConeGeometry(.105,.85,6),mat(0xd7dce5));b.position.set(n*.2,-.52,.35);b.rotation.x=-Math.PI/2;g.add(b)}
  }
  function begin(ctx){
    const i=ctx.TI;if(i<FIRST||i>=LAST)return false;const m=ctx.mech,v=m&&m.skv,hasVisibleArm=!!(v&&(v.rig?.armR||v.bones?.some(b=>b.role==='armR')));if(!m?.armR||!m?.armL||!hasVisibleArm)return false;
    const now=performance.now()/1000,old=active.get(i);if(old&&old.until>now)return true;
    const duration=i===33?1.42:i===34?.78:i===35?.9:.62,q={i,m,T:ctx.TH(),start:now,until:now+duration,done:false,fired:false,weapon:null};active.set(i,q);attachWeapon(q);
    if(i===33)api.notify('ยกแขนเล็งปืนใหญ่ที่ติดตั้งบนแขน · ชาร์จ 1 วินาที');return true;
  }
  function update(){
    const now=performance.now()/1000;
    for(const [i,q] of active){
      const m=q.m,elapsed=now-q.start,k=clamp(elapsed/(q.until-q.start)),swing=Math.sin(Math.PI*k);if(!m?.skv||(!m.skv.rig?.armR&&!m.skv.bones?.some(b=>b.role==='armR'))){active.delete(i);continue}
      if(!m||!m.armR){active.delete(i);continue}
      attachWeapon(q);
      m.armR.rotation.x=-.6-(i===33?1.05:1.45)*swing;m.armR.rotation.z=(i===33?-.16:i===34?-.2:i===35?.22:0)*swing;
      if(m.armL)m.armL.rotation.x=-.3-.22*swing;if(m.torso)m.torso.rotation.x=-.08*swing;
      const p=api.gameState.player,face=p.face,fx=Math.sin(face),fz=Math.cos(face),d=damage(i,p);
      if(i===33&&!q.fired&&elapsed>=1){q.fired=true;api.projectile(p.x+fx*2.3,p.z+fz*2.3,face,36,1.15,1.15,d,20,0xff4655,{y:2.7,trail:true});api.notify('ปืนใหญ่ที่แขนยิงหนึ่งนัด!')}
      if(!q.done&&elapsed>=(i===33?1.01:.46)){
        q.done=true;
        if(i===33){}
        else if(i===34)api.strike(5.2,d,26,-.05,0x42bfff);
        else if(i===35){api.strike(4.2,d*.42,13,-.25,0xb050ff);setTimeout(()=>api.strike(4.8,d*.58,16,-.25,0xdfe3ea),170)}
        else if(i===29||i===28)api.projectile(p.x+fx*1.8,p.z+fz*1.8,face,28,.9,1,d,12,0x43bfff,{y:2.5});
        else if(i===27||i===31){api.strike(4.5,d,14,-.1,0xff3b48);api.ring(p.x+fx*3,p.z+fz*3,2.4,0xff3b48)}
        else if(i===26||i===30){api.strike(4.2,d,13,-.15,0xff3948);api.ring(p.x+fx*2.8,p.z+fz*2.8,2,0xff3948)}
        else if(i===32)api.strike(4.8,d,16,-.1,0xb050ff);
        else api.strike(3.8,d,10,-.2,colors[i-FIRST]);
      }
      if(elapsed>=q.until){m.armR.rotation.x=-.6;m.armR.rotation.z=0;if(m.armL)m.armL.rotation.x=-.3;if(m.torso)m.torso.rotation.x=0;active.delete(i)}
    }
  }
  api.addBasicAttackHook(begin);api.addFrameHook(update);api.notify('โหลดท่าโจมตี Skibidi R–SSS แล้ว');
}