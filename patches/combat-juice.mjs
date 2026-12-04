export default function(api) {
  'use strict';
  if (window.__msJuice) return;
  window.__msJuice = true;

  // Combo damage scales with consecutive hits; combo resets after 2.2 seconds.
  let combo = 0;
  let lastHitAt = 0;
  api.addHitHook(({ damage }) => {
    const now = performance.now();
    combo = now - lastHitAt < 2200 ? Math.min(combo + 1, 60) : 1;
    lastHitAt = now;

    const multiplier = 1 + Math.min(combo, 50) * 0.012;
    return {
      damage: damage * multiplier,
      ultBonus: 0.9,
      ult2Bonus: 0.6
    };
  });

  api.notify('⚡ คอมโบเพิ่มดาเมจ + อัลติชาร์จเร็วขึ้น เปิดใช้งาน');
}
