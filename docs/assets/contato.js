(function(){
var f=document.getElementById('f'),m=document.getElementById('msg'),b=f.querySelector('button'),v=new URLSearchParams(location.search).get('v');
if(v)f.elements.versiculo.value=v.slice(0,60);
f.onsubmit=function(e){e.preventDefault();if(f.elements.site.value)return;
 var d={access_key:f.dataset.key,subject:'Vulgata Bethlemitica: '+(f.elements.versiculo.value||'mensagem do site'),from_name:'Site Vulgata Bethlemitica',name:f.elements.name.value,email:f.elements.email.value,versiculo:f.elements.versiculo.value,message:f.elements.message.value};
 b.disabled=true;m.textContent=f.dataset.wait;
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(r){if(!r.success)throw 0;f.reset();m.textContent=f.dataset.ok}).catch(function(){m.textContent=f.dataset.err}).then(function(){b.disabled=false})};
})();
