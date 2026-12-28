(function(){
var h=document.documentElement,D=document,R='https://github.com/vulgatabethlemitica/vulgatabethlemitica.github.io/issues/new';
D.addEventListener('click',function(e){D.querySelectorAll('details.m[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
D.addEventListener('keydown',function(e){if(e.key==='Escape')D.querySelectorAll('details.m[open]').forEach(function(d){d.open=false;d.querySelector('summary').focus()})});
var txt=D.getElementById('txt');if(!txt)return;
var P={pt:['','contato.html'],en:['en/','contact.html'],it:['it/','contatti.html']};
function lang(l){h.dataset.l=l;h.lang=l==='pt'?'pt-BR':l;try{localStorage.setItem('vb',l)}catch(e){}
 D.querySelectorAll('[data-home]').forEach(function(a){a.href='../'+P[l][0]})}
var Q=new URLSearchParams(location.search),q=Q.get('l'),s=null;try{s=localStorage.getItem('vb')}catch(e){}
lang(P[q]?q:P[s]?s:'pt');
D.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){lang(b.dataset.set);b.closest('details').open=false}});
var cap=D.getElementById('cap'),only=D.getElementById('only');
cap.onchange=function(){location.hash='c'+cap.value};
function filt(){txt.classList.toggle('only',only.checked)}
only.onchange=filt;if(Q.get('only')){only.checked=true;filt()}
var H=[].slice.call(D.querySelectorAll('.ch')),tick=0;
addEventListener('scroll',function(){if(tick)return;tick=requestAnimationFrame(function(){tick=0;var c=H[0];for(var i=0;i<H.length&&H[i].getBoundingClientRect().top<140;i++)c=H[i];if(c)cap.value=c.id.slice(1)})},{passive:true});
var B=D.body.dataset.book;
function link(cls,t,u){var a=D.createElement('a');a.className=cls;a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener';return a}
var S={pt:['Sugerir no GitHub','Sugerir por mensagem','Copiar link','Copiado','Texto atual: ','Proposta:','Fonte (edição, página e, se houver, link):','Motivo:'],
en:['Suggest on GitHub','Suggest by message','Copy link','Copied','Current text: ','Proposal:','Source (edition, page, and link, if any):','Reason:'],
it:['Suggerisci su GitHub','Suggerisci con un messaggio','Copia il link','Copiato','Testo attuale: ','Proposta:','Fonte (edizione, pagina ed eventuale link):','Motivo:']};
function toggle(v,open){
 var n=v.querySelector('.note'),b=v.querySelector('.n');if(!n){n=D.createElement('div');n.className='note';n.hidden=true;v.appendChild(n)}
 if(!n.dataset.k){n.dataset.k=1;var r=v.id.slice(1).replace('-',','),t=v.querySelector('p').textContent,w=n.querySelector('.why'),p=D.createElement('p');p.className='do';
  if(w){var g=navigator.language||'en',k=g.split('-')[0];if(k==='zh')k=g;['en','it'].forEach(function(l){var z=D.createElement('p');z.className=l;z.lang=l;
   z.append(link('',l==='en'?'Translate this note':'Traduci questa nota','https://translate.google.com/?sl=pt&op=translate&tl='+(k==='pt'?l:k)+'&text='+encodeURIComponent(w.textContent)),l==='en'?' (automatic translation)':' (traduzione automatica)');n.appendChild(z)})}
  ['pt','en','it'].forEach(function(l){var x=S[l];
   p.append(link(l,x[1],'../'+P[l][0]+P[l][1]+'?v='+encodeURIComponent(B+' '+r)),link(l,x[0],R+'?title='+encodeURIComponent(B+' '+r)+'&body='+encodeURIComponent(x[4]+t+'\n\n'+x[5]+'\n\n'+x[6]+'\n\n'+x[7]+'\n')));
   var c=D.createElement('button');c.type='button';c.className=l;c.textContent=x[2];c.onclick=function(){navigator.clipboard.writeText(location.href.split(/[?#]/)[0]+'#'+v.id).then(function(){c.textContent=x[3];setTimeout(function(){c.textContent=x[2]},1800)})};p.append(c)});
  n.appendChild(p)}
 n.hidden=!open;v.classList.toggle('open',open);b.setAttribute('aria-expanded',open)}
txt.addEventListener('click',function(e){var b=e.target.closest('.n');if(!b)return;var v=b.parentNode,o=!v.classList.contains('open');toggle(v,o);if(o)history.replaceState(null,'','#'+v.id)});
function fromHash(){var v=/^#v\d/.test(location.hash)&&D.getElementById(location.hash.slice(1));if(v)toggle(v,true)}
addEventListener('hashchange',fromHash);fromHash();
})();
