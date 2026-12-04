export default function(api){
  if(window.__msJuice)return;
  /* combat juice: combo-scaled damage + faster ult charge via supported hit hook */
  let cb=0,ct=0;
  api.addHitHook(({enemy,damage})=>{
    const now=performance.now();
    cb=(now-ct<2200)?Math.min(cb+1,60):1;
    ct=now;
    const multiplier=1+Math.min(cb,50)*.012;
    return {
      damage:damage*multiplier,
      ultBonus:enemy&&!enemy.dead?.9:0,
      ult2Bonus:enemy&&!enemy.dead?.6:0
    };
  });
  window.__msJuice=true;
  api.notify('⚡ คอมโบ + อัลติชาร์จเร็ว เปิดใช้งาน');
}
