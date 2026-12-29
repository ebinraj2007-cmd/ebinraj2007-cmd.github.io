const bar=document.getElementById('bar');
  addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});

  // parallax on hero (smooth)
  const mtn=document.getElementById('mtn'),hn=document.getElementById('hname');
  let ty=0,cur=0;
  addEventListener('scroll',()=>{ty=scrollY;},{passive:true});
  (function pl(){cur+=(ty-cur)*.12;if(mtn&&!document.documentElement.classList.contains('mo')){mtn.style.transform='translateY('+(cur*0.12)+'px)';hn.style.transform='translateY('+(cur*-0.06)+'px)';}requestAnimationFrame(pl);})();

  const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(sndOn&&e.target.classList.contains('pc'))tone(760,.06,'sine',.04);io.unobserve(e.target);}}),{threshold:.2,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.rv,.nfs').forEach(el=>io.observe(el));

  let AC=null,sndOn=false;const sbtn=document.getElementById('snd');
  function ensureAC(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return;}}if(AC.state==='suspended')AC.resume();}
  function tone(f,d,t,v){if(!sndOn)return;ensureAC();if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(v||.05,AC.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}
  function clickSnd(){if(!sndOn)return;tone(520,.05,'triangle',.055);setTimeout(()=>tone(880,.08,'sine',.035),16);}
  sbtn.addEventListener('click',()=>{sndOn=!sndOn;sbtn.classList.toggle('on',sndOn);sbtn.childNodes[1].textContent=sndOn?' Sound on':' Sound off';if(sndOn){ensureAC();tone(660,.12,'sine',.06);}});
  document.querySelectorAll('a,.pc').forEach(el=>el.addEventListener('mouseenter',()=>tone(900,.05,'sine',.025)));
  document.querySelectorAll('a,button').forEach(el=>{if(el.id==='snd')return;el.addEventListener('click',clickSnd);});
  // magnetic pull on interactive elements
  (function(){
    if(matchMedia('(pointer:coarse)').matches)return;
    document.querySelectorAll('nav a,.cta,.pacts a,.clinks a,#contact a,#snd,.pc').forEach(el=>{
      const soft=el.classList.contains('pc');const str=soft?0.12:0.4;
      el.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';el.style.willChange='transform';
      el.addEventListener('mouseenter',()=>tone(soft?440:620,.06,'sine',.035));
      el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);el.style.transform='translate('+(dx*str)+'px,'+(dy*str)+'px)'+(soft?'':' scale(1.04)');});
      el.addEventListener('mouseleave',()=>{el.style.transform='';});
    });
  })();
  // hover tones over What I do / Toolkit / Recognition & certs
  document.querySelectorAll('.svc>div').forEach(col=>{
    const notes=[523,587,659,740,830];
    col.querySelectorAll('li').forEach((li,i)=>li.addEventListener('mouseenter',()=>tone(notes[i%notes.length],.06,'sine',.035)));
    const h=col.querySelector('h4');if(h)h.addEventListener('mouseenter',()=>tone(392,.09,'triangle',.04));
  });

  if(matchMedia('(pointer:fine)').matches){
    document.body.classList.add('dcur');
    const d=document.createElement('div'),r=document.createElement('div');d.className='cd';r.className='cr';document.body.append(d,r);
    const NS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(NS,'svg');svg.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:95;pointer-events:none;mix-blend-mode:difference';
    svg.innerHTML='<defs><filter id="goof"><feGaussianBlur in="SourceGraphic" stdDeviation="16" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9"/></filter></defs>';
    const g=document.createElementNS(NS,'g');g.setAttribute('filter','url(#goof)');g.setAttribute('fill','#fff');svg.appendChild(g);document.body.appendChild(svg);
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
    const N=18,blobs=[],circ=[];
    for(let i=0;i<N;i++){const c=document.createElementNS(NS,'circle');c.setAttribute('r',Math.max(18,56-i*2.1));g.appendChild(c);circ.push(c);blobs.push({x:mx,y:my});}
    addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;d.style.left=mx+'px';d.style.top=my+'px';});
    (function lp(){
      rx+=(mx-rx)*.2;ry+=(my-ry)*.2;r.style.left=rx+'px';r.style.top=ry+'px';
      blobs[0].x+=(mx-blobs[0].x)*0.085;blobs[0].y+=(my-blobs[0].y)*0.085;circ[0].setAttribute('cx',blobs[0].x);circ[0].setAttribute('cy',blobs[0].y);
      for(let i=1;i<N;i++){const b=blobs[i],p=blobs[i-1];b.x+=(p.x-b.x)*0.45;b.y+=(p.y-b.y)*0.45;circ[i].setAttribute('cx',b.x);circ[i].setAttribute('cy',b.y);}
      requestAnimationFrame(lp);
    })();
    document.querySelectorAll('a,.pc,button').forEach(el=>{el.addEventListener('mouseenter',()=>r.classList.add('big'));el.addEventListener('mouseleave',()=>r.classList.remove('big'));});
  }

/* ── WEB DEVELOPMENT PAGE: live embeds ─────────────────────────────── */
(function(){
  const stages = document.querySelectorAll('.wd-stage[data-mode="live"]');
  if(!stages.length) return;

  // Fit an intrinsically-wide viewport into the stage: render the iframe at its
  // true CSS width, then scale the whole thing down. The site inside still
  // believes it is 1280px wide, so it renders its real desktop layout.
  function fit(st){
    const view = st.querySelector('.wd-view'), box = st.querySelector('.wd-fit');
    if(!box) return;
    const f = box.querySelector('iframe'); if(!f) return;
    const cw = view.clientWidth, ch = view.clientHeight;
    const want = st.dataset.vw || 'full';
    const W = want === 'full' ? Math.max(1280, cw) : parseInt(want, 10);
    const s = Math.min(1, cw / W);
    box.style.width  = Math.round(W * s) + 'px';
    box.style.height = ch + 'px';
    f.style.width  = W + 'px';
    f.style.height = Math.ceil(ch / s) + 'px';
    f.style.transform = s === 1 ? 'none' : 'scale(' + s + ')';
  }

  function boot(st){
    if(st.querySelector('.wd-fit')) return;
    const view = st.querySelector('.wd-view');
    const box = document.createElement('div'); box.className = 'wd-fit';
    const load = document.createElement('div'); load.className = 'wd-load';
    const f = document.createElement('iframe');
    f.className = 'wd-if';
    f.title = st.dataset.name + ', running live';
    f.setAttribute('referrerpolicy', 'no-referrer');
    if(st.dataset.allow) f.setAttribute('allow', st.dataset.allow);
    box.appendChild(load); box.appendChild(f); view.appendChild(box);
    st.classList.add('wd-on');
    arm(st, f);
    f.src = st.dataset.src;
    fit(st);
  }

  // A cross-origin frame that refuses to load still fires `load` in some
  // browsers, so the timer is a backstop, not the primary signal.
  function arm(st, f){
    st.classList.remove('wd-ready','wd-broke');
    const t = setTimeout(function(){ st.classList.add('wd-broke'); }, 12000);
    f.addEventListener('load', function(){
      clearTimeout(t);
      st.classList.add('wd-ready');
      st.classList.remove('wd-broke');
    }, {once:true});
  }

  stages.forEach(function(st){
    const view = st.querySelector('.wd-view');
    // Pick the widest viewport that still renders above ~87% scale. A 1280px
    // page squeezed into a 350px column is a screenshot, not something usable.
    const cw = view.clientWidth;
    const pick = cw < 760 ? '390' : cw < 1000 ? '820' : 'full';
    if(pick !== 'full'){
      st.dataset.vw = pick;
      const b = st.querySelector('.wd-w[data-w="' + pick + '"]');
      if(b){ st.querySelectorAll('.wd-w').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false');});
             b.classList.add('on'); b.setAttribute('aria-pressed','true'); }
    }
    st.addEventListener('click', function(e){
      const launch = e.target.closest('.wd-launch');
      if(launch){ boot(st); return; }
      const w = e.target.closest('.wd-w');
      if(w){
        st.dataset.vw = w.dataset.w;
        st.querySelectorAll('.wd-w').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false');});
        w.classList.add('on'); w.setAttribute('aria-pressed','true');
        fit(st);
        return;
      }
      if(e.target.closest('.wd-re')){
        const f = st.querySelector('.wd-if');
        if(f){ st.classList.remove('wd-ready'); arm(st, f); f.src = st.dataset.src; }
        else boot(st);
      }
    });
  });

  let rt;
  addEventListener('resize', function(){
    clearTimeout(rt);
    rt = setTimeout(function(){ stages.forEach(fit); }, 140);
  });
})();

/* ── SEO & SOCIAL: play button on the video ────────────────────────── */
(function(){
  const v=document.getElementById('seovid'); if(!v) return;
  const b=v.parentNode.querySelector('.seo-play');
  b.addEventListener('click',()=>{v.controls=true;b.hidden=true;v.play().catch(()=>{});v.focus();});
  v.addEventListener('play',()=>{v.controls=true;b.hidden=true;});
  v.addEventListener('ended',()=>{v.currentTime=0;v.controls=false;b.hidden=false;v.load();});
})();

/* ── WORK: SLIDESHOW ───────────────────────────────────────────────── */
(function(){
  const show=document.getElementById('show'); if(!show) return;
  const stage=show.querySelector('.stage'), dock=show.querySelector('.dock');
  const slides=[...stage.children], keys=[...dock.children], pp=document.getElementById('showpp');
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let i=0, off=calm; const why=new Set(['away']);
  const hold=(k,on)=>{ on?why.add(k):why.delete(k); show.classList.toggle('hold',why.size>0); clip(); };
  // Only the open slide's film plays, and only while it can be seen.
  function clip(){ slides.forEach((s,n)=>{ const v=s.querySelector('video'); if(!v) return;
    if(n===i&&!why.has('away')&&!calm) v.play().catch(()=>{}); else v.pause(); }); }
  function still(on){ off=on; show.classList.toggle('still',on); stage.setAttribute('aria-live',on?'polite':'off');
    pp.setAttribute('aria-label',on?'Play the slideshow':'Pause the slideshow'); }
  const warm=n=>slides[(n+slides.length)%slides.length].querySelectorAll('img').forEach(m=>{ (new Image()).src=m.src; });
  function go(n){
    n=(n+slides.length)%slides.length; if(n===i) return;
    const a=slides[i], b=slides[n], from=keys[i], to=keys[n]; i=n;
    slides.forEach(s=>{ s.getAnimations({subtree:true}).forEach(x=>x.cancel()); if(s!==a&&s!==b) s.hidden=true; });
    keys.forEach((k,m)=>m===n?k.setAttribute('aria-current','true'):k.removeAttribute('aria-current'));
    b.hidden=false; stage.style.setProperty('--sc',b.style.getPropertyValue('--c'));
    dock.scrollTo({left:to.offsetLeft-dock.clientWidth/2+to.offsetWidth/2,behavior:calm?'auto':'smooth'});
    if(calm){ a.hidden=true; clip(); warm(n+1); return; }
    // A project opens out of its icon and closes back into it.
    const way=(el,icon)=>{ const r=el.getBoundingClientRect(), q=icon.getBoundingClientRect(); return `translate(${q.left+q.width/2-r.left-r.width/2}px,${q.top-r.top-r.height/2}px) scale(.06)`; };
    const oa=a.querySelector('.sl-art'), ob=b.querySelector('.sl-art'), pa=way(oa,from), pb=way(ob,to);
    a.querySelector('.sl-t').animate({opacity:[1,0]},{duration:140,fill:'forwards'});
    oa.animate({transform:['none',pa],opacity:[1,1,0]},{duration:360,easing:'cubic-bezier(.6,0,.9,.5)',fill:'forwards'}).onfinish=()=>{ if(slides[i]!==a) a.hidden=true; };
    ob.animate({transform:[pb,'none'],opacity:[0,1,1]},{duration:520,delay:150,easing:'cubic-bezier(.16,.9,.24,1)',fill:'backwards'});
    b.querySelector('.sl-t').animate({opacity:[0,1],transform:['translateY(10px)','none']},{duration:380,delay:360,easing:'ease-out',fill:'backwards'});
    clip(); warm(n+1);
  }
  dock.addEventListener('animationend',e=>{ if(e.animationName==='dkp'&&!off) go(i+1); });
  keys.forEach((k,n)=>k.addEventListener('click',()=>go(n)));
  show.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(i+ +b.dataset.go)));
  pp.addEventListener('click',()=>still(!off));
  show.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); go(i+(e.key==='ArrowRight'?1:-1)); if(dock.contains(document.activeElement)) keys[i].focus(); } });
  show.addEventListener('pointerenter',e=>{ if(e.pointerType==='mouse') hold('hover',true); });
  show.addEventListener('pointerleave',()=>hold('hover',false));
  show.addEventListener('focusin',e=>{ if(e.target.matches(':focus-visible')) hold('focus',true); });
  show.addEventListener('focusout',()=>hold('focus',false));
  // Swipe
  let x0=null,y0=0; stage.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'){ x0=e.clientX; y0=e.clientY; } });
  stage.addEventListener('pointerup',e=>{ if(x0===null) return; const d=e.clientX-x0; if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-y0)*1.4) go(i+(d<0?1:-1)); x0=null; });
  stage.addEventListener('pointercancel',()=>x0=null);
  // Icons grow under the pointer
  if(matchMedia('(hover:hover) and (min-width:1061px)').matches&&!calm){
    dock.addEventListener('pointermove',e=>keys.forEach(k=>{ const r=k.getBoundingClientRect(), d=Math.abs(e.clientX-r.left-r.width/2); k.style.setProperty('--s',(1+.52*Math.max(0,1-d/130)**1.4).toFixed(3)); }));
    dock.addEventListener('pointerleave',()=>keys.forEach(k=>k.style.removeProperty('--s')));
  }
  new IntersectionObserver(es=>{ const on=es[0].isIntersecting; hold('away',!on); if(on) warm(i+1); },{threshold:.35}).observe(stage);
  still(off);
})();

/* ── REEL: plays silently in view, with sound when asked ───────────── */
(function(){
  const v=document.getElementById('reelv'), b=document.getElementById('reelb'); if(!v) return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches; let loud=false;
  new IntersectionObserver(es=>{ if(es[0].isIntersecting){ if(!loud&&!calm) v.play().catch(()=>{}); } else v.pause(); },{threshold:.4}).observe(v);
  b.addEventListener('click',()=>{ loud=true; v.muted=false; v.loop=false; v.controls=true; v.currentTime=0; b.hidden=true; v.play(); v.focus(); });
  v.addEventListener('ended',()=>{ loud=false; v.muted=true; v.loop=true; v.controls=false; b.hidden=false; });
})();
/* the cursor effect waits for the mouse, so it never rests on a picture */
addEventListener('pointermove',()=>document.body.classList.add('mv'),{once:true,passive:true});

/* ── FILMS: each plays silently while it is on screen ──────────────── */
(function(){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const io=new IntersectionObserver(es=>es.forEach(x=>{ const v=x.target; if(x.isIntersecting){ if(!v._off) v.play().catch(()=>{}); } else v.pause(); }),{threshold:.45});
  document.querySelectorAll('.flm').forEach(f=>{ const v=f.querySelector('video'), b=f.querySelector('.flm-b');
    const set=()=>{ f.classList.toggle('off',!!v._off); b.setAttribute('aria-label',(v._off?'Play: ':'Pause: ')+b.dataset.f); };
    v._off=calm; set(); b.addEventListener('click',()=>{ v._off=!v._off; v._off?v.pause():v.play().catch(()=>{}); set(); }); io.observe(v); });
})();

/* ── CUSTOM APPS: the steps are chapters of the film ───────────────── */
(function(){
  const v=document.getElementById('appv'), b=document.getElementById('appp'); if(!v) return;
  const S=[...document.querySelectorAll('.app-s button')], at=S.map(x=>+x.dataset.at);
  const from=t=>{ b.hidden=true; v.controls=true; const go=()=>{ v.currentTime=t; v.play().catch(()=>{}); }; if(v.readyState) go(); else { v.addEventListener('loadedmetadata',go,{once:true}); v.preload='auto'; v.load(); } };
  b.addEventListener('click',()=>{ from(0); v.focus(); });
  S.forEach((x,k)=>x.addEventListener('click',()=>{ from(at[k]); const r=v.getBoundingClientRect(); if(r.top<70||r.bottom>innerHeight) v.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); }));
  v.addEventListener('timeupdate',()=>{ const t=v.currentTime; let k=-1; at.forEach((a,m)=>{ if(t>=a-.05) k=m; }); S.forEach((x,m)=>{ m===k?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'); x.style.setProperty('--p',m===k?Math.min(1,(t-at[k])/((at[k+1]||v.duration)-at[k])).toFixed(3):0); }); });
  v.addEventListener('ended',()=>{ v.controls=false; b.hidden=false; });
  new IntersectionObserver(es=>{ if(!es[0].isIntersecting) v.pause(); }).observe(v);
})();

/* ── PHONE MENU ────────────────────────────────────────────────────── */
(function(){
  const nl=document.querySelector('nav .nl'); if(!nl||!window.HTMLDialogElement) return;
  const b=document.createElement('button'); b.type='button'; b.className='mb'; b.textContent='Menu'; b.setAttribute('aria-haspopup','dialog'); nl.after(b); document.documentElement.classList.add('has-mb');
  const d=document.createElement('dialog'); d.className='mm'; d.setAttribute('aria-label','Menu');
  const top=document.createElement('div'); top.className='mm-t'; const n=document.createElement('span'); n.className='brand'; n.append(document.createElement('i'),' EBIN RAJ'); const x=document.createElement('button'); x.type='button'; x.textContent='Close'; top.append(n,x);
  const l=document.createElement('div'); l.className='mm-l'; nl.querySelectorAll('a').forEach(a=>{ const c=document.createElement('a'); c.href=a.getAttribute('href'); c.textContent=a.textContent; l.append(c); });
  const w=document.createElement('a'); w.className='mm-w'; w.href='https://wa.me/971554016987'; w.target='_blank'; w.rel='noopener'; w.textContent='Message me on WhatsApp';
  d.append(top,l,w); document.body.append(d);
  b.addEventListener('click',()=>d.showModal()); x.addEventListener('click',()=>d.close()); d.addEventListener('click',e=>{ if(e.target.closest('a')) d.close(); });
  matchMedia('(min-width:901px)').addEventListener('change',e=>{ if(e.matches&&d.open) d.close(); });
})();

/* ── MOTION ────────────────────────────────────────────────────────── */
(function(){
  const R=document.documentElement; window.MOTION=1; if(!R.classList.contains('mo')) return;
  const $=(q,r=document)=>[...r.querySelectorAll(q)], cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=x=>x*x*(3-2*x);
  // Put every word (or letter) of a heading in its own box, keeping the text itself.
  function split(el,letters){ let i=0; const walk=n=>{ [...n.childNodes].forEach(c=>{ if(c.nodeType===3){ const f=document.createDocumentFragment();
      c.data.split(letters?/(?=.)/:/(\s+)/).forEach(t=>{ if(!t) return; if(/^\s+$/.test(t)){ f.append(letters?'\u00a0':t); return; } const o=document.createElement('span'), s=document.createElement('span'); o.className='w'; s.textContent=t; s.style.setProperty('--i',i++); o.append(s); f.append(o); });
      c.replaceWith(f); } else if(c.nodeType===1&&c.tagName!=='BR') walk(c); }); }; walk(el); el.style.setProperty('--n',i); }
  const own=e=>{ const r=e.closest('.rv'); if(r) r.classList.add('sx'); };

  // 1. Things that appear once, a few at a time
  const late=new Map();
  const io=new IntersectionObserver(es=>{ let k=0; es.filter(x=>x.isIntersecting).sort((a,b)=>a.target.compareDocumentPosition(b.target)&4?-1:1).forEach(x=>{ const e=x.target, g=late.get(e)||0; io.unobserve(e);
      e.style.setProperty('--d',Math.min(k++*g,700)+'ms'); e.classList.add('m-on'); if(e._go) e._go();
      if(g) setTimeout(()=>e.classList.remove('m-up','m-in','m-pop','m-on'),Math.min(k*g,700)+950); }); },{rootMargin:'0px 0px -9% 0px'});
  const pop=(q,c,gap)=>$(q).forEach(e=>{ own(e); e.classList.add(c); late.set(e,gap); io.observe(e); });
  $('.pjh h1').forEach(h=>split(h));
  $('.pj h2,.whead h2,.reel-h h2,.apps-h h2,.app-mh').forEach(h=>{ own(h); split(h); const p=h.closest('.whead')||h; h.classList.add('hd'); h._go=()=>p.classList.add('m-on'); io.observe(h); });
  pop('.dock .dk','m-pop',45); pop('.app-s li','m-in',70); pop('.app-m a','m-up',70); pop('.seol>div','m-in',90); pop('.seow li','m-in',70); pop('.stt','m-pop',26); pop('.svc li','m-in',45); pop('.clinks a','m-pop',70); pop('.pj-num>div','m-up',90); pop('.pj-in li','m-up',45); pop('.gal-s li','m-in',90); pop('.reel-b,.fw-t,.fg article h3,.fg article p,.app-n,.apps-h p,.bxf,.seoc h3,.seoc>p,.seo-go a','m-up',60);
  // Numbers count up to the real figure
  $('.seol dt').forEach(d=>{ const t=d.textContent, n=+t.replace(/,/g,''); if(!n) return; const row=d.parentElement; row._go=()=>{ const t0=performance.now(), T=1100; (function f(now){ const u=cl((now-t0)/T); d.textContent=u<1?Math.round(n*(1-Math.pow(1-u,3))).toLocaleString('en-US'):t; if(u<1) requestAnimationFrame(f); })(t0); }; });

  // 2. Things tied to the scroll position
  const S=[], add=(q,c,a,b,at)=>$(q).forEach(e=>{ own(e); if(c) e.classList.add(c); S.push({e,a,b,at,v:-1}); });
  add('.reel-f','m-st',1.02,.62,.5); add('.stage','m-st',1.02,.64,.5); add('.fw .flm','m-st',1.02,.6,.5); add('.app-v','m-st',1,.62,.5);
  add('.fg article:nth-child(1) .flm','m-sl3',1.02,.62,.5); add('.fg article:nth-child(2) .flm','m-sr3',1.02,.62,.5); add('.seov-f','m-sl3',1.05,.62,.4);
  add('.apps','',1,.45,0);
  $('.state').forEach(x=>{ const hs=$('h2',x); let k=0; hs.forEach(h=>{ own(h); split(h); }); const all=$('h2 .w>span',x); all.forEach(s=>s.style.setProperty('--i',k++)); x.style.setProperty('--n',k); hs.forEach(h=>{ h.classList.add('lit'); h.style.removeProperty('--n'); }); S.push({e:x,a:.86,b:.42,at:.5,v:-1}); });
  $('.contact h2').forEach(h=>{ own(h); split(h); h.classList.add('hd'); io.observe(h); });
  $('.fname div').forEach(d=>{ split(d,true); S.push({e:d,a:1.02,b:.8,at:.4,v:-1,end:true}); });

  // 3. The landing scene: three screens stand up, then turn into a row of every project
  const pin=document.querySelector('.hero-pin'), hero=pin&&pin.querySelector('.hero'), rise=hero&&hero.querySelector('.rise');
  const K=rise?[...rise.querySelectorAll('.crd')].sort((a,b)=>a.dataset.i-b.dataset.i):[], N=K.length, pk=document.getElementById('pk');
  let pinTop=0, pinA=1, step=1, vh=innerHeight, g={}, boxes=[];
  let pos=0, off=0, hand=null, still=true, now=0, stillT=0, handT=0;
  const top=e=>{ let y=0; while(e){ y+=e.offsetTop; e=e.offsetParent; } return y; };
  function measure(){
    vh=innerHeight; const vw=R.clientWidth;
    if(hero){ const hh=hero.offsetHeight, small=vw<=680, st=Math.min(0,vh-hh); pinA=Math.round(vh*(small?.7:.95)); step=Math.round(vh*(small?.2:.24));
      pin.style.setProperty('--hh',hh+'px'); pin.style.setProperty('--pin',Math.round(pinA+step*(N-1)+vh*.14)+'px'); hero.style.setProperty('--ht',st+'px'); pinTop=top(pin)-st; pin.style.setProperty('--row',(pinA-st+4)+'px');
      const ry=rise.offsetTop+st, rx=rise.offsetLeft; boxes=K.map(f=>({w:f.offsetWidth,h:f.offsetHeight,cx:rx+f.offsetLeft+f.offsetWidth/2,by:ry+f.offsetTop+f.offsetHeight}));
      const nav=76, bar=pk.offsetHeight+(small?26:34), H=vh-nav-bar, tall=small||vh>vw*1.15, low=tall?.12:.05, W=Math.min(vw*(small?.84:tall?.7:.56),(H-24)/(.67+low));
      g={x:vw/2,y:nav+H/2-W*low/2,W,s1:W*(tall?.6:.77),s2:W*(tall?.3:.42),turn:tall?16:26,far:tall?1.95:2.75,fall:tall?Math.min(W*.68,Math.max(0,H/2-W*.27)):0}; }
    S.forEach(o=>{ o.y=top(o.e); o.h=o.e.offsetHeight; }); kick();
  }
  let cur=scrollY, on=false, first=true, t0=0;
  // How far each card is from the middle, the short way round
  const from=i=>{ const d=((i-pos+N/2)%N+N)%N-N/2; return d; };
  const flat=u=>{ const a=Math.floor(u); return a+ease(cl((u-a-.2)/.6)); };
  function row(dt,q,u){
    const p=ease(cl(q/.82)); if(p<.5&&!hand) off=N*Math.round(off/N);
    const goal=hand?hand.pos:(still?Math.round(u):flat(u))+off; if(hand||first) pos=goal; else { pos+=(goal-pos)*(1-Math.pow(.85,dt/16.7)); if(Math.abs(goal-pos)<.0008) pos=goal; }
    K.forEach((f,i)=>{ const d=from(i), a=Math.abs(d), s=Math.sign(d), b=boxes[i], main=!f.classList.contains('x'), n=Math.min(a,1);
      const seen=cl((g.far-a)/.9), op=main?1-p+p*seen:seen*cl((p-.55)/.45); if(op<.01){ if(f._o!==0){ f._o=0; f.style.visibility='hidden'; } return; }
      const G=g.W*(1-n*.25-Math.max(0,a-1)*.13)/b.w, X=g.x+s*(n*g.s1+Math.max(0,a-1)*g.s2), Y=g.y+d*g.fall, tilt=f.classList.contains('r1')?-5:f.classList.contains('r3')?5:0;
      f.style.transform=`translate3d(${(p*(X-b.cx)).toFixed(1)}px,${(p*(Y+b.h*G/2-b.by)).toFixed(1)}px,0) rotateZ(${((1-p)*tilt).toFixed(2)}deg) rotateX(${((1-p)*20).toFixed(2)}deg) rotateY(${(p*-s*(n*g.turn+Math.max(0,a-1)*8)).toFixed(2)}deg) scale(${(1+p*(G-1)).toFixed(4)})`;
      f.style.zIndex=main&&p<.5?(i===0?3:1):60-Math.round(a*10); f.style.opacity=op.toFixed(3); if(f._o!==1){ f._o=1; f.style.visibility='visible'; }
      const lit=cl(1-a*2.4); f.style.setProperty('--k',(i===0?1-p+p*lit:p*lit).toFixed(3)); f.style.setProperty('--b',p.toFixed(3)); });
    const c=((Math.round(pos)%N)+N)%N; if(c!==now){ now=c; const f=K[c]; document.getElementById('pkn').textContent=f.dataset.n; document.getElementById('pkl').textContent=f.dataset.l; document.getElementById('pko').href=f.getAttribute('href'); document.getElementById('pkc').textContent=c+1; K.forEach((x,i)=>x.tabIndex=i===c?0:-1); }
    const open=q>.86; if(open!==hero._open){ hero._open=open; hero.classList.toggle('row',open); }
    return hand||pos!==goal; }
  function draw(t){
    const y=scrollY, dt=t0&&t>t0?Math.min(50,t-t0):16.7; t0=t; cur=first?y:cur+(y-cur)*.2; if(Math.abs(y-cur)<.4) cur=y; let busy=cur!==y;
    if(hero){ const q=cl((cur-pinTop)/pinA), u=cl((cur-pinTop-pinA)/step,0,N-1); if(q!==hero._q){ hero._q=q; hero.style.setProperty('--q',q.toFixed(4)); hero.style.setProperty('--p',ease(cl(q/.82)).toFixed(4)); hero.classList.toggle('gone',q>.4); }
      if(cur<pinTop+pinA+step*N+vh*1.2&&row(dt,q,u)) busy=true; }
    first=false;
    const max=R.scrollHeight-vh;
    S.forEach(o=>{ // from: its anchor line enters at a·vh, to: reaches b·vh
      const line=o.y+o.h*o.at, a=o.y-vh*o.a+0, b=Math.min(line-vh*o.b,max-2), v=cl((cur-a)/Math.max(1,b-a)); if(v===o.v) return; o.v=v; const e=o.e;
      e.style.setProperty('--v',ease(v).toFixed(4)); e.classList.toggle('m-done',v>=1); });
    if(busy) requestAnimationFrame(draw); else { on=false; t0=0; }
  }
  function kick(){ if(!on){ on=true; requestAnimationFrame(draw); } }
  addEventListener('scroll',()=>{ still=false; clearTimeout(stillT); stillT=setTimeout(()=>{ still=true; kick(); },170); kick(); },{passive:true});
  let w=0; addEventListener('resize',()=>{ if(R.clientWidth!==w||Math.abs(innerHeight-vh)>120){ w=R.clientWidth; measure(); } });
  new ResizeObserver(()=>{ clearTimeout(measure.t); measure.t=setTimeout(measure,60); }).observe(document.body);
  addEventListener('load',measure); if(document.fonts) document.fonts.ready.then(measure); measure();
  if(!hero) return;
  // Someone tabbing back to the first buttons should see them.
  hero.querySelector('.hx').addEventListener('focusin',()=>{ if(hero._q>.2) scrollTo({top:0,behavior:'smooth'}); });

  // 4. Grab the row and pull it
  const at=()=>Math.round(cl((scrollY-pinTop-pinA)/step,0,N-1));
  const letGo=v=>{ const n=Math.round(pos+cl(v,-3,3)); hand=null; off=n-at(); still=true; keep(); kick(); };
  const by=n=>{ const n0=Math.round(hand?hand.pos:at()+off); hand=null; off=n0+n-at(); keep(); kick(); };
  const keep=()=>{ try{ sessionStorage.setItem('row',off); }catch(e){} };
  let grab=null, moved=false;
  hero.addEventListener('pointerdown',e=>{ if(!hero._open||e.button||e.target.closest('.pk')) return; grab={x:e.clientX,y:e.clientY,p:pos,id:e.pointerId,t:[[e.timeStamp,e.clientX]]}; moved=false; });
  hero.addEventListener('pointermove',e=>{ if(!grab||e.pointerId!==grab.id) return; const dx=e.clientX-grab.x;
    if(!moved){ if(Math.abs(dx)<7) return; moved=true; grab.x=e.clientX; grab.p=pos; try{ hero.setPointerCapture(e.pointerId); }catch(x){} hero.classList.add('held'); }
    grab.t.push([e.timeStamp,e.clientX]); if(grab.t.length>6) grab.t.shift(); hand={pos:grab.p-(e.clientX-grab.x)/g.s1}; kick(); });
  const up=e=>{ if(!grab||e.pointerId!==grab.id) return; const a=grab.t[0], z=grab.t[grab.t.length-1], dt=z[0]-a[0]; grab=null; hero.classList.remove('held'); if(!moved) return; letGo(e.timeStamp-z[0]>90||!dt?0:-(z[1]-a[1])/dt*190/g.s1); };
  hero.addEventListener('pointerup',up); hero.addEventListener('pointercancel',up);
  hero.addEventListener('dragstart',e=>e.preventDefault());
  hero.addEventListener('click',e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } },true);
  hero.addEventListener('wheel',e=>{ if(!hero._open||Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2) return; e.preventDefault(); hand={pos:(hand?hand.pos:pos)+e.deltaX/g.s1*1.2}; clearTimeout(handT); handT=setTimeout(()=>letGo(0),120); kick(); },{passive:false});
  pk.querySelectorAll('[data-by]').forEach(b=>b.addEventListener('click',()=>{ pk.querySelector('.pk-t').setAttribute('aria-live','polite'); by(+b.dataset.by); }));
  document.addEventListener('keydown',e=>{ if((e.key!=='ArrowRight'&&e.key!=='ArrowLeft')||e.altKey||e.metaKey||e.ctrlKey||!hero._open||scrollY>pinTop+pinA+step*N+vh*.3) return; const f=document.activeElement; if(f&&f!==document.body&&!hero.contains(f)) return; e.preventDefault(); by(e.key==='ArrowRight'?1:-1); if(f&&f.classList.contains('crd')) setTimeout(()=>K[((at()+off)%N+N)%N].focus({preventScroll:true}),60); });
  K.forEach((f,i)=>{ f.tabIndex=i?-1:0; f.addEventListener('focus',()=>{ if(f.matches(':focus-visible')&&hero._q<1) scrollTo({top:pinTop+pinA+2,behavior:'smooth'}); }); });
  // The other ten pictures load once someone starts to move, or after a moment
  const fetchAll=()=>{ rise.querySelectorAll('img[data-src]').forEach(m=>{ m.src=m.dataset.src; m.removeAttribute('data-src'); }); };
  addEventListener('scroll',fetchAll,{once:true,passive:true}); addEventListener('load',()=>setTimeout(fetchAll,2200));
  // Coming back from a project page shows the same project again, with the Back button or with the link on the page
  try{ const n=performance.getEntriesByType('navigation')[0], from=(document.referrer.match(/^(https?:\/\/[^/]+)\/.*?projects\/([a-z]+)\.html/)||[]); if(n&&n.type==='back_forward') off=+sessionStorage.getItem('row')||0; else { sessionStorage.removeItem('row'); if(location.hash==='#projects'&&from[1]===location.origin) off=Math.max(0,K.findIndex(f=>f.getAttribute('href')==='projects/'+from[2]+'.html')); } }catch(e){}
  if(location.hash==='#projects'){ const go=()=>{ if(!done) scrollTo({top:pinTop+pinA+4,behavior:'instant'}); }; let done=false; go(); addEventListener('load',go); ['wheel','touchstart','keydown','pointerdown'].forEach(t=>addEventListener(t,()=>done=true,{once:true,passive:true})); }
  // The opening move is for people who start at the top
  const skip=()=>{ if(scrollY>pinTop+pinA*.1) hero.classList.add('late'); }; skip(); addEventListener('load',skip); addEventListener('pageshow',skip);
  first=true; kick();
})();

/* ── PROJECT PAGE: how it works, one picture turning into the next ─── */
(function(){
  const w=document.querySelector('.hw-w'); if(!w||!document.documentElement.classList.contains('mo')) return;
  const li=[...w.querySelectorAll('.hw>li')], pic=li.map(x=>x.querySelector('.hw-p')), wide=matchMedia('(min-width:901px)'), st=document.createElement('div'); st.className='hw-s'; let on=false, cur=-1;
  const show=k=>{ if(k===cur) return; cur=k; li.forEach((x,i)=>x.classList.toggle('now',i===k)); pic.forEach((x,i)=>{ x.classList.toggle('now',i===k); x.classList.toggle('was',i<k); }); };
  const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting&&on) show(li.indexOf(x.target)); }),{rootMargin:'-48% 0px -48% 0px'}); li.forEach(x=>io.observe(x));
  const set=()=>{ if(wide.matches===on) return; on=wide.matches; w.classList.toggle('on',on); if(on){ pic.forEach(x=>st.append(x)); w.append(st); cur=-1; show(0); } else { li.forEach((x,i)=>x.append(pic[i])); st.remove(); } };
  set(); wide.addEventListener('change',set);
})();

/* ── PROJECT PAGE: the pictures, to pull sideways and to open ──────── */
(function(){
  const s=document.querySelector('.gal-s'); if(!s) return; const B=[...s.querySelectorAll('button')], calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let g=null, moved=false, v=0, raf=0; const glide=()=>{ v*=.94; s.scrollLeft-=v; if(Math.abs(v)>.4) raf=requestAnimationFrame(glide); };
  s.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'||e.button) return; cancelAnimationFrame(raf); g={x:e.clientX,l:s.scrollLeft,id:e.pointerId}; moved=false; v=0; });
  s.addEventListener('pointermove',e=>{ if(!g) return; const d=e.clientX-g.x; if(!moved){ if(Math.abs(d)<6) return; moved=true; s.setPointerCapture(g.id); s.classList.add('held'); } const l=g.l-d; v=v*.6+(s.scrollLeft-l)*.4; s.scrollLeft=l; });
  const up=()=>{ if(!g) return; g=null; s.classList.remove('held'); if(moved&&!calm) glide(); }; s.addEventListener('pointerup',up); s.addEventListener('pointercancel',up); s.addEventListener('dragstart',e=>e.preventDefault());
  s.addEventListener('click',e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } },true);
  document.querySelectorAll('[data-gal]').forEach(b=>b.addEventListener('click',()=>{ cancelAnimationFrame(raf); s.scrollBy({left:b.dataset.gal*Math.min(s.clientWidth*.7,760),behavior:calm?'auto':'smooth'}); }));
  const d=document.getElementById('lb'); if(!d||!d.showModal) return; const im=d.querySelector('img'), p=d.querySelector('p'); let n=0;
  const pic=k=>{ n=(k+B.length)%B.length; const q=B[n].querySelector('img'); im.width=q.getAttribute('width'); im.height=q.getAttribute('height'); im.src=q.src; im.alt=q.alt; p.textContent=q.alt; };
  B.forEach((b,k)=>b.addEventListener('click',()=>{ pic(k); d.showModal(); }));
  d.querySelectorAll('[data-by]').forEach(b=>b.addEventListener('click',()=>pic(n+ +b.dataset.by))); d.querySelector('.lb-x').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{ if(e.target===d||e.target.className==='lb-m') d.close(); }); d.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft') pic(n+(e.key==='ArrowRight'?1:-1)); });
  d.addEventListener('close',()=>B[n].scrollIntoView({block:'nearest',inline:'center'}));
})();

/* ── THE BIG WORDS ─────────────────────────────────────────────────────
   One stretchable font: each letter has its own width, and a row always adds up to the same length. */
(function(){
  const H=document.querySelector('.ty'); if(!H) return;
  const root=document.documentElement, hero=H.closest('.hero'), live=()=>root.classList.contains('mo');
  // how wide each letter is at six widths, thin and heavy, in em
  const ADV={B:[[0.085,0.266,0.447,0.628,0.809,0.991],[0.372,0.517,0.661,0.806,0.952,1.097]],U:[[0.095,0.283,0.471,0.659,0.847,1.035],[0.372,0.525,0.678,0.831,0.984,1.137]],I:[[0.05,0.11,0.17,0.23,0.289,0.349],[0.187,0.252,0.318,0.383,0.448,0.513]],L:[[0.07,0.216,0.361,0.507,0.653,0.799],[0.254,0.373,0.493,0.613,0.733,0.853]],D:[[0.081,0.257,0.432,0.607,0.782,0.958],[0.37,0.513,0.656,0.799,0.942,1.085]],W:[[0.163,0.406,0.648,0.89,1.133,1.375],[0.609,0.809,1.01,1.21,1.41,1.61]],E:[[0.071,0.241,0.411,0.581,0.751,0.921],[0.251,0.393,0.535,0.677,0.82,0.962]],S:[[0.088,0.26,0.431,0.603,0.774,0.946],[0.375,0.52,0.664,0.809,0.955,1.1]],T:[[0.074,0.249,0.425,0.6,0.775,0.951],[0.31,0.462,0.614,0.765,0.917,1.069]],F:[[0.073,0.231,0.388,0.546,0.704,0.861],[0.25,0.376,0.501,0.626,0.751,0.877]],O:[[0.087,0.287,0.487,0.687,0.887,1.087],[0.368,0.52,0.673,0.825,0.978,1.13]],N:[[0.106,0.286,0.467,0.648,0.829,1.009],[0.48,0.636,0.791,0.947,1.103,1.258]]};
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), at=(t,w)=>{ const p=w*5,k=Math.min(4,p|0); return t[k]+(t[k+1]-t[k])*(p-k); };
  const adv=(c,w,g)=>{ const t=ADV[c]; return at(t[0],w)+(at(t[1],w)-at(t[0],w))*g; };
  const row=(q,gap,base)=>{ const el=H.querySelector(q), sets=[...el.querySelectorAll('.ty-l')].map(l=>[...l.children]); return {el,sets,gap,ch:sets[0].map(i=>i.textContent),base,b:base.map(()=>0),g:base.map(()=>1),x:[],w:[],W:1}; };
  const A=row('.ty-a',-.012,[1,1,1.5,1,1.3,1,1.1]), B=row('.ty-b',.006,[1,1.15,1.1,1.1,1.2,1,1.15]), C=row('.ty-c',-.012,[1,1.12,1,1,1]), all=[A,B,C], lens=H.querySelector('.lens'), glass=lens.querySelector('.ty-l');
  const Z=1.22; let rest=[1,.3375], lp=null;
  function lay(r){
    let lo=0, hi=1.6; const wid=k=>r.ch.map((c,i)=>c?cl(k*r.base[i]*(1+r.b[i])):0), len=w=>w.reduce((s,x,i)=>s+(r.ch[i]?adv(r.ch[i],x,1)+r.gap:.13),0)-r.gap;
    for(let n=0;n<15;n++){ const m=(lo+hi)/2; len(wid(m))>r.W?hi=m:lo=m; }
    const w=wid(lo); let x=0; r.ch.forEach((c,i)=>{ r.x[i]=x; r.w[i]=c?adv(c,w[i],1):.13; x+=r.w[i]+(c?r.gap:0); if(!c) return;
      const v=`'wdth' ${(50+100*w[i]).toFixed(1)},'wght' ${Math.round(100+800*r.g[i])}`; r.sets.forEach(s=>{ s[i].style.fontVariationSettings=v; if(r===B) s[i].style.setProperty('--x',r.x[i].toFixed(3)); }); });
    if(r===C) rest=[r.x[1]+r.w[1]/2,.3375];
  }
  function look(p){ lp=p; lens.style.setProperty('--lx',p[0].toFixed(4)+'em'); lens.style.setProperty('--ly',p[1].toFixed(4)+'em'); glass.style.transform=`translate(${(.37-p[0]*Z).toFixed(4)}em,${(.37-(p[1]+.1025)*Z).toFixed(4)}em) scale(${Z})`; }
  function size(){ all.forEach(r=>{ const f=parseFloat(getComputedStyle(r.el).fontSize); r.W=r.el.clientWidth/f; r.f=f; lay(r); }); B.el.style.setProperty('--bw',B.W.toFixed(3)+'em'); look(rest); }
  size();

  // 1. The opening
  const back=t=>{ t=cl(t)-1; return 1+t*t*(2.4*t+1.4); }, out=t=>1-Math.pow(1-cl(t),3), ease=t=>{ t=cl(t); return t*t*(3-2*t); };
  let t0=0, done=false, on=false;
  function open(t){
    A.sets[0].forEach((e,i)=>{ if(!A.ch[i]) return; const k=(t-60-i*75)/520; A.g[i]=out(k*1.05); e.style.opacity=cl(k*5); e.style.transform=k<1?`translateY(${((back(k)-1)*.9).toFixed(3)}em)`:''; });
    B.sets[0].forEach((e,i)=>{ const k=(t-560-i*55)/480; e.style.opacity=cl(k*4); e.style.transform=k<1?`translateY(${((1-back(k))*.55).toFixed(3)}em)`:''; });
    // the glass comes in from the right, and each letter it passes is found
    const k=ease((t-1350)/950), end=C.W+.5, x=t<2300?end+(-.1-end)*ease((t-1350)/620):rest[0], p=t<1970?[x,.3375+Math.sin(k*7)*.05]:[-.1+(rest[0]+.1)*back((t-1970)/420),.3375];
    look(p); C.sets[0].forEach((e,i)=>{ const c=C.x[i]+C.w[i]/2; if(p[0]<c+.1&&t>1350) e._f=1; e.style.opacity=e._f?1:.13; }); lens.style.opacity=t>1350?1:0;
    lay(A); if(t>2450) finish();
  }
  function finish(){ done=true; [A,B,C].forEach(r=>{ r.g.fill(1); r.sets.forEach(s=>s.forEach(e=>{ e.style.opacity=e.style.transform=''; })); lay(r); }); lens.style.opacity=''; look(rest); wake(); }
  // 2. Letters swell where the finger or the pointer is, and a slow wave runs through them now and then
  let ptr=null, wave=null;
  function live2(now){
    let busy=false; const wv=wave&&(now-wave)/1500; if(wv>1) wave=null;
    all.forEach((r,n)=>{ let ch=false; r.b.forEach((b,i)=>{ if(!r.ch[i]) return; const c=(r.x[i]+r.w[i]/2)/r.W; let to=0;
        if(ptr){ const q=ptr.r[n], d=(q[0]-c)/.13, dy=Math.max(0,Math.abs(q[1]-.34)-.34); to=1.25*Math.exp(-d*d)*Math.exp(-dy*dy*14); }
        else if(wave){ const d=(wv*1.5-.25-(n===2?1-c:c))/.15; to=.7*Math.exp(-d*d); }
        const nb=b+(to-b)*.17; if(Math.abs(nb-b)>.0012){ r.b[i]=nb; ch=busy=true; } else if(Math.abs(to)<.002&&b){ r.b[i]=0; ch=true; } });
      if(ch) lay(r); });
    let to=rest; if(ptr&&ptr.r[2][1]>-.12&&ptr.r[2][1]<.8) to=[cl(ptr.r[2][0]*C.W,.2,C.W-.2),cl(ptr.r[2][1],.24,.44)];
    const nx=lp[0]+(to[0]-lp[0])*.16, ny=lp[1]+(to[1]-lp[1])*.16; if(Math.abs(nx-lp[0])+Math.abs(ny-lp[1])>.0008){ look([nx,ny]); busy=true; } else if(lp!==to) look(to);
    return busy||!!wave;
  }
  const tick=now=>{ if(!done){ if(!t0) t0=now; if(hero._q>.12) t0=now-9999; open(now-t0); requestAnimationFrame(tick); return; } if(live2(now)) requestAnimationFrame(tick); else on=false; };
  const wake=()=>{ if(!on){ on=true; requestAnimationFrame(tick); } };
  const idle=()=>live()&&done&&!document.hidden&&!(hero._q>.1);
  // 3. The sites inside the letters change
  const im=['wave','stem','naj','muneera'].map(n=>`url(img/type/${n}.webp)`), [front,next]=B.el.querySelectorAll('.ty-l'); let n=0; next.style.visibility='hidden';
  function swap(){ if(!idle()) return; n=(n+1)%im.length; next.style.setProperty('--im',im[n].replace('img/',new URL('img/',location.href).href)); next.style.visibility='';
    next.animate([{clipPath:'inset(-10% 100% -10% 0)'},{clipPath:'inset(-10% 0 -10% 0)'}],{duration:720,easing:'cubic-bezier(.6,0,.2,1)'}).onfinish=()=>{ front.style.setProperty('--im',next.style.getPropertyValue('--im')); requestAnimationFrame(()=>next.style.visibility='hidden'); }; }
  const start=()=>{
    H.classList.add('go'); if(!live()||hero.classList.contains('late')){ H.classList.add('now'); done=true; size(); } else { on=true; requestAnimationFrame(tick); setTimeout(()=>{ if(!done){ H.classList.add('now'); finish(); } },3400); } // a slow phone gets the finished words, not a half-empty page
    if(!live()) return;
    setTimeout(()=>im.slice(1).forEach(u=>{ new Image().src=u.slice(4,-1); }),2600); setInterval(swap,3200); setInterval(()=>{ if(idle()&&!ptr){ wave=performance.now(); wake(); } },6400);
    const where=e=>{ ptr={r:all.map(r=>{ const b=r.el.getBoundingClientRect(); return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/r.f]; })}; wake(); }; let off=0;
    H.addEventListener('pointermove',e=>{ if(done){ where(e); clearTimeout(off); } },{passive:true}); H.addEventListener('pointerdown',e=>{ if(done) where(e); },{passive:true});
    const leave=()=>{ clearTimeout(off); off=setTimeout(()=>{ ptr=null; wake(); },e0.touch?500:0); }, e0={}; H.addEventListener('pointerup',e=>{ e0.touch=e.pointerType!=='mouse'; if(e0.touch) leave(); }); ['pointerleave','pointercancel'].forEach(t=>H.addEventListener(t,e=>{ e0.touch=e.pointerType!=='mouse'; leave(); }));
  };
  const fonts=document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load("20px Words",'B'),document.fonts.load("20px Hand",'t')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
  const shown=new Promise(r=>{ if(!root.hasAttribute('data-loading')) return r(); const m=new MutationObserver(()=>{ if(!root.hasAttribute('data-loading')){ m.disconnect(); r(); } }); m.observe(root,{attributes:true}); });
  Promise.all([fonts,shown]).then(()=>{ size(); start(); });
  let rz; addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>{ if(done) size(); },80); });
})();

/* ── THE RING: says Drag or Open where that helps ──────────────────── */
(function(){
  const r=document.querySelector('.cr'); if(!r) return;
  addEventListener('pointermove',e=>{ const z=e.target.closest&&e.target.closest('.hero.row,.gal-s'); let t='';
    if(z&&!e.target.closest('.pk')) t=document.querySelector('.held')?'Drag':e.target.closest('.crd,.gal-s button')?'Open':'Drag';
    if(t!==r.dataset.l){ r.dataset.l=t; r.classList.toggle('lab',!!t); } },{passive:true});
})();

/* ── OPENING A PROJECT: its picture grows into the page ────────────── */
document.addEventListener('click',e=>{ const a=e.target.closest('a[href*="projects/"],a.pj-x'); if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button) return;
  const box=a.closest('.crd,.sl,.pj-x')||(a.id==='pko'&&[...document.querySelectorAll('.crd')].find(c=>c.tabIndex===0)); const im=box&&(box.querySelector('.crw,.win,.pj-xi')); if(im) im.style.viewTransitionName='shot'; });
addEventListener('pageshow',e=>{ if(e.persisted) document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>{ if(!x.closest('.pjh')) x.style.viewTransitionName=''; }); });
