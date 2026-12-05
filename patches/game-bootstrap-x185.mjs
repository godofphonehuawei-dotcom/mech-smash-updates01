export default async function(api){
  const TARGET='1.5.3.x18.5';
  if(window.MECH_SMASH_APP_VERSION===TARGET)return;
  try{
    const response=await fetch('https://raw.githubusercontent.com/godofphonehuawei-dotcom/mech-smash-updates01/main/index.html',{cache:'no-store'});
    if(!response.ok)throw new Error('HTTP '+response.status);
    const html=await response.text();
    if(!html.includes("MECH_SMASH_APP_VERSION='"+TARGET+"'"))throw new Error('ไฟล์เกมเวอร์ชันใหม่ไม่ถูกต้อง');
    document.open();document.write(html);document.close();
  }catch(error){
    console.error('[MECH SMASH bootstrap update]',error);
    try{api.notify('ดาวน์โหลดเกมใหม่ไม่สำเร็จ: '+error.message+' กรุณาลองอีกครั้ง')}catch(_){}
  }
}