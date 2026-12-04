export default function(api){
  if(typeof window.shock!=='function'){
    window.shock=function(x,z,color,radius,duration){
      if(typeof window.ring==='function')window.ring(x,z,radius,color);
      if(typeof window.flare==='function')window.flare(x,1.2,z,Math.max(3,radius*.8),color,.25);
    };
  }
  if(typeof window.dome!=='function'){
    window.dome=function(x,z,color,radius,duration){
      if(typeof window.ring==='function'){
        window.ring(x,z,radius*.65,color);
        window.ring(x,z,radius,color);
      }
    };
  }
  api.notify('แก้ระบบเอฟเฟกต์สกิล SSS แล้ว');
}
