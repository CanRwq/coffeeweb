// Menü + çerez tercihi. Tercih sadece bu tarayıcıda (localStorage) saklanır.
(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.querySelector('nav');
  if(btn){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}})}
  var bar=document.getElementById('cookie-bar'),KEY='maxx_cookie_consent';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function loadTracking(){var s=document.createElement('script');s.src='/js/tracking.js';s.async=true;document.head.appendChild(s)}
  if(get()==='accepted'){loadTracking()}else if(!get()&&bar){bar.classList.add('show')}
  if(bar){
    bar.querySelector('.ok').addEventListener('click',function(){set('accepted');bar.classList.remove('show');loadTracking()});
    bar.querySelector('.no').addEventListener('click',function(){set('declined');bar.classList.remove('show')});
  }
  var y=document.getElementById('yil');if(y)y.textContent=new Date().getFullYear();
  var re=document.querySelectorAll('[data-reset-consent]');
  re.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();try{localStorage.removeItem(KEY)}catch(x){}location.reload()})});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});els.forEach(function(el){io.observe(el)})}
  else{els.forEach(function(el){el.classList.add('in')})}
})();
