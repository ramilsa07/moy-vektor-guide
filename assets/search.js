
(function(root){
 var STOP='как где что чем это эта этот эти для при про или надо нужно можно мне мой моя мои вот есть быть ли не на в во с со по из от до за к у о об и а но же бы то так все всё если когда какой какая какие какую который чтобы можете можешь хочу хотим подскажите подскажи пожалуйста помогите помоги где-то'.split(' ');
 var SYN=[
  'завести создать добавить поставить выставить выставление установить назначить открыть оформить оформление заключить заключение новый новая регистрация зарегистрировать сделать завод заведение',
  'договор контракт соглашение зачислить зачисление зачислен',
  'курсант ученик студент обучающийся клиент',
  'сотрудник работник персонал сотрудники мастер инструктор преподаватель менеджер',
  'оплата оплатить платеж платить деньги касса внести кошелек долг задолженность рассрочка счет',
  'слот слоты запись записать записаться окно вождение вождения практика занятие',
  'отменить отмена отмены снять отказаться перенести сгорает неявка',
  'гибдд гаи инспекция экзамен подача подачи допуск допустить аттестовать',
  'список списки коллекция коллекции',
  'роль роли доступ права логин пароль кабинет вход войти аккаунт',
  'расписание график календарь сетка',
  'лид лиды заявка обращение',
  'группа группы поток потоки',
  'документ документы бланк справка печать распечатать заявление выгрузка',
  'отчет отчеты аналитика пульс дашборд показатели статистика',
  'телефон мобильный приложение смартфон',
  'мастер инструктор вождение',
  'преподаватель теория теоретик',
  'директор руководитель',
  'рассылка рассылки сообщение уведомление бот чат',
  'запуск город старт настроить настройка чеклист',
  'удалить удаление убрать архив отчислить отчисление'
 ];
 function norm(s){return String(s).toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim()}
 var END=/(ированиями|ированием|ировать|ование|ировани|ениями|ениям|ениях|ение|ания|ание|ости|ость|ыми|ими|ого|его|ому|ему|ать|ять|ить|еть|уть|ают|яют|ует|ают|ешь|ишь|ют|ет|ит|ут|ат|ят|ем|им|ам|ям|ах|ях|ой|ей|ий|ый|ая|яя|ое|ее|ые|ие|ов|ев|ом|ую|юю|ы|и|а|я|у|ю|е|о|ь|й)$/;
 function stem(w){if(w.length<=3)return w;var s=w.replace(END,'');if(s.length<3)s=w.slice(0,3);if(s.length>3){var s2=s.replace(END,'');if(s2.length>=4)s=s2}return s}
 function toks(s){return norm(s).split(' ').filter(function(x){return x})}
 var SYNMAP={};
 SYN.forEach(function(g,gi){g.split(' ').forEach(function(w){var k=stem(norm(w));(SYNMAP[k]=SYNMAP[k]||[]).push(gi)})});
 var SYNSTEMS=SYN.map(function(g){return g.split(' ').map(function(w){return stem(norm(w))})});
 function close(a,b){
  if(a===b)return true;
  var n=Math.min(a.length,b.length);if(n<3)return false;
  var i=0;while(i<n&&a[i]===b[i])i++;
  return i>=4&&i>=n-1&&i>=Math.max(a.length,b.length)-3 || (i>=3&&a.length<=4&&b.length<=5&&i>=n);
 }
 function lev1(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  var i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;
  if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
  var l=a.length>b.length?a:b,s=a.length>b.length?b:a;return l.slice(i+1)===s.slice(i);
 }
 var IDX=[],VOCAB={};
 function prep(index){
  IDX=index.map(function(d){
   var ht=toks(d.h).map(stem),pt=toks(d.p).map(stem),bt=toks(d.t).map(stem);
   bt.concat(ht).forEach(function(s){VOCAB[s]=1});
   return {d:d,h:ht,p:pt,b:bt,bs:Object.create(null)};
  });
  IDX.forEach(function(r){r.b.forEach(function(s){r.bs[s]=(r.bs[s]||0)+1})});
 }
 function has(list,q){for(var i=0;i<list.length;i++)if(close(list[i],q))return true;return false}
 function count(r,q){var c=0;for(var k in r.bs)if(close(k,q))c+=r.bs[k];return c}
 function expand(q){
  var out=[],seen={};
  (SYNMAP[q]||[]).forEach(function(g){SYNSTEMS[g].forEach(function(s){if(s!==q&&!seen[s]){seen[s]=1;out.push(s)}})});
  return out;
 }
 function fix(q){
  if(VOCAB[q]||SYNMAP[q]||q.length<5)return q;
  var best=null;for(var v in VOCAB){if(lev1(q,v)){best=v;break}}
  return best||q;
 }
 function search(query,limit){
  var raw=toks(query).filter(function(w){return STOP.indexOf(w)<0});
  if(!raw.length)raw=toks(query);
  var qs=raw.map(stem).map(fix);
  if(!qs.length)return [];
  var res=[];
  IDX.forEach(function(r){
   var score=0,hit=0;
   qs.forEach(function(q){
    var s=0;
    if(has(r.h,q))s=6;else if(has(r.p,q))s=3;
    var c=count(r,q);if(c)s=Math.max(s,1.2)+Math.min(c,5)*0.35;
    if(!s){
     var ex=expand(q),es=0;
     ex.forEach(function(e){var t=0;if(has(r.h,e))t=3;else if(has(r.p,e))t=1.5;var cc=count(r,e);if(cc)t=Math.max(t,0.6)+Math.min(cc,4)*0.15;if(t>es)es=t});
     s=es;
    }
    if(s){score+=s;hit++}
   });
   if(!hit)return;
   var cov=hit/qs.length;
   score*=Math.pow(cov,1.3);
   var nq=norm(query);if(nq.length>5&&norm(r.d.h+' '+r.d.t).indexOf(nq)>=0)score+=6;
   if(r.d.k==='faq')score*=1.15;
   if(r.d.k==='page')score*=0.8;
   res.push({d:r.d,score:score,hit:hit,total:qs.length});
  });
  res.sort(function(a,b){return b.score-a.score});
  return res.slice(0,limit||10);
 }
 function snippet(d,query){
  var t=d.t,raw=toks(query).filter(function(w){return STOP.indexOf(w)<0}).map(stem),low=t.toLowerCase().replace(/ё/g,'е'),pos=-1;
  for(var i=0;i<raw.length&&pos<0;i++){var q=raw[i];if(q.length>=3)pos=low.indexOf(q.slice(0,Math.max(3,q.length-1)))}
  var a=Math.max(0,pos<0?0:pos-50),s=t.slice(a,a+170);
  return (a>0?'… ':'')+s+(a+170<t.length?' …':'');
 }
 var API={prep:prep,search:search,snippet:snippet,stem:stem,toks:toks,norm:norm};
 if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.VSearch=API;
})(typeof window!=='undefined'?window:this);
