/* Scroll-driven layer: a field of points that changes shape from section to
   section, plus the scroll-linked motion of the page itself. Everything here is
   decoration: without WebGL, or with reduced motion, the page works as before. */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,root=document.documentElement;
root.classList.add('field-on');

/* ---------- Page motion linked to the scroll position ---------- */
const hero=$('.hero'),heroText=$('.hs__text'),show=$('.show'),brand=$('.brand');
const projs=$$('.proj').map(el=>({el,tile:$('.tile',el),h:$('h3',el),dir:el.classList.contains('flip')?-1:1}));
const grids=[['.svc',12],['.certs__grid',12],['.logos',4],['.stats',12],['.cos',10],['.links',7]].map(([s,k])=>({el:$(s),k})).filter(g=>g.el);
grids.forEach(g=>{g.el.classList.add('drift');[...g.el.children].forEach((c,i)=>c.style.setProperty('--i',i))});
const steps=$$('.tl li'),lede=$('.contact__lede'),words=lede?$$('.w',lede):[];
const page=()=>{
  const vh=innerHeight,max=root.scrollHeight-vh,y=scrollY,end=y>max-4;
  brand&&brand.style.setProperty('--pg',(clamp(y/max)*100).toFixed(2)+'%');
  if(hero){const p=clamp((vh-hero.getBoundingClientRect().bottom)/vh);
    heroText.style.transform=p?`translate3d(0,${(p*90).toFixed(1)}px,0)`:'';heroText.style.opacity=p?(1-p*1.15).toFixed(3):'';
    show.style.transform=p?`perspective(1200px) translate3d(0,${(p*40).toFixed(1)}px,${(-p*320).toFixed(0)}px) rotateX(${(p*26).toFixed(2)}deg)`:''}
  projs.forEach(({tile,h,dir})=>{const r=tile.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
    const p=clamp((r.top+r.height/2-vh/2)/vh,-.9,.9),q=Math.sign(p)*Math.max(0,Math.abs(p)-.12);
    if(fine){tile.style.setProperty('--sx',(q*-26).toFixed(2)+'deg');tile.style.setProperty('--sy',(q*16*dir).toFixed(2)+'deg');tile.style.setProperty('--sz',(-Math.abs(q)*170).toFixed(0)+'px')}
    const t=h.getBoundingClientRect().top;h.style.setProperty('--fill',(clamp((vh*.92-t)/(vh*.34))*100).toFixed(1)+'%')});
  grids.forEach(({el,k})=>{const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
    const p=clamp((r.top+r.height/2-vh*.55)/vh,0,.6);el.style.setProperty('--dr',(p*k).toFixed(2)+'px')});
  steps.forEach(li=>{const r=li.getBoundingClientRect(),f=clamp((vh*.62-r.top)/r.height);li.style.setProperty('--f',(f*100).toFixed(1)+'%');li.classList.toggle('past',f>0)});
  if(lede){const r=lede.getBoundingClientRect(),p=end?1:clamp((vh*.9-r.top)/(vh*.42));words.forEach((w,i)=>w.style.opacity=clamp(p*(words.length+3)-i,.22,1).toFixed(2))}
};
let pq=0;const ask=()=>{if(!pq)pq=requestAnimationFrame(()=>{pq=0;page()})};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);page();

/* Buttons lean towards the pointer */
if(fine)$$('.pill,.proj .open,.float').forEach(b=>{b.classList.add('mag');
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left-r.width/2)*.22).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.3).toFixed(1)}px`});
  b.addEventListener('pointerleave',()=>{b.style.translate=''})});

/* ---------- The field ---------- */
const cv=document.createElement('canvas');cv.className='field';cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});if(!gl)return;
document.body.prepend(cv);
const small=innerWidth<860,C=small?45:70,L=small?40:60,N=C*L,RUNG=60,NET=small?300:700,TAU=Math.PI*2;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const make=f=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set(f(i,i/N),i*3);return a};
const ball=()=>{const u=rnd()*2-1,t=rnd()*TAU,s=Math.sqrt(1-u*u);return[s*Math.cos(t),u,s*Math.sin(t)]};
const shapes={
  sphere:make((i,k)=>{if(k>.93){const b=ball(),r=1.5+rnd()*.7;return b.map(v=>v*r)}const y=1-2*(i+.5)/(N*.93),r=Math.sqrt(1-y*y),t=i*2.399963;return[r*Math.cos(t)*1.3,y*1.3,r*Math.sin(t)*1.3]}),
  land:make(i=>{const c=i%C/(C-1),l=Math.floor(i/C)/L;return[(c-.5)*8.4,-.78,(l-.5)*5]}),
  cube:make(i=>{if(i<216)return[i%6,Math.floor(i/6)%6,Math.floor(i/36)].map(v=>(v/5*2-1)*1.15);const g=()=>Math.floor(rnd()*6)/5*2-1,p=[g(),g(),g()];p[Math.floor(rnd()*3)]=rnd()*2-1;return p.map(v=>v*1.15)}),
  torus:make(i=>{const u=Math.floor(i/C)/L*TAU,v=i%C/C*TAU;return[(1.3+.52*Math.cos(v))*Math.cos(u),.52*Math.sin(v),(1.3+.52*Math.cos(v))*Math.sin(u)]}),
  rings:make(i=>{const a=Math.floor(i/3)/Math.floor(N/3)*TAU,k=i%3,r=[1.6,1.3,1][k],j=()=>(rnd()-.5)*(rnd()<.3?.22:.02),x=r*Math.cos(a)+j(),y=r*Math.sin(a)+j(),z=j();return k===0?[x,y,z]:k===1?[x,z,y]:[z,x,y]}),
  ripple:make(i=>{const l=Math.floor(i/C)/L,r=.12+l*2.5,a=(i%C+l*9)/C*TAU;return[r*Math.cos(a),Math.sin(r*6.5)*.17*(1-r/3.2),r*Math.sin(a)]}),
  helix:make(i=>{const y=i/N*4.8-2.4,a=y*2.3,o=i%2?Math.PI:0,k=Math.floor(i/2)%RUNG;if(k>RUNG*.62){const b=Math.floor(i/2/RUNG),l=(b+.5)*RUNG*2/N*4.8-2.4,s=rnd()*2-1;return[s*.66*Math.cos(l*2.3),l,s*.66*Math.sin(l*2.3)]}return[.66*Math.cos(a+o),y,.66*Math.sin(a+o)]}),
  tunnel:make(i=>{const a=i%C/C*TAU,z=Math.floor(i/C)/L*7.4-4.4;return[1.75*Math.cos(a+z*.25),1.75*Math.sin(a+z*.25),z]}),
  name:null};
shapes.name=shapes.rings;
/* section, shape, x, y, scale, spin, tilt, opacity */
const plan=[['top','sphere',.98,.05,1.08,1,.28,.8],['numbers','sphere',0,-1.5,1.9,.6,.5,.42],['work','land',0,-.1,1,0,.32,.6],['services','cube',0,0,1,1,.5,.5],['tools','torus',0,0,1.15,1,.55,.42],['certifications','rings',0,0,1.05,1,.3,.55],['reviews','ripple',0,-.1,1.1,1,.6,.5],['about','helix',.95,0,1,1.4,.12,.65],['faq','tunnel',0,0,1,0,0,.34],['contact','name',0,.2,.8,0,.04,.95]]
  .map(([id,s,x,y,sc,spin,tilt,al])=>({el:document.getElementById(id),s,v:[small?0:x,y,sc,spin,tilt,al*(small?.7:1),s==='land'?1:0]})).filter(p=>p.el);
const buf=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
/* Structured shapes list their own lines: rows, rings, strands and edges */
const rows=(closed,every=1)=>{const o=[];for(let l=0;l<L;l+=every)for(let c=0;c<C;c++){if(c<C-1)o.push(l*C+c,l*C+c+1);else if(closed)o.push(l*C+c,l*C)}return o};
const wires={land:()=>rows(false),torus:()=>{const o=rows(true,3);for(let c=0;c<C;c+=5)for(let l=0;l<L;l++)o.push(l*C+c,(l+1)%L*C+c);return o},ripple:()=>rows(true,2),tunnel:()=>rows(true,3),
  rings:()=>{const o=[];for(let i=0;i<N;i++)o.push(i,(i+3)%N);return o},helix:()=>{const o=[],on=i=>Math.floor(i/2)%RUNG<=RUNG*.62;for(let i=0;i<N-2;i++)if(on(i)){let j=i+2;while(j<N&&!on(j))j+=2;j<N&&o.push(i,j)}return o},
  cube:()=>{const o=[];for(let i=0;i<216;i++){if(i%6<5)o.push(i,i+1);if(Math.floor(i/6)%6<5)o.push(i,i+6);if(i<180)o.push(i,i+36)}return o}};
/* Links between neighbouring points, so each shape reads as a network */
const net=a=>{const st=Math.floor(N/NET),out=[];for(let i=0;i<NET;i++){const p=i*st*3,best=[];for(let j=0;j<NET;j++){if(i===j)continue;const q=j*st*3,d=(a[p]-a[q])**2+(a[p+1]-a[q+1])**2+(a[p+2]-a[q+2])**2;if(best.length<3||d<best[2][0]){best.push([d,j]);best.sort((x,y)=>x[0]-y[0]);best.length>3&&best.pop()}}best.forEach(([d,j])=>{if(d<.07)out.push(i*st,j*st)})}return new Uint16Array(out)};
const store={};const load=k=>{const e=wires[k]&&shapes[k]!==shapes.name?new Uint16Array(wires[k]()):net(shapes[k]);store[k]={p:buf(shapes[k]),e:buf(e,gl.ELEMENT_ARRAY_BUFFER),n:e.length}};
const VS=`attribute vec3 a,b;attribute float r;uniform float m,t,asp,px,land,travel,fit,ps,pt;uniform vec4 pos;uniform vec2 rot;uniform vec3 mouse;uniform vec2 pc;varying float v;
void main(){float k=smoothstep(r*.35,.65+r*.35,m);vec3 p=mix(a,b,k);float s=sin(k*3.14159);
p+=s*.38*vec3(sin(r*91.+t*.6),cos(r*57.+t*.5),sin(r*33.));
p.z+=land*(mod(p.z+travel+2.5,5.)-2.5-p.z);p.y+=land*(sin(p.x*1.9+t*.5)*cos((p.z-travel)*1.7+t*.35)*.3);p*=1.+.012*sin(t*1.3+r*40.);
float c=cos(rot.x),d=sin(rot.x);p.xz=vec2(c*p.x+d*p.z,c*p.z-d*p.x);c=cos(rot.y);d=sin(rot.y);p.yz=vec2(c*p.y-d*p.z,c*p.z+d*p.y);
p*=pos.z*fit;p.xy+=pos.xy*vec2(fit,1.);float w=4.2-p.z;vec2 n=p.xy*2.3/max(w,.05)/vec2(asp,1.);
vec2 q=(n-mouse.xy)*vec2(asp,1.);float l=length(q)+.001;n+=q/l*exp(-l*l*16.)*.17*mouse.z/vec2(asp,1.);
q=(n-pc)*vec2(asp,1.);l=length(q)+.001;float g=(l-pt*1.7)*6.;n+=q/l*exp(-g*g)*.12*ps/vec2(asp,1.);
gl_Position=vec4(n*w,0.,w);gl_PointSize=px*(1.3+r*1.9)*4.2/max(w,.4);v=clamp(1.35-w*.21,.06,1.)*smoothstep(.5,1.1,w)*(1.+exp(-g*g)*ps);}`;
const FS=`precision mediump float;uniform float al,dot;varying float v;void main(){float d=1.;if(dot>.5)d=smoothstep(.5,.28,length(gl_PointCoord-.5));float k=al*v*d;gl_FragColor=vec4(vec3(.933,.933,.922)*k,k);}`;
const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.warn('field:',gl.getShaderInfoLog(h));cv.remove();return}gl.attachShader(pr,h)}
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();return}gl.useProgram(pr);
const U=new Proxy({},{get:(o,k)=>o[k]||(o[k]=gl.getUniformLocation(pr,k))}),A=['a','b','r'].map(k=>gl.getAttribLocation(pr,k));
const point=(i,b,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(A[i]);gl.vertexAttribPointer(A[i],n,gl.FLOAT,false,0,0)};
Object.keys(shapes).forEach(load);const R=new Float32Array(N);for(let i=0;i<N;i++)R[i]=rnd();const rb=buf(R);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,0);
/* The last shape is his initials, sampled from the page's own typeface */
const initials=()=>{const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=420;c.height=220;x.font='800 210px Manrope, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('NM',210,118);
  const d=x.getImageData(0,0,420,220).data,on=[];for(let y=0;y<220;y+=2)for(let i=0;i<420;i+=2)if(d[(y*420+i)*4+3]>128)on.push([i,y]);if(!on.length)return;
  shapes.name=make(()=>{const[i,y]=on[Math.floor(rnd()*on.length)];return[(i-210+rnd()*2)/135,(110-y+rnd()*2)/135,(rnd()-.5)*.28]});load('name')};
(document.fonts?document.fonts.load('800 210px Manrope'):Promise.resolve()).then(initials,initials);

let W=0,H=0,dpr=1,cap=small?1.5:1.75,tops=[];
const size=()=>{W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,cap);cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);tops=plan.map(p=>p.el.getBoundingClientRect().top+scrollY);tops[0]=0};
size();addEventListener('resize',size);if('ResizeObserver'in window)new ResizeObserver(()=>{tops=plan.map(p=>p.el.getBoundingClientRect().top+scrollY);tops[0]=0}).observe(document.body);
const at=y=>{let k=0;while(k<tops.length-1&&y>=tops[k+1])k++;
  const half=i=>Math.min(H*.45,(tops[i]-tops[i-1])/2,((tops[i+1]||tops[i]+H*2)-tops[i])/2);
  if(k<tops.length-1){const z=half(k+1),d=y-tops[k+1]+z;if(d>0)return[k,k+1,d/(2*z)]}
  if(k>0){const z=half(k),d=y-tops[k]+z;if(d<2*z)return[k-1,k,d/(2*z)]}
  return[k,k,0]};
const mouse=[9,9,0];let over=0,pulse=9,pc=[9,9],mx=0,my=0;
addEventListener('pointermove',e=>{mouse[0]=e.clientX/W*2-1;mouse[1]=1-e.clientY/H*2;mx=mouse[0];my=mouse[1];over=1},{passive:true});
document.addEventListener('pointerleave',()=>{over=0});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')over=0});addEventListener('pointercancel',()=>{over=0});
addEventListener('pointerdown',e=>{pc=[e.clientX/W*2-1,1-e.clientY/H*2];pulse=0},{passive:true});
/* The initials settle into the free space beside the last contact link */
const spot=$('.links a:last-child'),area=$('.links'),nameAt=plan[plan.length-1],nameBase=nameAt.v.slice();
const settle=()=>{const a=spot.getBoundingClientRect(),b=area.getBoundingClientRect(),room=b.right-a.right,fit=Math.min(1,.42+W/H*.42);
  const h=Math.min(a.height*.82,(room-24)/2.5);if(room<120){nameAt.v=nameBase.slice();nameAt.v[5]=.3;return}
  nameAt.v[0]=((a.right+room/2)/W*2-1)*(W/H)/.5476/fit;nameAt.v[1]=(1-(a.top+a.height/2)/H*2)/.5476;nameAt.v[5]=nameBase[5];nameAt.v[2]=h/(1.12*.2738*H)/fit};
let sy=scrollY,ang=0,tilt=.28,gx=0,gy=0,last=0,T=0,slow=0,frames=0,run=0;
const frame=now=>{run=requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;T+=dt;
  if(++frames<120&&raw>.03&&raw<.2&&++slow===40&&cap>1){cap=1;size()}
  const ps=sy;sy=lerp(sy,scrollY,1-Math.exp(-dt*7));if(Math.abs(sy-scrollY)>H*3)sy=scrollY;const vel=clamp((sy-ps)/H/dt,-3,3);
  const[i,j,m]=at(sy+H*.5),e=ease(clamp(m)),P=plan[i],Q=plan[j];if(Q===nameAt&&spot)settle();const c=P.v.map((v,n)=>lerp(v,Q.v[n],e));
  const spin=clamp(c[3]);ang+=dt*(.16*c[3]+vel*.9*spin);const home=Math.round(ang/TAU)*TAU;ang+=(home-ang)*(1-spin)*(1-Math.exp(-dt*3));
  tilt=lerp(tilt,c[4],1-Math.exp(-dt*4));gx=lerp(gx,mx,1-Math.exp(-dt*3));gy=lerp(gy,my,1-Math.exp(-dt*3));mouse[2]=lerp(mouse[2],over,1-Math.exp(-dt*6));pulse+=dt;
  const asp=W/H,B=store[Q.s],S=store[P.s];
  gl.clear(gl.COLOR_BUFFER_BIT);point(0,S.p,3);point(1,B.p,3);point(2,rb,1);
  gl.uniform1f(U.m,clamp(m));gl.uniform1f(U.t,T);gl.uniform1f(U.asp,asp);gl.uniform1f(U.px,dpr);gl.uniform1f(U.land,c[6]);gl.uniform1f(U.travel,sy/H*.9+T*.05);gl.uniform1f(U.fit,Math.min(1,.42+asp*.42));
  gl.uniform4f(U.pos,c[0],c[1],c[2],0);gl.uniform2f(U.rot,ang+gx*.22,tilt-gy*.12);gl.uniform3f(U.mouse,mouse[0],mouse[1],mouse[2]);gl.uniform2f(U.pc,pc[0],pc[1]);gl.uniform1f(U.pt,pulse);gl.uniform1f(U.ps,Math.max(0,1-pulse/1.6));
  gl.uniform1f(U.dot,1);gl.uniform1f(U.al,c[5]*.95);gl.drawArrays(gl.POINTS,0,N);
  const link=(g,k)=>{if(k<.02)return;gl.uniform1f(U.dot,0);gl.uniform1f(U.al,c[5]*.34*k);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.e);gl.drawElements(gl.LINES,g.n,gl.UNSIGNED_SHORT,0)};
  if(i===j)link(S,1);else{link(S,clamp(1-m*4));link(B,clamp(m*4-3))}};
const go=()=>{cancelAnimationFrame(run);if(!document.hidden){last=performance.now();run=requestAnimationFrame(frame)}};
document.addEventListener('visibilitychange',go);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(run);cv.remove()});go();
requestAnimationFrame(()=>cv.classList.add('on'));
})();
