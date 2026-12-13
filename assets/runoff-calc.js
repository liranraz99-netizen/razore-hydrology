/* מחשבון יעד נגר להערכה ראשונית */
(function(){
  'use strict';
  var f=document.getElementById('runoff-calc'); if(!f){return;}
  var out=document.getElementById('rc-out');
  function v(id){var x=parseFloat(document.getElementById(id).value); return isNaN(x)?null:x;}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var area=v('rc-area'), imp=v('rc-imp'), rain=v('rc-rain'), c=v('rc-c');
    out.textContent='';
    if(area===null||imp===null||rain===null||c===null||area<0||imp<0||rain<0||c<0||c>1){
      out.textContent='נא למלא את כל השדות. מקדם הנגר צריך להיות בין 0 ל־1.'; out.focus(); return;
    }
    var V=rain/1000*imp*c;
    var p1=document.createElement('p'), s=document.createElement('strong');
    s.textContent='נפח נגר משוער מהשטח האטום: '+V.toLocaleString('he-IL',{maximumFractionDigits:1})+' מ״ק';
    p1.appendChild(s); out.appendChild(p1);
    var p2=document.createElement('p');
    if(area<=5){p2.textContent='שטח התוכנית עד 5 דונם: הנפח הזה הוא נקודת מוצא לבדיקת יעד האגירה הזמנית וספיקת היציאה המופחתת. בדקו את היעד המחייב במחשבון של מינהל התכנון.';}
    else{p2.textContent='שטח התוכנית מעל 5 דונם: הנפח הזה הוא נקודת מוצא לנפח לניהול, ונדרש גם מסמך ניהול נגר וניקוז לפי נספח ב4. בדקו את היעד המחייב במחשבון של מינהל התכנון.';}
    out.appendChild(p2);
    out.focus();
  });
})();
