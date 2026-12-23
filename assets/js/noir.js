(()=>{const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const idx=(sel)=>document.querySelectorAll(sel).forEach(c=>[...c.children].forEach((k,i)=>k.style.setProperty('--i',i)));
document.querySelectorAll('.mini,.priv,.clients,.stats,.svc,.logos,.certs__grid,.tl,.cos,.faq,.contact__main').forEach(c=>{c.classList.add('stg');c.classList.remove('reveal');const p=c.parentElement&&c.parentElement.closest('.reveal');if(p&&!p.matches('.proj,.rv'))p.classList.remove('reveal')});
idx('.stg,.proj__t,.rail__list,.hs__text .btns,.show__tabs,.rv__page');
const l=document.querySelector('.contact__lede');if(l&&!rm){l.classList.add('split');let d=0;[...l.childNodes].forEach(c=>{if(c.nodeType!==3)return;const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;i.style.animationDelay=(d+=.045)+'s';w.append(i);f.append(w)});c.replaceWith(f)})}
if(rm)return;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const flat=el=>{el.classList.remove('tilting');el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')};
const aim=(el,r,x,y,max)=>{el.classList.add('tilting');el.style.setProperty('--ry',(((x-r.left)/r.width-.5)*max*2).toFixed(2)+'deg');el.style.setProperty('--rx',(-((y-r.top)/r.height-.5)*max*2).toFixed(2)+'deg')};
const cards='.priv__c,.cert,.svc>div,.co,.vol,.rv figure,.logos li';
document.querySelectorAll(fine?'.show__stage,.proj .tile,'+cards:cards).forEach(el=>{el.classList.add('t3d');const max=el.matches('.show__stage,.tile')?8:10;let r,raf=0,ev;
if(fine){el.addEventListener('pointerenter',()=>{r=el.getBoundingClientRect()});el.addEventListener('pointermove',e=>{ev=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;r=r||el.getBoundingClientRect();aim(el,r,ev.clientX,ev.clientY,max)})});el.addEventListener('pointerleave',()=>{r=null;flat(el)})}
else{el.addEventListener('pointerdown',e=>aim(el,el.getBoundingClientRect(),e.clientX,e.clientY,max*.7));['pointerup','pointercancel','pointerleave'].forEach(n=>el.addEventListener(n,()=>flat(el)))}});
const tiles=[...document.querySelectorAll('.proj .tile')],stage=document.querySelector('.show__stage');
if(!fine){tiles.concat(stage||[]).forEach(t=>t.classList.add('t3d','tilting'))}
const upd=()=>{const vh=innerHeight;tiles.concat(fine?[]:stage||[]).forEach(t=>{const r=t.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;const p=Math.max(-.6,Math.min(.6,(r.top+r.height/2-vh/2)/vh));const img=t.querySelector('img');if(img&&t.classList.contains('tile'))img.style.setProperty('--py',(p*-48).toFixed(1)+'px');if(!fine)t.style.setProperty('--rx',(p*12).toFixed(2)+'deg')})};
let q=0;addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;upd()})},{passive:true});addEventListener('resize',upd);upd()})();

document.querySelectorAll('.tile').forEach(t=>{const v=t.querySelector('video');if(!v)return;t.addEventListener('mouseenter',()=>v.play().catch(()=>{}));t.addEventListener('mouseleave',()=>{v.pause();v.currentTime=0})});


(()=>{const figs=[...document.querySelectorAll('.show__stage figure')],tabs=[...document.querySelectorAll('.show__tabs button')];let i=0,t;
const go=n=>{i=n;figs.forEach((f,k)=>f.classList.toggle('on',k===n));tabs.forEach((b,k)=>{b.classList.remove('on');void b.offsetWidth;b.classList.toggle('on',k===n)});clearTimeout(t);t=setTimeout(()=>go((i+1)%figs.length),6000)};
tabs.forEach((b,k)=>b.onclick=()=>go(k));go(0)})();


if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lit',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});document.querySelectorAll('.tile,.show__stage,figure').forEach(el=>io.observe(el))}


(()=>{const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h=document.querySelector('.hero h1');if(h&&!rm){let d=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;i.style.animationDelay=(d+=.07)+'s';w.append(i);f.append(w)});c.replaceWith(f)}else walk(c)})};walk(h)}
if('IntersectionObserver' in window&&!rm){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.classList.contains('in')){e.target.classList.add('in');io.unobserve(e.target);e.target.querySelectorAll('[data-n]').forEach(count)}}),{rootMargin:'0px 0px -10% 0px'});document.querySelectorAll('.reveal,.stg,.split').forEach(el=>io.observe(el));const sweep=()=>document.querySelectorAll('.reveal:not(.in),.stg:not(.in),.split:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.95){el.classList.add('in');el.querySelectorAll('[data-n]').forEach(count)}});let st=0;addEventListener('scroll',()=>{if(st)return;st=setTimeout(()=>{st=0;sweep()},200)},{passive:true});setTimeout(sweep,1500)}
function count(b){const n=+b.dataset.n,dec=+(b.dataset.d||0),suf=b.dataset.s||'',t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);b.textContent=(n*e).toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
document.querySelectorAll('.proj').forEach(t=>{const v=t.querySelector('video');if(!v)return;t.addEventListener('mouseenter',()=>v.play().catch(()=>{}));t.addEventListener('mouseleave',()=>{v.pause();v.currentTime=0})});
})();


document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const l=b.querySelector('.mail__label');try{await navigator.clipboard.writeText('nathanielmadridgaminde@proton.me');l.textContent='Email address copied'}catch(e){l.textContent='Select and copy the address below'}setTimeout(()=>l.textContent='Copy my email address',2500)});


document.querySelectorAll('.proj').forEach(p=>{const b=p.querySelector('.open');if(!b)return;b.onclick=()=>{const o=p.classList.toggle('is-open');b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Close project ':'Open project ';const v=p.querySelector('video');if(v){o?v.play().catch(()=>{}):v.pause()}}});


(()=>{const pg=[...document.querySelectorAll('.rv__page')],ds=[...document.querySelectorAll('.rv__dots button')];let i=0,t;const go=n=>{i=n;pg.forEach((p,k)=>p.classList.toggle('on',k===n));ds.forEach((d,k)=>d.classList.toggle('on',k===n));clearTimeout(t);t=setTimeout(()=>go((i+1)%pg.length),7000)};ds.forEach((d,k)=>d.onclick=()=>go(k));const st=document.querySelector('.rv');st.addEventListener('mouseenter',()=>clearTimeout(t));st.addEventListener('mouseleave',()=>go(i));go(0)})();


(()=>{const f=document.querySelector('.cform');if(!f)return;const note=f.querySelector('.cform__note');f.addEventListener('submit',e=>{e.preventDefault();let ok=true;f.querySelectorAll('[required]').forEach(el=>{const bad=!el.value.trim()||(el.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));el.setAttribute('aria-invalid',bad);if(bad&&ok){el.focus();ok=false}});if(!ok){note.textContent='Please fill in your name, a valid email and a short message.';return}note.textContent='Preview only: in the real site this sends straight to Nathaniel.';f.reset()})})();

(()=>{const rail=document.getElementById('rail'),tg=document.querySelector('.rail__toggle');if(!rail)return;
const links=[...rail.querySelectorAll('a[data-sec]')],secs=links.map(a=>document.getElementById(a.dataset.sec)).filter(Boolean);
const mark=()=>{const y=innerHeight*.4;let cur=null;secs.forEach(s=>{if(s.getBoundingClientRect().top<=y)cur=s.id});links.forEach(a=>{const on=a.dataset.sec===cur;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
let t=0;addEventListener('scroll',()=>{if(t)return;t=setTimeout(()=>{t=0;mark()},100)},{passive:true});mark();
const close=()=>{rail.classList.remove('open');tg.setAttribute('aria-expanded','false')};
tg.addEventListener('click',()=>{const o=rail.classList.toggle('open');tg.setAttribute('aria-expanded',o);if(o)rail.querySelector('a[data-sec]').focus()});
rail.addEventListener('click',e=>{if(e.target.closest('a'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&rail.classList.contains('open')){close();tg.focus()}});
document.addEventListener('click',e=>{if(!rail.contains(e.target)&&e.target!==tg)close()})})();
