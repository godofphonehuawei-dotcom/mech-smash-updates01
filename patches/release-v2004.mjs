export default function(api){
  'use strict';
  try {
    const tiers = api && Array.isArray(api.tiers) ? api.tiers : [];
    const modes = window.MODES;
    if (!tiers.length || !Array.isArray(modes)) {
      console.warn('[MECH SMASH 20.0.4] ไม่พบข้อมูลโหมดหรือตัวละครสำหรับตรวจสอบ');
      return;
    }

    // Every mode's recommended mech must point to an existing TIERS entry.
    for (const mode of modes) {
      if (!mode || typeof mode !== 'object') continue;
      const rec = Number(mode.rec);
      if (!Number.isInteger(rec) || rec < 0 || rec >= tiers.length || !tiers[rec]) {
        mode.rec = tiers.length - 1;
        console.warn('[MECH SMASH 20.0.4] ปรับค่าแนะนำตัวละครของโหมด', mode.n, 'เป็น', mode.rec);
      }
    }

    // These two modes referenced tier indexes 35 and 40, but TIERS currently has 14 entries.
    window.MECH_SMASH_APP_VERSION = '20.0.4';
    try { if (typeof window.ui === 'function') window.ui(); } catch (e) {
      console.warn('[MECH SMASH 20.0.4] รีเฟรชเมนูไม่สำเร็จ:', e);
    }
    console.info('【MECH SMASH】 เวอร์ชัน 20.0.4 · แก้ค่า rec ที่ชี้นอก TIERS');
  } catch (e) {
    console.error('[MECH SMASH 20.0.4] patch error:', e);
  }
}
