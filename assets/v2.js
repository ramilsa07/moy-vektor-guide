
(function(){
 var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 // чек-листы и шаги: <input type=checkbox data-key="...">
 var boxes=[].slice.call(document.querySelectorAll('input[data-key]'));
 function refresh(){
  var total=boxes.length,done=boxes.filter(function(b){return b.checked}).length;
  boxes.forEach(function(b){var s=b.closest('.step');if(s)s.classList.toggle('done',b.checked)});
  [].forEach.call(document.querySelectorAll('.stage'),function(st){
   var bs=st.querySelectorAll('input[data-key]'),d=[].filter.call(bs,function(b){return b.checked}).length;
   st.classList.toggle('alldone',bs.length&&d===bs.length);
   var c=st.querySelector('.cnt');if(c)c.textContent=d+' из '+bs.length;});
  var p=document.querySelector('.progress i'),t=document.querySelector('.pgtext');
  if(p&&total){p.style.width=(done/total*100)+'%'}
  if(t&&total){t.textContent='Выполнено '+done+' из '+total}
 }
 boxes.forEach(function(b){
  b.checked=LS('chk:'+b.dataset.key)==='1';
  b.addEventListener('change',function(){LS('chk:'+b.dataset.key,b.checked?'1':'0');refresh()});
 });
 var rs=document.getElementById('reset-checks');
 if(rs)rs.addEventListener('click',function(){if(confirm('Сбросить все отметки на этой странице?')){boxes.forEach(function(b){b.checked=false;LS('chk:'+b.dataset.key,'0')});refresh()}});
 refresh();
 // FAQ: поиск и фильтры
 var q=document.getElementById('faq-q');
 if(q){
  var items=[].slice.call(document.querySelectorAll('.qa')),mode='all',chips=[].slice.call(document.querySelectorAll('.chip[data-f]'));
  var emp=document.querySelector('.empty');
  function apply(){
   var s=q.value.trim().toLowerCase(),n=0;
   items.forEach(function(it){
    var ok=(!s||it.textContent.toLowerCase().indexOf(s)>-1)&&(mode==='all'||it.dataset.s===mode||it.dataset.t.indexOf(mode)>-1);
    it.style.display=ok?'':'none';if(ok)n++;});
   if(emp)emp.style.display=n?'none':'block';
  }
  q.addEventListener('input',apply);
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');mode=c.dataset.f;apply()})});
  var m=location.search.match(/[?&]q=([^&]*)/);
  if(m){q.value=decodeURIComponent(m[1].replace(/\+/g,' '));apply();}
 }
 // главная: поиск
 var hs=document.getElementById('home-search');
 if(hs)hs.addEventListener('submit',function(e){e.preventDefault();location.href='search.html?q='+encodeURIComponent(document.getElementById('home-q').value)});
 // роли: подсветка строки по якорю или клику
 var rp=[].slice.call(document.querySelectorAll('.role-pick[data-role]'));
 rp.forEach(function(r){r.addEventListener('click',function(e){
   if(!document.getElementById('roles-table'))return; e.preventDefault();
   rp.forEach(function(x){x.classList.remove('on')});r.classList.add('on');
   [].forEach.call(document.querySelectorAll('#roles-table tbody tr'),function(tr){tr.classList.toggle('rowhl',tr.dataset.role===r.dataset.role)});
   var t=document.querySelector('#roles-table tr.rowhl');if(t)t.scrollIntoView({behavior:'smooth',block:'center'});
 })});
 // вкладки
 [].forEach.call(document.querySelectorAll('.tabs'),function(tb){
  var bs=tb.querySelectorAll('button');
  [].forEach.call(bs,function(b){b.addEventListener('click',function(){
    [].forEach.call(bs,function(x){x.classList.remove('on')});b.classList.add('on');
    [].forEach.call(document.querySelectorAll('[data-pane]'),function(p){p.style.display=p.dataset.pane===b.dataset.tab?'':'none'});
  })});
 });
})();
