(()=>{document.documentElement.classList.add('js');
const $=(s,r=document)=>[...r.querySelectorAll(s)];
if(window.lucide)lucide.createIcons();
const hd=$('#hd')[0],tg=$('.tg')[0],nv=$('#nv')[0],top=$('#top')[0];
tg.onclick=()=>{const o=nv.classList.toggle('open');tg.setAttribute('aria-expanded',o)};
$('nav a',nv).forEach(a=>{if(a.getAttribute('href')===(location.pathname.split('/').pop()||'index.html'))a.setAttribute('aria-current','page')});
addEventListener('scroll',()=>{hd.classList.toggle('s',scrollY>20);top.hidden=scrollY<500},{passive:true});
top.onclick=()=>scrollTo({top:0});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');const c=$('.ct',e.target)[0]||(e.target.matches('.ct')?e.target:0);if(c)count(c);io.unobserve(e.target)}),{threshold:.2});
$('.rv').forEach(x=>io.observe(x));
function count(c){const t=parseInt(c.dataset.target,10);if(isNaN(t))return;let s=null;const f=n=>{s=s||n;const p=Math.min((n-s)/1400,1);c.textContent=Math.round(t*p).toLocaleString();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
$('.flt button').forEach(b=>b.onclick=()=>{$('.flt button').forEach(x=>x.classList.toggle('on',x===b));$('.pj').forEach(p=>p.hidden=b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f)});
$('form[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const m=$('.msg',f)[0];let ok=true;
$('input,textarea',f).forEach(i=>{const bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));i.setAttribute('aria-invalid',bad);if(bad)ok=false});
m.textContent=ok?'Details look valid, but no backend is connected yet, so nothing was sent.':'Please complete every field with a valid email address.'}));
})();
