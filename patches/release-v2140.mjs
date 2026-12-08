/* Hyper UTS tab for the EVO viewer (v21.4.0). No-op when index.html already has it built in. */
export default async function(api){
if(window.__MS_HUTS_V2140__||window.__MS_HUTS_BUILTIN__)return;
const T=window.THREE;if(!T)return;
window.__MS_HUTS_V2140__=true;
const HS=6.8,KS=HS/8.65;
/* sky + city backdrop for the Hyper UTS tab */
function makeCityBG(w,h){
  const sc=1.5,cw=Math.round(w*sc),ch=Math.round(h*sc),k=document.createElement('canvas');k.width=cw;k.height=ch;const g=k.getContext('2d');
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const sky=g.createLinearGradient(0,0,0,ch*.78);
  sky.addColorStop(0,'#17275a');sky.addColorStop(.45,'#4a63ad');sky.addColorStop(.8,'#e58f84');sky.addColorStop(1,'#ffd3a1');
  g.fillStyle=sky;g.fillRect(0,0,cw,ch);
  const gl=g.createRadialGradient(cw*.7,ch*.7,0,cw*.7,ch*.7,cw*.6);gl.addColorStop(0,'rgba(255,220,160,.55)');gl.addColorStop(1,'rgba(255,200,150,0)');
  g.fillStyle=gl;g.fillRect(0,0,cw,ch);
  g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<50;i++){g.fillRect(rnd()*cw,rnd()*ch*.4,1.4,1.4)}
  const layer=(base,minH,maxH,minW,maxW,col,win)=>{
    let x=-10;while(x<cw){const bw=minW+rnd()*(maxW-minW),bh=minH+rnd()*(maxH-minH);
      g.fillStyle=col;g.fillRect(x,base-bh,bw,ch);
      if(rnd()<.35){g.fillRect(x+bw*.45,base-bh-bh*.12,2,bh*.12)}
      if(win){for(let wy=base-bh+8;wy<base-4;wy+=9){for(let wx=x+4;wx<x+bw-5;wx+=8){if(rnd()<.28){g.fillStyle=rnd()<.7?'rgba(255,214,130,.85)':'rgba(255,160,110,.8)';g.fillRect(wx,wy,3,4)}}}g.fillStyle=col}
      x+=bw+rnd()*3}};
  layer(ch*.84,ch*.10,ch*.30,cw*.05,cw*.10,'#5b6a9c',false);
  layer(ch*.88,ch*.08,ch*.34,cw*.05,cw*.11,'#303a6c',true);
  layer(ch*.94,ch*.05,ch*.26,cw*.06,cw*.13,'#161a38',true);
  const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;return t}
/* ---- HYPER UTS (tab 2): ported from the standalone model ---- */
function buildHUTS(){
const out=new T.Group();out.name='huts_root';
const KK=KS;
out.add(new T.HemisphereLight(0x9aa8dc,0x241e2e,.75));
const hk=new T.DirectionalLight(0xffe0d4,1.0);hk.position.set(5*KK,10*KK,8*KK);out.add(hk);
const hr=new T.DirectionalLight(0xff3a24,1.6);hr.position.set(-6*KK,4*KK,-5*KK);out.add(hr);
const coreL=new T.PointLight(0xff2e14,1.6,9*KK*1.5);out.add(coreL);
/* ---------- materials & textures ---------- */
const M=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const blk=M(0x111116,.65,.38),blk2=M(0x22222b,.55,.48),jk=M(0x82262e,.06,.82),jk2=M(0x58161c,.10,.85),
      pant=M(0x202028,.22,.54),metal=M(0x70727c,.85,.32),white=M(0xe4e4ea,.1,.65),armor=M(0x15151c,.72,.35);

const GM=new T.MeshBasicMaterial({color:0xff2810,toneMapped:false}),
      GC=new T.MeshBasicMaterial({color:0xff9a44,toneMapped:false}),
      ARC=new T.MeshBasicMaterial({color:0xff2014,toneMapped:false});

const dtex=(()=>{
  const k=document.createElement('canvas');k.width=k.height=64;
  const g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'#ffcc55');r.addColorStop(.45,'#ff6614');r.addColorStop(.82,'#dd1e06');r.addColorStop(1,'#880802');
  g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(k);
})();
const DM=new T.MeshBasicMaterial({map:dtex,toneMapped:false});

const mkTex=(c0,c1,c2)=>{
  const k=document.createElement('canvas');k.width=k.height=64;
  const g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,c0);r.addColorStop(.35,c1);r.addColorStop(1,c2);
  g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(k);
};
const tex=mkTex('rgba(255,140,45,.95)','rgba(255,40,12,.68)','rgba(220,10,0,0)');
const flameTex=mkTex('rgba(255,190,95,1)','rgba(255,50,12,.82)','rgba(200,8,0,0)');
const smk=mkTex('rgba(165,172,205,.38)','rgba(120,128,162,.18)','rgba(90,98,130,0)');

const G=()=>new T.Group();
const bx=(p,w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x||0,y||0,z||0);p.add(o);return o};
const cyl=(p,a,b,h,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,22),m);o.position.set(x||0,y||0,z||0);p.add(o);return o};
const ell=(p,sx,sy,sz,m,x,y,z)=>{const o=new T.Mesh(new T.SphereGeometry(1,24,16),m);o.scale.set(sx,sy,sz);o.position.set(x||0,y||0,z||0);p.add(o);return o};
function tb(p,w1,w2,h,d1,d2,m,x,y,z){
  const g=new T.BoxGeometry(1,h,1),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const t=a.getY(i)>0;a.setX(i,a.getX(i)*(t?w1:w2));a.setZ(i,a.getZ(i)*(t?d1:d2))}
  g.computeVertexNormals();const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);p.add(o);return o;
}
function rod(p,a,b,r,m){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=d.length();
  const o=new T.Mesh(new T.CylinderGeometry(r,r,L,7),m);
  o.position.copy(A).addScaledVector(d,.5);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  p.add(o);return o;
}

const sprites=[];
function glow(p,x,y,z,s,a,t=tex){
  const o=new T.Sprite(new T.SpriteMaterial({map:t,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:a}));
  o.scale.set(s,s,1);o.position.set(x,y,z);o.userData.a=a;p.add(o);sprites.push(o);return o;
}

function woofer(p,x,y,z,r,rimOn=true){
  const g=G();g.position.set(x,y,z);p.add(g);
  if(rimOn)g.add(new T.Mesh(new T.TorusGeometry(r,r*.07,8,26),blk));
  const d=new T.Mesh(new T.CircleGeometry(r*.95,28),DM);d.position.z=.015;g.add(d);
  glow(g,0,0,.14,r*2.8,.28);
  return g;
}

/* dynamic lightning arcs */
const arcs=[];
function makeArc(p,p0,p1,segs=6,amp=.16){
  const pts=[];for(let i=0;i<=segs;i++)pts.push(new T.Vector3());
  const geo=new T.BufferGeometry().setFromPoints(pts);
  const line=new T.Line(geo,ARC);
  p.add(line);
  arcs.push({line,p0:new T.Vector3(...p0),p1:new T.Vector3(...p1),segs,amp});
}

/* ---------- MODEL: HYPER UTS (Matched to Reference Images) ---------- */
const root=G();
const body=G();root.add(body); /* pelvis */

/* pelvis + belt */
tb(body,1.52,1.34,.70,.98,.90,pant,0,-.08,0);
cyl(body,.80,.84,.25,blk2,0,.32,0).scale.z=.76;
bx(body,.36,.20,.12,metal,0,.32,.66);
bx(body,.20,.11,.14,GM,0,.32,.68);

/* torso & tailored red jacket with organic rounded shoulders, tapered waist & V-shaped front hem */
const torso=G();torso.position.y=1.24;body.add(torso);
tb(torso,2.24,1.68,1.98,1.18,.98,jk,0,.04,0);
ell(torso,1.42,.44,.64,jk,0,.92,-.02);
tb(torso,2.10,1.88,.42,1.20,1.08,jk2,0,.90,0);
/* flared jacket skirt + center V-tail hem */
tb(torso,1.66,2.14,.64,.98,1.16,jk,0,-1.14,0);
const vHem=new T.Mesh(new T.ConeGeometry(.58,.48,4),jk);
vHem.rotation.set(Math.PI,Math.PI/4,0);vHem.scale.set(1.15,1,.34);vHem.position.set(0,-1.50,.42);torso.add(vHem);
/* tall dark neck column */
cyl(torso,.44,.54,.58,blk,0,1.34,.06);

/* front segmented black chest armor & twin vertical chest speakers flanking the core */
tb(torso,.94,.84,.94,.24,.22,armor,0,-.34,.63);
for(let i=0;i<3;i++)bx(torso,.88,.04,.26,blk,0,-.04-i*.28,.64);
bx(torso,1.46,.12,.25,blk2,0,.17,.61);

for(const sg of[-1,1]){
  const cp=G();cp.position.set(sg*.58,.55,.68);cp.rotation.z=-sg*.06;torso.add(cp);
  bx(cp,.36,.68,.26,blk,0,0,0);
  bx(cp,.40,.05,.28,metal,0,.34,0);bx(cp,.40,.05,.28,metal,0,-.34,0);
  woofer(cp,0,.12,.14,.105,true);
  const tw=new T.Mesh(new T.CircleGeometry(.065,16),blk2);tw.position.set(0,-.15,.14);cp.add(tw);
  const st=bx(torso,.14,.84,.10,blk,sg*.55,1.04,.40);st.rotation.z=sg*.15;
}

/* crisp, detailed chest core (central axis) */
const ch=G();ch.position.set(0,.48,.76);torso.add(ch);
ch.add(new T.Mesh(new T.TorusGeometry(.37,.065,12,32),blk));
ch.add(new T.Mesh(new T.TorusGeometry(.42,.025,8,32),metal));
for(let i=0;i<6;i++){const a=i*Math.PI/3;bx(ch,.085,.17,.11,metal,Math.cos(a)*.41,Math.sin(a)*.41,0).rotation.z=a}
const c1=new T.Mesh(new T.SphereGeometry(.31,24,16),GM);c1.scale.z=.58;c1.position.z=.03;ch.add(c1);
const c2=new T.Mesh(new T.SphereGeometry(.16,18,14),GC);c2.scale.z=.58;c2.position.z=.10;ch.add(c2);
glow(ch,0,0,.22,2.2,.45);
makeArc(torso,[0,.48,.86],[-.68,.82,.70],6,.14);
makeArc(torso,[0,.48,.86],[.68,.82,.70],6,.14);
makeArc(torso,[0,.48,.86],[-.60,-.15,.80],5,.13);
makeArc(torso,[0,.48,.86],[.60,-.15,.80],5,.13);
makeArc(torso,[-.80,.95,.36],[-1.35,1.05,.18],5,.16);
makeArc(torso,[.80,.95,.36],[1.35,1.05,.18],5,.16);

/* ---------- HEAD (Taller Stature, Elevated Neck & Tall Vertical Speaker Towers) ---------- */
const head=G();head.position.set(0,2.04,.16);head.scale.setScalar(1.18);torso.add(head);
const hb=M(0x1f191d,.48,.46),hbDark=M(0x131115,.62,.38),cageM=M(0x282832,.85,.34),wd=new T.MeshBasicMaterial({color:0xfff2e0,toneMapped:false});

function hl(p,x,y,z,r){
  const g=G();g.position.set(x,y,z);p.add(g);
  g.add(new T.Mesh(new T.TorusGeometry(r*1.03,r*.09,10,32),hbDark));
  const d=new T.Mesh(new T.CircleGeometry(r*.98,32),DM);d.position.z=.012;g.add(d);
  glow(g,0,0,.08,r*2.9,.34);
  return g;
}
function dot(p,x,y,z,r){const o=new T.Mesh(new T.SphereGeometry(r||.025,8,6),wd);o.position.set(x,y,z);p.add(o)}

/* elongated neck cylinder */
cyl(head,.32,.42,.52,blk2,0,-.96,0);

/* tall center speaker box + recessed face + brow visor */
bx(head,.82,1.22,.64,hb,0,.28,0);
bx(head,.72,1.12,.04,hbDark,0,.28,.31);
bx(head,.86,.08,.68,hbDark,0,.88,0);
bx(head,.72,.05,.54,metal,0,.94,0);
/* heavy brow visor overhanging top of center light */
bx(head,.66,.12,.14,hbDark,0,.56,.33);
hl(head,0,.30,.33,.265);
dot(head,0,-.16,.33,.026);

/* lower wide chin speaker block with twin glowing lights */
bx(head,1.18,.46,.64,hb,0,-.54,0);
bx(head,1.10,.38,.04,hbDark,0,-.54,.31);
hl(head,-.33,-.54,.33,.20);
hl(head,.33,-.54,.33,.20);
dot(head,0,-.54,.33,.025);

/* tall angled side speaker wings (2 glowing lights + large top tweeter + outer ladder cage) */
const TL=.40,sn=Math.sin(TL),cs=Math.cos(TL);
for(const sg of[-1,1]){
  const pv=G();pv.position.set(sg*.74,.20,-.02);pv.rotation.z=-sg*TL;head.add(pv);
  bx(pv,.44,1.32,.40,hb);
  bx(pv,.38,1.24,.04,hbDark,0,0,.19);
  bx(pv,.47,.06,.43,metal,0,.66,0);
  bx(pv,.47,.06,.43,metal,0,-.66,0);

  hl(pv,0,-.22,.21,.165);
  hl(pv,0,.18,.21,.165);

  /* large dark tweeter cone at top of each wing */
  const tw=new T.Mesh(new T.CircleGeometry(.095,20),blk);tw.position.set(0,.49,.21);pv.add(tw);
  const twRim=new T.Mesh(new T.TorusGeometry(.095,.014,8,20),metal);twRim.position.set(0,.49,.21);pv.add(twRim);
  dot(pv,0,.49,.22,.022);

  /* outer ladder-style rod cage with protruding rungs */
  const P=(t,o)=>[sg*(.74+o*cs+t*sn),.20-o*sn+t*cs];
  for(const z of[.22,-.22]){
    const A=P(.72,.35),B=P(-.72,.35);
    rod(head,[A[0],A[1],z],[B[0],B[1],z],.025,cageM);
    for(const t of[.60,0,-.60]){
      const c=P(t,.21),e=P(t,.44);
      rod(head,[c[0],c[1],z],[e[0],e[1],z],.022,cageM);
    }
  }
  for(const t of[.72,0,-.72]){
    const q=P(t,.35);
    rod(head,[q[0],q[1],.22],[q[0],q[1],-.22],.022,cageM);
  }
  const bkP=P(-.38,.22);
  rod(head,[bkP[0],bkP[1],-.22],[sg*.30,-.38,-.32],.024,cageM);

  /* elevated top triangular A-frame gantry & side ear brackets */
  for(const z of[.20,-.22])rod(head,[sg*.34,.92,z],[0,1.24,0],.024,cageM);
  bx(head,.08,.20,.26,hbDark,sg*.40,.80,.02);
}
/* central vertical antenna spire & top crossbar */
rod(head,[0,.92,0],[0,1.38,0],.024,metal);
rod(head,[-.22,1.08,0],[.22,1.08,0],.02,cageM);
glow(head,0,-.04,.48,2.4,.12);

/* ---------- JETPACK & LARGE ASYMMETRIC SHOULDER SPEAKER TOWER ---------- */
const pack=G();pack.position.set(0,.55,-.65);torso.add(pack);
bx(pack,1.65,1.85,.75,blk2,0,-.15,0);
bx(pack,1.8,.14,.82,metal,0,.78,0);

/* twin downward jetpack thrusters + red-orange exhaust flames */
const flames=[];
for(const sg of[-1,1]){
  const th=G();th.position.set(sg*.62,-1.18,-.08);th.rotation.z=sg*.12;pack.add(th);
  cyl(th,.26,.34,.45,blk,0,0,0);
  cyl(th,.22,.28,.12,metal,0,-.24,0);
  const f1=glow(th,0,-.85,0,2.4,.95,flameTex);f1.scale.set(1.5,2.8,1);
  const f2=glow(th,0,-1.45,0,1.8,.75,tex);f2.scale.set(1.1,2.2,1);
  flames.push({f1,f2,sg});
}

function backTower(x,y,z,w,h,d,lights,tiltZ,tiltX=0){
  const t=G();t.position.set(x,y,z);t.rotation.set(tiltX,0,tiltZ);pack.add(t);
  bx(t,w,h,d,blk,0,0,0);
  bx(t,w*1.07,.09,d*1.07,metal,0,h*.48,0);
  bx(t,w*1.07,.09,d*1.07,metal,0,-h*.48,0);
  for(const sg of[-1,1])bx(t,.08,h*.85,d*.75,blk2,sg*(w*.54),0,-.04);
  const step=h/(lights+1);
  for(let i=0;i<lights;i++){
    const yy=h*.5-step*(i+1);
    if(i===0&&lights===3){
      const c=new T.Mesh(new T.CircleGeometry(Math.min(.22,w*.28),24),blk2);c.position.set(0,yy,d*.51);t.add(c);
      t.add(new T.Mesh(new T.TorusGeometry(Math.min(.22,w*.28),.025,8,24),metal)).position.set(0,yy,d*.51);
    }else{
      woofer(t,0,yy,d*.51,Math.min(.23,w*.29),true);
    }
  }
  return t;
}
/* iconic giant 3-speaker tower on viewer's right (character's left) */
{/* 4th tower: mounted on the right shoulder, rising beside the head like the reference */
  const t4=backTower(0,0,0,.75,2.1,.5,3,-.2,.04);
  torso.add(t4);t4.position.set(1.75,2.25,-.45);
  bx(torso,.95,.16,.62,metal,1.55,1.30,-.42);
  rod(torso,[1.2,1.25,-.25],[1.55,1.35,-.42],.06,cageM);
  rod(torso,[1.9,1.25,-.25],[1.65,1.35,-.42],.06,cageM);
}

/* ---------- ARMS & CLAW-MUZZLE PLASMA CANNONS ---------- */
const arms=[];
function arm(sg){
  const sh=G();sh.position.set(sg*1.46,.88,0);torso.add(sh);
  ell(sh,.48,.46,.48,jk,0,0,0);
  cyl(sh,.40,.34,1.46,jk,0,-.76,0);

  const el=G();el.position.y=-1.48;sh.add(el);
  ell(el,.32,.32,.32,jk,0,0,0);
  cyl(el,.31,.26,1.25,jk,0,-.68,0);
  cyl(el,.31,.31,.2,blk2,0,-1.32,0);
  bx(el,.52,.56,.48,blk,0,-1.68,0);
  for(let i=0;i<4;i++)bx(el,.1,.22,.12,blk2,-.18+i*.12,-1.62,.26);

  /* heavy arm-mounted plasma speaker cannon with 4-petal flared claw muzzle */
  const cn=G();cn.position.set(sg*.58,-.92,.05);el.add(cn);
  cyl(cn,.42,.38,1.75,blk,0,-.15,0);
  bx(cn,.76,1.35,.76,blk2,0,.1,-.04);
  for(let i=0;i<4;i++)bx(cn,.84,.1,.84,metal,0,.55-i*.38,-.04);
  woofer(cn,sg*.42,.15,.08,.22,true).rotation.y=sg*Math.PI/2;
  woofer(cn,0,-.15,.44,.2,true);

  cyl(cn,.33,.33,.45,GM,0,-1.08,0);
  glow(cn,0,-1.18,0,2.6,.85);

  for(let i=0;i<4;i++){
    const a=i*Math.PI/2+Math.PI/4;
    const petal=G();
    petal.position.set(Math.cos(a)*.34,-1.28,Math.sin(a)*.34);
    petal.rotation.y=-a;
    petal.rotation.z=-.32;
    cn.add(petal);
    tb(petal,.28,.18,.68,.12,.08,armor,0,-.24,0);
    bx(petal,.22,.55,.04,GM,-.02,-.22,0);
  }

  rod(el,[0,-.45,.08],[sg*.48,-.55,.08],.045,metal);
  rod(el,[0,-1.25,.08],[sg*.48,-1.15,.08],.045,metal);

  makeArc(cn,[0,.5,.42],[0,-1.35,.38],6,.18);
  makeArc(cn,[sg*.4,.2,-.35],[sg*.35,-1.25,.35],5,.16);

  arms.push({sh,el,cn,sg});
}
arm(1);arm(-1);

/* ---------- LEGS, KNEE PADS, WHITE ANKLE CUFFS & BOOTS ---------- */
const legs=[];
function leg(sg){
  const hp=G();hp.position.set(sg*.56,-.24,0);body.add(hp);
  cyl(hp,.50,.41,1.48,pant,0,-.72,0);
  bx(hp,.12,.86,.18,blk,sg*.46,-.65,0);

  const k=G();k.position.y=-1.46;hp.add(k);
  bx(k,.64,.68,.32,blk,0,-.05,.31);
  bx(k,.52,.44,.12,blk2,0,-.05,.45);
  cyl(k,.40,.34,1.44,pant,0,-.72,0);
  cyl(k,.35,.35,.16,white,0,-1.28,0);
  cyl(k,.33,.33,.12,white,0,-1.10,0);
  bx(k,.86,.50,1.36,blk,0,-1.66,.22);

  legs.push({hp,k,sg});
}
leg(1);leg(-1);


/* pose: hovering with jet flames */
const cu={hover:.5,a1:.42,k:.65,sp:.34,lean:.14,out:.48,fx:-.12,elz:-.18,elx:.22,cnX:0};
const legH0=.22+1.45*Math.cos(cu.a1)+1.64*Math.cos(cu.a1-cu.k);
const SC=.84*HS/(legH0+cu.hover+4.95);
root.scale.setScalar(SC);out.add(root);
coreL.position.set(0,(legH0+cu.hover+3.6)*SC,2.0*SC);
let arcTick=0,lastT=0;
function update(tt,power){
  if(power===undefined)power=1;
  const dt=Math.min(.05,Math.max(0,tt-lastT));lastT=tt;
  body.position.y=legH0+cu.hover+Math.sin(tt*2.1)*.04;
  torso.rotation.x=cu.lean;
  head.rotation.y=Math.sin(tt*.75)*.08;
  for(const l of legs){l.hp.rotation.x=-cu.a1;l.hp.rotation.z=l.sg*cu.sp;l.k.rotation.x=cu.k}
  for(const a of arms){a.sh.rotation.z=a.sg*cu.out;a.sh.rotation.x=cu.fx;a.el.rotation.z=a.sg*cu.elz;a.el.rotation.x=-cu.elx;a.cn.rotation.x=cu.cnX}
  for(const f of flames){
    const flk=.85+.25*Math.sin(tt*26+f.sg);
    f.f1.material.opacity=.85*power*1.25*flk;
    f.f2.material.opacity=.65*power*1.25*flk;
    f.f1.scale.y=(2.2+power*.9)*1.25*flk;
  }
  arcTick+=dt;
  if(arcTick>.055){
    arcTick=0;
    for(const a of arcs){
      a.line.visible=power>.12;
      const pos=a.line.geometry.attributes.position;
      for(let i=0;i<=a.segs;i++){
        const t=i/a.segs,jit=(i===0||i===a.segs)?0:a.amp*(.5+power);
        pos.setXYZ(i,a.p0.x+(a.p1.x-a.p0.x)*t+(Math.random()-.5)*jit,a.p0.y+(a.p1.y-a.p0.y)*t+(Math.random()-.5)*jit,a.p0.z+(a.p1.z-a.p0.z)*t+(Math.random()-.5)*jit);
      }
      pos.needsUpdate=true;
    }
  }
  const pulse=.86+.14*Math.sin(tt*3.4),pk=.52+.78*power;
  GM.color.setRGB(1,.20,.08).multiplyScalar(pk*pulse);
  DM.color.setRGB(1,1,1).multiplyScalar(.55+.50*power*pulse);
  GC.color.setRGB(1,.62,.32).multiplyScalar(.65+.42*power*pulse);
  ARC.color.setRGB(1,.18,.1).multiplyScalar((.7+power)*(.7+.5*Math.random()));
  for(const s of sprites){if(s.userData.a!==undefined&&!flames.some(f=>f.f1===s||f.f2===s))s.material.opacity=s.userData.a*Math.min(1,power*1.05)*pulse}
  coreL.intensity=(.4+1.1*power)*pulse*1.4;
}
update(0,1);
return{root:out,update}}

const STY='flex:1;min-width:0;white-space:nowrap;padding:8px 2px;border-radius:9px;border:1px solid #4a3573;background:#150f24;color:#ece6f8;font-size:13px';
const on=(b,v)=>{b.style.background=v?'#b050ff':'#150f24';b.style.color=v?'#12081f':'#ece6f8'};
function enhance(el){
  if(el.dataset.hutsTab)return;
  const orig=el.querySelector('canvas');if(!orig)return;
  el.dataset.hutsTab='1';
  const W=orig.clientWidth||Math.min(innerWidth-16,460),H=orig.clientHeight||Math.max(220,Math.min(innerHeight-300,560));
  const kids=[...el.children],title=kids[0];
  const mkb=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText=STY;b.onclick=fn;return b};
  const tabs=document.createElement('div');tabs.style.cssText='display:flex;gap:6px;position:relative;z-index:3;width:min(92vw,460px)';
  const b1=mkb('📺 TV Man',()=>pick(0)),b2=mkb('🔊🔥 Hyper UTS',()=>pick(1));
  tabs.append(b1,b2);on(b1,1);
  el.insertBefore(tabs,title?title.nextSibling:el.firstChild);
  const own=document.createElement('div');own.style.cssText='display:none;flex-direction:column;align-items:center;gap:8px;position:relative;z-index:2';
  const nm=document.createElement('div');nm.style.cssText='font-size:14px;font-weight:700;color:#d9b8ff;text-align:center';nm.textContent='HYPER UTS · ขนาด '+HS+' (ULTIMATE)';own.appendChild(nm);
  const closes=kids.filter(k=>k.tagName==='BUTTON'&&/^(ปิด|✕)$/.test(k.textContent.trim()));
  const cl=closes.find(k=>k.textContent.trim()==='ปิด');
  el.insertBefore(own,cl||null);
  const keep=new Set([title,tabs,own,...closes]);
  let r=null,raf=0,live=false,cur=null;
  function start(){
    live=true;
    r=new T.WebGLRenderer({antialias:true});r.setSize(W,H);r.setPixelRatio(Math.min(devicePixelRatio,2));
    r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;r.outputEncoding=T.sRGBEncoding;
    const cv=r.domElement;cv.style.cssText='position:relative!important;inset:auto!important;display:block;width:'+W+'px;height:'+H+'px;max-width:100%;touch-action:none;animation:none!important;transform:none!important;border-radius:12px';
    own.appendChild(cv);
    const scene=new T.Scene();scene.background=makeCityBG(W,H);
    const cam=new T.PerspectiveCamera(34,W/H,.1,120);
    cur=buildHUTS();scene.add(cur.root);
    let ty=3*KS,th=.5,ph=1.38,thT=.5,phT=1.38,zf=1,zT=1,pd=0;const base=Math.max(16,12.6/(W/H))*KS,ptr=new Map();
    cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size==2){const[a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
    cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
      if(ptr.size==1){thT-=dx*.008;phT=Math.min(1.75,Math.max(.6,phT-dy*.006))}
      else if(ptr.size==2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zT=Math.min(1.4,Math.max(.45,zT*pd/d));pd=d}});
    const up=e=>ptr.delete(e.pointerId);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    cv.addEventListener('wheel',e=>{e.preventDefault();zT=Math.min(1.4,Math.max(.45,zT*(1+e.deltaY*.001)))},{passive:false});
    const clk=new T.Clock();
    (function loop(){
      if(!live)return;
      if(!el.isConnected){stop();return}
      const t=clk.getElapsedTime();
      if(!ptr.size)thT+=.004;th+=(thT-th)*.1;ph+=(phT-ph)*.1;zf+=(zT-zf)*.1;
      const d=base*zf;cam.position.set(d*Math.sin(ph)*Math.sin(th),ty+.1*KS+d*Math.cos(ph),d*Math.sin(ph)*Math.cos(th));cam.lookAt(0,ty,0);
      try{cur.update(t,1)}catch(e){console.error('[HUTS]',e)}
      r.render(scene,cam);raf=requestAnimationFrame(loop)})();
  }
  function stop(){live=false;if(raf)cancelAnimationFrame(raf);raf=0;if(r){try{r.dispose()}catch(e){}try{r.domElement.remove()}catch(e){}r=null}cur=null}
  function pick(i){
    on(b1,i===0);on(b2,i===1);
    for(const k of kids){if(keep.has(k))continue;if(i===1){if(k.dataset.hd===undefined)k.dataset.hd=k.style.display;k.style.display='none'}else if(k.dataset.hd!==undefined){k.style.display=k.dataset.hd}}
    if(i===1){own.style.display='flex';if(!live)start()}else{own.style.display='none';stop()}
  }
}
const scan=()=>{for(const n of [...document.body.children]){if(n.tagName==='DIV'&&/z-index:\s*100003/.test(n.getAttribute('style')||'')&&(n.textContent||'').includes('EVO'))enhance(n)}};
new MutationObserver(scan).observe(document.body,{childList:true});
scan();
}
