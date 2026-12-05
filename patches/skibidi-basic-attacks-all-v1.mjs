export default function(api){
  const BASE=25,END=36,active=new Map();
  const colors=[0xdce7f0,0xff3948,0x55aaff,0xff3948,0x45cfff,0x45cfff,0xff3948,0xb050ff,0xff3948,0x39bfff,0xb050ff];
  const clamp=v=>Math.max(0,Math.min(1,v));
  function damage(i,p){const w=api.weapons[i],t=api.tiers[i];return (w.dmg||1)*t.d*(p.od>0?2:1)*(p.rage>0?2.2:1)*(p.form>0?1.8:1)}
  function weapon(ctx,kind){
    const m=ctx.mech;if(!m||!m.armR)return;const T=ctx.TH(),g=new T.Group();g.name='basic_'+kind;g.position.set(0,-1.85,.42);m.armR.add(g);
    const mat=c=>new T.MeshStandardMaterial({color:c,metalness:.65,roughness:.32});
    const box=(w,h,d,c,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));o.position.set(x,y,z);g.add(o)};
    if(kind==='hammer'){box(.28,1.6,.3,0x657080,0,-.55,0);box(1.05,.85,.72,0x9aa8bb,.15,-1.45,0);box(.9,.18,.78,0x303946,.15,-1.0,.02);box(.1,.1,.1,0x36bfff,.15,-1.45,.4)}
    if(kind==='claw')for(let i=-1;i<=1;i++){const o=new T.Mesh(new T.ConeGeometry(.12,.95,5),mat(0xc6cbd6));o.position.set(i*.22,-.55,.42);o.rotation.x=-Math.PI/2;g.add(o)}
    if(kind==='gun'){box(.62,1.05,.62,0x303944,0,-.45,.08);const b=new T.Mesh(new T.CylinderGeometry(.18,.22,1.25,12),mat(0x606c7c));b.rotation.x=Math.PI/2;b.position.set(0,-1.1,.25);g.add(b)}
  }
  function begin(ctx){
    const i=ctx.TI;if(i<BASE||i>=END)return false;const m=ctx.mech,p=ctx.player;if(!m||!m.armR||!m.armL)return false;
    const now=performance.now()/1000,old=active.get(i);if(old&&old.until>now)return true;
    const duration=i===33?1.45:i===35?.82:i===34?.72:.58,q={i,m,start:now,until:now+duration,done:false,fired:false};active.set(i,q);
    if(i===33){weapon(ctx,'gun');api.notify('เล็งปืนที่ติดแขน · ชาร์จ 1 วินาที')}
    if(i===34)weapon(ctx,'hammer');if(i===35)weapon(ctx,'claw');return true;
  }
  function update(){
    const now=performance.now()/1000;
    for(const [i,q] of active){
      const m=q.m,elapsed=now-q.start,k=clamp(elapsed/(q.until-q.start)),swing=Math.sin(Math.PI*k);
      if(!m||!m.armR){active.delete(i);continue}
      m.armR.rotation.x=-.6-1.35*swing;m.armR.rotation.z=(i===33?-.12:i===34?-.18:i===35?.2:0)*swing;
      if(m.armL)m.armL.rotation.x=-.3-.25*swing;if(m.torso)m.torso.rotation.x=-.08*swing;
      const p=api.gameState.player,face=p.face,fx=Math.sin(face),d=damage(i,p);
      if(i===33&&!q.fired&&elapsed>=1){q.fired=true;api.projectile(p.x+fx*2.1,p.z+Math.cos(face)*2.1,face,34,1.25,1.2,d,18,0xff4655,{y:2.55,trail:true});api.notify('ปืนแขนยิงกระสุน 1 นัด!')}
      if(!q.done&&elapsed>=(i===33?1.01:.43)){
        q.done=true;
        if(i===33){}
        else if(i===35){api.strike(4.4,d*.42,12,-.25,0xb050ff);api.strike(4.8,d*.58,16,-.25,0xdfe3ea)}
        else if(i===34)api.strike(5,d,25,-.05,0x42bfff);
        else if(i===29||i===28)api.projectile(p.x+fx*1.8,p.z+Math.cos(face)*1.8,face,28,.9,1,d,12,0x43bfff,{y:2.5});
        else if(i===27||i===31){api.strike(4.5,d,14,-.1,0xff3b48);api.ring(p.x+fx*3,p.z+Math.cos(face)*3,2.4,0xff3b48)}
        else if(i===26||i===30){api.strike(4.2,d,13,-.15,0xff3948);api.ring(p.x+fx*2.8,p.z+Math.cos(face)*2.8,2,0xff3948)}
        else if(i===32)api.strike(4.8,d,16,-.1,0xb050ff);
        else api.strike(3.8,d,10,-.2,colors[i-BASE]);
      }
      if(elapsed>=q.until){m.armR.rotation.x=-.6;m.armR.rotation.z=0;if(m.armL)m.armL.rotation.x=-.3;if(m.torso)m.torso.rotation.x=0;active.delete(i)}
    }
  }
  api.addBasicAttackHook(begin);api.addFrameHook(update);api.notify('ติดตั้งท่าโจมตีปกติ Skibidi R–SSS แล้ว');
}