
(function(){
 if(!window.VSearch||!window.VINDEX)return;
 VSearch.prep(window.VINDEX);
 function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
 function render(box,q,limit,full){
  var r=VSearch.search(q,limit);
  if(!q.trim()){box.innerHTML='';return r}
  if(!r.length){box.innerHTML='<div class="sr-none"><b>Точного ответа не нашлось.</b><p>Попробуйте другими словами или откройте раздел:</p><div class="sr-links"><a href="processes.html">Процессы</a><a href="faq.html">Частые вопросы</a><a href="launch.html">Запуск города</a><a href="roles.html">Роли</a></div><p>Если не помогло, напишите куратору запуска города.</p></div>';return r}
  box.innerHTML=r.map(function(x){var d=x.d;
   return '<a class="sr-item" href="'+d.u+'"><span class="sr-where">'+esc(d.p)+(d.h&&d.h!==d.p?' › '+esc(d.h):'')+'</span>'+(full?'<span class="sr-snip">'+esc(VSearch.snippet(d,q))+'</span>':'')+'</a>'}).join('');
  return r;
 }
 var sp=document.getElementById('search-page-q');
 if(sp){
  var box=document.getElementById('search-results');
  var m=location.search.match(/[?&]q=([^&]*)/);
  if(m)sp.value=decodeURIComponent(m[1].replace(/\+/g,' '));
  function go(){render(box,sp.value,12,true)}
  sp.addEventListener('input',go);go();sp.focus();
 }
 var hq=document.getElementById('home-q');
 if(hq){
  var dd=document.getElementById('home-suggest');
  hq.addEventListener('input',function(){dd.style.display=hq.value.trim()?'block':'none';render(dd,hq.value,5,false)});
  document.addEventListener('click',function(e){if(!e.target.closest('#home-search'))dd.style.display='none'});
 }
 // FAQ-якорь: открыть вопрос
 if(location.hash&&/^#faq\d+$/.test(location.hash)){var el=document.querySelector(location.hash);if(el){el.open=true;el.scrollIntoView()}}
})();
