(function(){
  var t=document.querySelector('.navtoggle'),n=document.getElementById('mainnav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});}
  // הודעת עוגיות: אין כרגע עוגיות מעקב באתר
  var c=document.getElementById('cookie');
  try{ if(c&&!localStorage.getItem('cookieAck')){c.classList.add('show');} }catch(e){ if(c) c.classList.add('show'); }
  var cb=document.getElementById('cookie-ok');
  if(cb){cb.addEventListener('click',function(){try{localStorage.setItem('cookieAck','1')}catch(e){} c.classList.remove('show');});}
  // טופס יצירת קשר — TODO: לחבר צד שרת. כרגע מציג הודעת הצלחה בלבד.
  var f=document.getElementById('contact-form');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();
    if(!f.checkValidity()){f.reportValidity();return;}
    var s=document.getElementById('form-success');f.hidden=true;s.classList.add('show');s.focus();});}
})();
