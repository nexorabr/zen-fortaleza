(function(){
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// pedido: marca os itens e a mensagem do WhatsApp se escreve sozinha
$$('[data-pedido]').forEach(function(f){
 var det=f.querySelector('input[type=text]'),msg=f.querySelector('[data-msg]'),env=f.querySelector('[data-envia]');
 function monta(){
  var v=$$('input[type=checkbox]:checked',f).map(function(i){return i.value}),d=det?det.value.trim().replace(/[.\s]+$/,''):'';
  var l=v.length>1?v.slice(0,-1).join(', ')+' e '+v[v.length-1]:v[0];
  var t=f.dataset.oi+' '+(l?f.dataset.verbo+' '+l:f.dataset.vazio)+'.'+(d?' '+d.charAt(0).toUpperCase()+d.slice(1)+'.':'')+' '+f.dataset.fim;
  msg.textContent=t;env.href='https://wa.me/'+f.dataset.pedido+'?text='+encodeURIComponent(t);
 }
 f.addEventListener('submit',function(e){e.preventDefault()});
 f.addEventListener('input',monta);f.addEventListener('change',monta);monta();
});
if(!('IntersectionObserver' in window))return;
// botão do topo no celular: aparece quando o da abertura sai de vista
var topo=document.querySelector('[data-botao-topo]'),cta=document.querySelector('[data-cta-topo]');
if(topo&&cta&&!cta.contains(topo)){if(scrollY<50)topo.classList.add('off');
 new IntersectionObserver(function(e){topo.classList.toggle('off',e[e.length-1].isIntersecting)},{rootMargin:'-68px 0px 0px'}).observe(cta)}
// menu: marca a seção em que a pessoa está
var links=$$('nav a[href^="#"]').filter(function(a){return document.querySelector(a.hash)});
var spy=new IntersectionObserver(function(es){es.forEach(function(e){links.forEach(function(a){if(a.hash==='#'+e.target.id){
 if(e.isIntersecting)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}})})},{rootMargin:'-45% 0px -54%'});
links.forEach(function(a){spy.observe(document.querySelector(a.hash))});
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
// frase da casa, palavra por palavra
$$('[data-palavras]').forEach(function(p){
 if(p.getBoundingClientRect().top<innerHeight*.8)return;
 var w=p.textContent.trim().split(/\s+/);p.textContent='';
 var s=w.map(function(x,i){if(i)p.append(' ');var e=document.createElement('span');e.className='k-p off';e.textContent=x;p.append(e);return e});
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.disconnect();
  s.forEach(function(x,i){setTimeout(function(){x.classList.remove('off')},i*70)})})},{rootMargin:'99999px 0px -25%'});o.observe(p)});
// entradas: só no que ainda está abaixo da tela, uma vez cada
function entra(el){io.unobserve(el);var img=el.querySelector('img'),foi=false;
 function vai(){if(foi)return;foi=true;el.classList.add('in');el.classList.remove('wait');setTimeout(function(){el.classList.remove('in')},1700)}
 if(img&&!img.complete){img.addEventListener('load',vai);img.addEventListener('error',vai);setTimeout(vai,800)}else vai()}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)entra(e.target)})},{rootMargin:'99999px 0px -10%'});
// foto recortada não dispara o loading="lazy": carrega quando está a uma tela e meia de distância
var perto=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;perto.unobserve(e.target);$$('img',e.target).forEach(function(i){i.loading='eager'})})},{rootMargin:'99999px 0px 150%'});
$$('[data-entra]').filter(function(el){return el.getBoundingClientRect().top>innerHeight*.9}).forEach(function(el){el.classList.add('wait');perto.observe(el);io.observe(el)});
})();
