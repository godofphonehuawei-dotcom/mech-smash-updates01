export default function(api){
  if(window.__msJuice)return;window.__msJuice=1;
  /* combat juice: combo-scaled damage + faster ult charge */
  let cb=0,ct=0;const _h=hit;
  hit=function(e,d,...r){const n=performance.now();cb=(n-ct<2200)?Math.min(cb+1,60):1;ct=n;
    const m=1+Math.min(cb,50)*.012;
    try{if(P&&!e.dead){P.ult=Math.min(100,(P.ult||0)+.9);P.ult2=Math.min(100,(P.ult2||0)+.6)}}catch(x){}
    return _h(e,d*m,...r)};
  api.notify('⚡ คอมโบ + อัลติชาร์จเร็ว เปิดใช้งาน');
}
