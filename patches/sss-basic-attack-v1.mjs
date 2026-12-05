export default function(api){
  const weapons=api.weapons;
  if(!Array.isArray(weapons)||!weapons[33]||!weapons[34]||!weapons[35]){
    throw new Error('ไม่พบข้อมูลอาวุธ SSS สำหรับปรับดาเมจ');
  }
  weapons[33].dmg=4;
  weapons[34].dmg=3;
  weapons[35].dmg=2.5;
  api.notify('อัปเดตดาเมจโจมตีปกติ SSS แล้ว: Speaker 4 · Camera 3 · Cinema 2.5');
}