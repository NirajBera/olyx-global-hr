const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* menu */
const bg=$('.burger'),nv=$('#nav'),dd=$('.dd');bg.onclick=()=>bg.setAttribute('aria-expanded',nv.classList.toggle('open'));nv.onclick=e=>{if(e.target.closest('a')){nv.classList.remove('open');bg.setAttribute('aria-expanded',false);dd.open=false}};
document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')dd.open=false});

/* the table: pick the empty seat */
const T=$('#table'),R=[['Chief Executive Officer','CEO'],['Chief Financial Officer','CFO'],['Chief Operating Officer','COO'],['Chief HR Officer','CHRO'],['Independent Director','Independent Director'],['Head of Supply Chain','Supply Chain'],['Head of R&D','R&D'],['Head of Sales','Sales']];
let cur=1,tick,setRole=()=>{};
if(T){
 const tone=['#2f5f94','#24476f','#4c7fb5','#3a6a9f','#1d3b60','#5b8cc0','#2b578a','#41729f'];
 const skin=['#c98f64','#e0ac84','#a86f48','#d79f74','#8d5a3a','#c58b60','#e6b78f','#b67c52'],hair=['#8c8f96','#1d1a1c','#2a1d18','#17171a','#c9ccd1','#1b1718','#4a2f22','#221b1a'];const mk=()=>{const v=innerWidth<=700,W=v?400:1330,H=v?640:470,tx=v?120:210,ty=v?130:150,tw=v?160:910,th=v?380:170;
  // x, y, angle (0 = sits on the far side, facing down to the table), label x, y, anchor
  const P=v?[[200,96,0,200,24],[88,212,-90,88,264],[88,336,-90,88,388],[88,460,-90,88,512],[200,544,180,200,628],[312,460,90,312,512],[312,336,90,312,388],[312,212,90,312,264]]
   :[[172,235,-90,62,241],[400,112,0,400,26],[665,112,0,665,26],[930,112,0,930,26],[1158,235,90,1290,241],[930,358,180,930,456],[665,358,180,665,456],[400,358,180,400,456]];
  T.setAttribute('viewBox',v?`0 0 400 640`:`0 0 1350 470`);
  T.innerHTML=`<rect class="td" x="${tx+6}" y="${ty+14}" width="${tw}" height="${th}" rx="${v?44:60}"/>`+P.map(([x,y,a,lx,ly],i)=>{const n=!v&&(i===4||i===0),l=R[i][1],t=l==='Independent Director'&&!v?`<tspan x="${lx}" dy="-8">Independent</tspan><tspan x="${lx}" dy="21">Director</tspan>`:l;return `<g class="seat${i===cur?' on':''}" data-i="${i}" role="button" tabindex="0" aria-pressed="${i===cur}" aria-label="${R[i][0].replace('&','&amp;')}"><rect class="hit" x="${x-52}" y="${y-52}" width="104" height="104" rx="10"/><g transform="translate(${x} ${y}) rotate(${a}) scale(${v?1.5:1.9})"><g class="c"><rect class="cs" x="-17" y="-13" width="34" height="30" rx="8"/><rect class="cb" x="-19" y="-21" width="38" height="10" rx="5"/></g><g class="p" style="--tone:${tone[i]}"><path class="ar" d="M-17 1C-19 9-15 16-8 19M17 1C19 9 15 16 8 19"/><rect class="sh" x="-20" y="-8" width="40" height="15" rx="7.5"/><circle cx="0" cy="3.2" r="7.4" fill="${skin[i]}"/><path d="M-7.6 2.6a7.6 7.6 0 1 1 15.2 0C5 -.6-5-.6-7.6 2.6Z" fill="${hair[i]}"/></g></g><text x="${lx}" y="${ly}" text-anchor="middle">${t.replace('&D','&amp;D')}</text></g>`}).join('')+`<rect class="tt" x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="${v?44:60}" style="filter:drop-shadow(0 1px 2px #0b244722)"/>`+P.map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${v?1.5:1.9})"><rect class="pp" x="-12" y="${v?28:27}" width="24" height="17" rx="2"/>${i%3===1?`<circle class="pp" cx="21" cy="${v?34:33}" r="4.6"/>`:''}</g>`).join('');
  $$('.seat',T).forEach(s=>{const i=+s.dataset.i;s.onclick=()=>{stop();pick(i)};s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();pick(i)}}})};
 const hr=$('#hr');let ty;
 const pick=i=>{cur=i;$$('.seat',T).forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-pressed',k===i)});const w=R[i][0]+'?';clearInterval(ty);if(calm){hr.textContent=w;return}let n=0;hr.style.opacity=1;ty=setInterval(()=>{hr.textContent=w.slice(0,++n)||' ';if(n>=w.length)clearInterval(ty)},22)};
 const sb=$('#stop'),stop=()=>{clearInterval(tick);tick=0;sb.textContent='Play'},play=()=>{sb.textContent='Pause';tick=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)pick((cur+3)%8)},4200)};
 sb.onclick=()=>tick?stop():play();mk();let nar=innerWidth<=700;addEventListener('resize',()=>{if(nar!==innerWidth<=700){nar=!nar;mk()}});calm?stop():play();
 $('#hb').onclick=()=>{stop();setRole(R[cur][0])};
}

/* the search: a crowd becomes one person at the table */
const cv=$('#crowd');
if(cv){const x=cv.getContext('2d'),li=$$('.sg li'),N=230,rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77),ppl=[];let W=0,H=0,S=1,raf=0,vis=false;
 const tones=['#9db6d1','#86a5c6','#b4c8dd','#a7bed7'],PK=[137,41,88],TEN=Array.from({length:12},(_,i)=>[137,41,88,12,60,101,150,177,199,23,119,210][i]);
 for(let i=0;i<N;i++)ppl.push({u:rnd(),v:rnd(),a:rnd()*6.28,s:rnd()*6.28,t:tones[i%4],m:TEN.includes(i)||i%5===0});
 // spread evenly so nobody stands on anybody
 {const c=20;ppl.forEach((p,i)=>{p.u=(i%c+.5+(p.u-.5)*.62)/c;p.v=((i/c|0)+.5+(p.v-.5)*.62)/12})}
 const SK=['#c98f64','#e0ac84','#a86f48','#d79f74','#8d5a3a','#e6b78f'],HA=['#1d1a1c','#2a1d18','#8c8f96','#17171a','#4a2f22','#221b1a','#c9ccd1'];
 const man=(px,py,a,s,t,n,al,arm)=>{if(al<=.01)return;x.save();x.globalAlpha=al;x.translate(px,py);x.rotate(a);x.scale(s,s);if(arm){x.strokeStyle=t;x.lineWidth=6.5;x.lineCap='round';x.beginPath();x.moveTo(-17,1);x.bezierCurveTo(-19,9,-15,16,-8,19);x.moveTo(17,1);x.bezierCurveTo(19,9,15,16,8,19);x.stroke()}x.fillStyle=t;x.beginPath();x.roundRect(-20,-8,40,15,7.5);x.fill();x.fillStyle=SK[n%6];x.beginPath();x.arc(0,3.2,7.4,0,7);x.fill();x.fillStyle=HA[n%7];x.beginPath();x.moveTo(-7.6,2.6);x.arc(0,2.6,7.6,Math.PI,0);x.bezierCurveTo(5,-.6,-5,-.6,-7.6,2.6);x.fill();x.restore()};
 const chair=(px,py,a,s,g,al)=>{x.save();x.globalAlpha=al;x.translate(px,py);x.rotate(a);x.scale(s,s);x.fillStyle=g?'#f0b429':'#c3d3e6';x.beginPath();x.roundRect(-17,-13,34,30,8);x.fill();x.fillStyle=g?'#c98d10':'#8fa9c6';x.beginPath();x.roundRect(-19,-21,38,10,5);x.fill();x.restore()};
 const e=v=>v<=0?0:v>=1?1:v*v*(3-2*v),mix=(a,b,k)=>a+(b-a)*k;
 let shown=-1;
 const draw=t=>{raf=0;const f=innerHeight*(innerWidth<=900?.8:.5);let g=0;li.forEach((l,i)=>{const r=l.getBoundingClientRect(),c=r.top+(innerWidth<=900?0:r.height/2);if(c<f+4)g=i;l.dataset.c=c});
  const c0=+li[g].dataset.c,c1=g<4?+li[g+1].dataset.c:c0+1,p=Math.min(4,g+Math.max(0,Math.min(1,(f-c0)/(c1-c0||1)))),on=Math.round(p);if(on!==shown){shown=on;li.forEach((l,i)=>l.classList.toggle('on',i===on))}
  const k1=e((p-.35)/.6),k2=e((p-1.3)/.65),k3=e((p-2.3)/.65),k4=e((p-3.25)/.65),w=calm?0:t/1000;
  x.clearRect(0,0,W,H);
  // table
  const tw=Math.min(W*.66,560*S),th=tw*.3,cx=W/2,cy=H*.57,q=S*1.25;if(k3>0){x.globalAlpha=k3;const off=(1-k3)*H*.35;x.save();x.translate(0,off);
   const st=[];for(let i=0;i<4;i++){const px=cx+(i-1.5)*tw*.235;st.push([px,cy-th/2-24*q,0],[px,cy+th/2+24*q,Math.PI])}
   st.forEach(([a,b,r],i)=>{const o=i===2;chair(a,b-(o?(1-k4)*26*q:0),r,q,o,k3);if(!o)man(a,b,r,q,i%2?'#2f5f94':'#4c7fb5',i*3+1,k3,1)});
   x.globalAlpha=k3;x.fillStyle='#e6edf6';x.beginPath();x.roundRect(cx-tw/2,cy-th/2,tw,th,34*S);x.fill();x.fillStyle='#fff';st.forEach(([a,b,r])=>{x.fillRect(a-14*q,r?cy+th/2-26*q:cy-th/2+8*q,28*q,18*q)});x.restore();x.globalAlpha=1}
  const sx=cx-.5*tw*.235,sy=cy-th/2-24*q;
  ppl.forEach((o,i)=>{let px=o.u*W+Math.sin(w*.5+o.s)*5,py=o.v*H+Math.cos(w*.42+o.s*2)*5,a=o.a+Math.sin(w*.4+o.s)*.18,s=S*.74,al=1,t=o.t;
   const j=TEN.indexOf(i),h=PK.indexOf(i);
   if(o.m){if(k1>.02){t=k1>.5?'#1561bd':o.t}s*=1+.12*k1}else{al=1-k1*.72}
   if(j<0){al*=1-k2;if(k2>0){const dx=o.u-.5,dy=o.v-.5;px+=dx*W*.5*k2;py+=dy*H*.5*k2}}
   else{const col=W<560?4:6,r=j/col|0,gx=cx+(j%col-(col-1)/2)*78*S,gy=H*.47+(r-(12/col-1)/2)*92*S;px=mix(px,gx,k2);py=mix(py,gy,k2);a=mix(a,0,k2);s=mix(s,S*1.3,k2);
    if(h<0)al*=1-e(k3*1.6);else{px=mix(px,sx+(h-1)*96*S,k3);py=mix(py,sy-112*S,k3);if(i===PK[1]){px=mix(px,sx,k4);py=mix(py,sy,k4);s=mix(s,q,k4);if(k3>.5)t='#0b2447'}else{al*=1-k4;px+=(h-1)*140*S*k4}}}
   man(px,py,a,s,t,i,al,i===PK[1]&&k4>.6)});
  if(vis&&!calm&&p<2)go()};
 const go=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;S=Math.max(.62,Math.min(1.15,Math.min(W/820,H/640)));cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);go()};
 new ResizeObserver(size).observe(cv);new IntersectionObserver(v=>{vis=v[0].isIntersecting;if(vis)go()}).observe(cv);addEventListener('scroll',()=>{if(vis)go()},{passive:true});
}

/* services: the photo follows the list */
const sl=$$('.sx a'),pi=$$('.pics img');
const show=i=>{if(pi[i].classList.contains('on'))return;pi.forEach(p=>{const o=p.classList.contains('on');p.classList.toggle('was',o);p.classList.remove('on')});pi[i].classList.add('on');sl.forEach((a,k)=>a.parentNode.classList.toggle('on',k===i))};
sl.forEach((a,i)=>{a.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)};a.onfocus=()=>show(i);a.onclick=()=>{if(a.hash&&a.getAttribute('href')==='#brief')setSvc(a.dataset.s)}});
if(sl.length&&matchMedia('(hover:none)').matches)addEventListener('scroll',()=>{let b=0,m=1e9;sl.forEach((a,i)=>{const d=Math.abs(a.getBoundingClientRect().top-innerHeight*.62);if(d<m){m=d;b=i}});if(m<200)show(b)},{passive:true});

/* roles */
const fb=$$('.fil button');fb.forEach(b=>b.onclick=()=>{fb.forEach(o=>o.setAttribute('aria-pressed',o===b));$$('.rl details').forEach(d=>d.hidden=!!b.dataset.f&&d.dataset.f!==b.dataset.f)});

/* career */
const cb=$$('.bar button'),cp=$('#cp');
if(cp){const set=b=>{cb.forEach(o=>{o.setAttribute('aria-selected',o===b);o.tabIndex=o===b?0:-1});$('h3',cp).textContent=`${b.dataset.t}, ${b.dataset.n}`;$('p',cp).textContent=b.dataset.d;cp.setAttribute('aria-labelledby',b.id)};cb.forEach((b,i)=>{b.onclick=()=>set(b);b.onpointerenter=e=>{if(e.pointerType==='mouse')set(b)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=cb[(i+d+cb.length)%cb.length];set(n);n.focus()}}});set(cb[4])}

/* the brief */
const bf=$('.bf'),ro=$('#role');
const put=(k,v,e)=>{const d=$('#b-'+k),n=v||e;if(d.textContent===n)return;d.textContent=n;d.classList.toggle('no',!v);d.classList.remove('hit');void d.offsetWidth;if(v)d.classList.add('hit')};
const upd=()=>{const g=n=>$(`[name=${n}]:checked`)?.value||'';put('svc',g('svc'),'Not chosen yet');put('role',ro.value.trim(),'Not written yet');put('sec',g('sec'),'Not chosen yet');put('loc',g('loc'),'Not chosen yet')};
const setSvc=v=>{const r=$$('[name=svc]').find(r=>r.value===v);if(r){r.checked=true;upd()}};setRole=v=>{ro.value=v;setSvc('Leadership Hiring');upd()};
bf.oninput=upd;upd();bf.onsubmit=e=>{e.preventDefault();const o=$('.ok');o.hidden=false;o.textContent='Demo only: nothing was sent. On the live site this brief would go to OLYX by email.'};
