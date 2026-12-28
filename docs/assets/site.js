(function(){
var h=document.documentElement,R='https://github.com/vulgata-bethlemitica/vulgata-bethlemitica/issues/new';
function lang(l){h.dataset.l=l;h.lang=l==='en'?'en':'pt-BR';try{localStorage.setItem('vb',l)}catch(e){}
 document.querySelectorAll('[data-home]').forEach(function(a){a.href=l==='en'?'../en/':'../'})}
var q=new URLSearchParams(location.search).get('l'),s=null;try{s=localStorage.getItem('vb')}catch(e){}
lang((q||s)==='en'?'en':'pt');
document.getElementById('lang').onclick=function(){lang(h.dataset.l==='en'?'pt':'en')};
document.getElementById('cap').onchange=function(){location.hash='c'+this.value};
document.getElementById('only').onchange=function(){document.getElementById('txt').classList.toggle('only',this.checked)};
var B=document.body.dataset.book;
document.getElementById('txt').addEventListener('click',function(e){
 var b=e.target.closest('.n');if(!b)return;var v=b.parentNode,n=v.querySelector('.note');
 var had=!!n;if(!n){n=document.createElement('div');n.className='note';n.hidden=true;v.appendChild(n)}
 if(!n.dataset.k){n.dataset.k=1;var r=v.id.slice(1).replace('-',','),t=v.querySelector('p').textContent,p=document.createElement('p');
  [['pt','Sugerir uma correção','Texto atual: '+t+'\n\nProposta:\n\nFonte (edição, página e, se houver, link):\n\nMotivo:\n'],['en','Suggest a correction','Current text: '+t+'\n\nProposal:\n\nSource (edition, page, and link, if any):\n\nReason:\n']].forEach(function(x){
   var a=document.createElement('a');a.className=x[0];a.textContent=x[1];a.target='_blank';a.rel='noopener';a.href=R+'?title='+encodeURIComponent(B+' '+r)+'&body='+encodeURIComponent(x[2]);p.appendChild(a)});
  if(had){var g=(navigator.language||'en'),k=g.split('-')[0],a=document.createElement('a');k=k==='pt'?'en':k==='zh'?g:k;
   a.className='en tr';a.lang='en';a.textContent='Translate this note';a.target='_blank';a.rel='noopener';a.href='https://translate.google.com/?sl=pt&op=translate&tl='+k+'&text='+encodeURIComponent(n.querySelector('p').textContent);
   var s=document.createElement('span');s.className='en';s.lang='en';s.textContent=' (automatic translation)';var z=document.createElement('p');z.className='en';z.append(a,s);n.appendChild(z)}
  n.appendChild(p)}
 n.hidden=!n.hidden;v.classList.toggle('open',!n.hidden);b.setAttribute('aria-expanded',!n.hidden)});
})();
