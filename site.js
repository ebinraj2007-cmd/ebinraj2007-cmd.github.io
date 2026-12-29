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
    if(n===i&&!why.has('away')&&!why.has('sheet')&&!calm) v.play().catch(()=>{}); else v.pause(); }); }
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
  document.addEventListener('sheet',e=>hold('sheet',e.detail));
  still(off);
})();

/* ── WORK: BOXES ───────────────────────────────────────────────────── */
(function(){
  const list=document.getElementById('boxes'); if(!list) return;
  const all=[...list.children], tabs=[...document.querySelectorAll('.bxf button')];
  tabs.forEach(t=>t.addEventListener('click',()=>{
    document.dispatchEvent(new Event('boxes'));
    const k=t.dataset.k, run=()=>{ let n=0; all.forEach(b=>{ const on=k==='all'||(b.dataset.k||'').split(' ').includes(k); b.hidden=!on; n+=on; b.classList.toggle('bx-w',k==='all'&&all.indexOf(b)<2); }); list.classList.toggle('few',n===2||n===4); };
    tabs.forEach(o=>o.setAttribute('aria-pressed',o===t));
    if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(run); else run();
  }));
  if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
    all.forEach(b=>{ b.addEventListener('pointermove',e=>{ const r=b.getBoundingClientRect(); b.style.setProperty('--mx',((e.clientX-r.left)/r.width*2-1).toFixed(2)); b.style.setProperty('--my',((e.clientY-r.top)/r.height*2-1).toFixed(2)); });
      b.addEventListener('pointerleave',()=>{ b.style.removeProperty('--mx'); b.style.removeProperty('--my'); }); });
})();

/* ── WORK: DETAILS SHEET ───────────────────────────────────────────── */
(function(){
  const d=document.getElementById('sheet'), P=window.PROJECTS; if(!d||!P) return;
  const main=d.querySelector('.sh-m'), th=d.querySelector('.sh-th'), txt=d.querySelector('.sh-t'), gal=d.querySelector('.sh-g');
  let p=null, n=0;
  const el=(t,c,s)=>{ const e=document.createElement(t); if(c) e.className=c; if(s) e.textContent=s; return e; };
  function pic(k){
    n=(k+p.shots.length)%p.shots.length; const [src,kind,alt,film,snd]=p.shots[n]; let im;
    if(film){ im=el('video'); im.src='video/'+film+'.mp4'; im.poster='img/shots/'+src+'.webp'; im.width=1440; im.height=snd?810:900; im.controls=true; im.playsInline=true; im.preload=snd?'metadata':'auto'; im.setAttribute('aria-label',alt); if(!snd){ im.muted=true; im.loop=true; im.autoplay=!matchMedia('(prefers-reduced-motion:reduce)').matches; } }
    else { im=new Image(); im.src='img/shots/'+src+'.webp'; im.alt=alt; }
    const f=el('div',kind==='p'?'ph':'win'); if(kind!=='p'){ const b=el('span','win-b'); b.setAttribute('aria-hidden','true'); b.append(el('i'),el('i'),el('i')); f.append(b); } f.append(im);
    main.replaceChildren(f,el('p','',alt)); [...th.children].forEach((b,m)=>m===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  }
  function open(id,push){
    p=P.find(x=>x.id===id); if(!p) return;
    gal.style.setProperty('--sc',p.c);
    th.replaceChildren(...(p.shots.length>1?p.shots.map((s,k)=>{ const b=el('button'); b.type='button'; b.setAttribute('aria-label',(s[3]?'Film: ':'Picture '+(k+1)+': ')+s[2]); if(s[3]) b.className='is-f'; const im=new Image(); im.src='img/shots/'+s[0]+'.webp'; im.alt=''; b.append(im); b.onclick=()=>pic(k); return b; }):[]));
    const h=el('div','sl-h'), im=new Image(), w=el('div'), t=el('h3','',p.name); im.src='img/proj/'+p.logo; im.alt=''; im.className='lg'+(p.pad?' pad':''); t.id='sh-n'; w.append(t,el('span','',p.status)); h.append(im,w);
    const ul=el('ul'); p.points.forEach(s=>ul.append(el('li','',s)));
    const out=[h,el('p','',p.about),ul]; if(p.built) out.push(el('p','sh-by','Built with '+p.built.join(', '))); if(p.note) out.push(el('p','sh-by',p.note));
    if(p.links){ const g=el('div','sh-go'); p.links.forEach(([s,u])=>{ const a=el('a','',s+(u.startsWith('http')?' ↗':'')); a.href=u; if(u.startsWith('http')){ a.target='_blank'; a.rel='noopener'; } else a.onclick=()=>d.close(); g.append(a); }); out.push(g); }
    txt.replaceChildren(...out); txt.scrollTop=0; pic(0);
    if(!d.open) d.showModal(); document.dispatchEvent(new CustomEvent('sheet',{detail:true}));
    history.replaceState(null,'','#project-'+id);
  }
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-p]'); if(b) open(b.dataset.p); });
  d.querySelector('.sh-x').onclick=()=>d.close();
  d.addEventListener('click',e=>{ if(e.target===d) d.close(); });
  d.addEventListener('keydown',e=>{ if(p&&p.shots.length>1&&e.target.tagName!=='VIDEO'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')) pic(n+(e.key==='ArrowRight'?1:-1)); });
  d.addEventListener('close',()=>{ main.replaceChildren(); if(location.hash.startsWith('#project-')) history.replaceState(null,'',location.pathname); document.dispatchEvent(new CustomEvent('sheet',{detail:false})); });
  const linked=()=>{ const m=location.hash.match(/^#project-(\w+)$/); if(m){ document.getElementById('work').scrollIntoView(); open(m[1]); } };
  linked(); addEventListener('hashchange',linked);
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
  document.addEventListener('sheet',e=>document.querySelectorAll('.flm video').forEach(v=>{ if(e.detail) v.pause(); else { io.unobserve(v); io.observe(v); } }));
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
  document.addEventListener('sheet',e=>{ if(e.detail) v.pause(); });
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
  $('.hero h1').forEach(h=>split(h));
  $('.whead h2,.reel-h h2,.apps-h h2,.bxh h2,.app-mh').forEach(h=>{ own(h); split(h); const p=h.closest('.whead')||h; h.classList.add('hd'); h._go=()=>p.classList.add('m-on'); io.observe(h); });
  pop('#boxes>li','m-up',85); pop('.dock .dk','m-pop',45); pop('.app-s li','m-in',70); pop('.app-m button','m-up',70); pop('.seol>div','m-in',90); pop('.seow li','m-in',70); pop('.stt','m-pop',26); pop('.svc li','m-in',45); pop('.clinks a','m-pop',70); pop('.reel-b,.fw-t,.fg article h3,.fg article p,.app-n,.apps-h p,.bxf,.seoc h3,.seoc>p,.seo-go a','m-up',60);
  document.addEventListener('boxes',()=>$('#boxes>li').forEach(e=>{ io.unobserve(e); e.classList.remove('m-up','m-on'); }));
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

  // 3. The landing scene
  const pin=document.querySelector('.hero-pin'), hero=pin&&pin.querySelector('.hero'), F=hero?Object.fromEntries(['r1','r2','r3','ph'].map(k=>[k,hero.querySelector('.rise .'+k)])):{};
  let pinTop=0, pinLen=1, vh=innerHeight;
  const top=e=>{ let y=0; while(e){ y+=e.offsetTop; e=e.offsetParent; } return y; };
  function measure(){
    vh=innerHeight; const vw=R.clientWidth;
    if(hero){ const hh=hero.offsetHeight, small=vw<=680; pinLen=Math.round(vh*(small?.7:.95)); pin.style.setProperty('--hh',hh+'px'); pin.style.setProperty('--pin',pinLen+'px'); const st=Math.min(0,vh-hh); hero.style.setProperty('--ht',st+'px'); pinTop=top(pin)-st;
      const rise=hero.querySelector('.rise'), ry=rise.offsetTop+st, rx=rise.offsetLeft, box=k=>{ const f=F[k]; return {w:f.offsetWidth,h:f.offsetHeight,cx:rx+f.offsetLeft+f.offsetWidth/2,by:ry+f.offsetTop+f.offsetHeight}; };
      const put=(k,X,Y,G)=>{ const b=box(k), s=F[k].style; s.setProperty('--dx',(X-b.cx).toFixed(1)); s.setProperty('--dy',(Y+b.h*G/2-b.by).toFixed(1)); s.setProperty('--g',(G-1).toFixed(3)); };
      const m=box('r2'), s=box('r1'), q=box('ph');
      if(small){ const G=Math.min((vw-40)/m.w,(vh*.3)/m.h), g=Math.min((vw-76)/s.w,(vh*.26)/s.h), gap=(m.h*G+s.h*g)/2-vh*.03; put('r2',vw/2,vh*.5,G); put('r1',vw*.45,vh*.5-gap,g); put('r3',vw*.55,vh*.5+gap,g); put('ph',vw*.82,vh*.6,Math.min(1.25,(vh*.3)/q.h)); }
      else { const G=Math.min(1.42,vw*.58/m.w,vh*.7/m.h), g=Math.min(1.14,vh*.6/s.h), W=m.w*G/2; put('r2',vw/2,vh*.51,G); put('r1',Math.max(s.w*g/2+58,vw/2-W-s.w*g*.04),vh*.54,g); put('r3',Math.min(vw-s.w*g/2-58,vw/2+W+s.w*g*.04),vh*.54,g); put('ph',vw/2+W-q.w*.35,vh*.6,Math.min(1.62,vh*.62/q.h)); }
    }
    S.forEach(o=>{ o.y=top(o.e); o.h=o.e.offsetHeight; }); kick();
  }
  let cur=scrollY, on=false, first=true;
  function draw(){
    const y=scrollY; cur=first?y:cur+(y-cur)*.2; if(Math.abs(y-cur)<.4) cur=y; first=false; let busy=cur!==y;
    if(hero){ const q=cl((cur-pinTop)/pinLen); if(q!==hero._q){ hero._q=q; hero.style.setProperty('--q',q.toFixed(4)); hero.style.setProperty('--p',ease(cl(q/.82)).toFixed(4)); hero.classList.toggle('gone',q>.4); } }
    const max=R.scrollHeight-vh;
    S.forEach(o=>{ // from: its anchor line enters at a·vh, to: reaches b·vh
      const line=o.y+o.h*o.at, a=o.y-vh*o.a+0, b=Math.min(line-vh*o.b,max-2), v=cl((cur-a)/Math.max(1,b-a)); if(v===o.v) return; o.v=v; const e=o.e;
      e.style.setProperty('--v',ease(v).toFixed(4)); e.classList.toggle('m-done',v>=1); });
    if(busy) requestAnimationFrame(draw); else on=false;
  }
  function kick(){ if(!on){ on=true; requestAnimationFrame(draw); } }
  addEventListener('scroll',kick,{passive:true});
  let w=0; addEventListener('resize',()=>{ if(R.clientWidth!==w||Math.abs(innerHeight-vh)>120){ w=R.clientWidth; measure(); } });
  new ResizeObserver(()=>{ clearTimeout(measure.t); measure.t=setTimeout(measure,60); }).observe(document.querySelector('#boxes')||document.body);
  addEventListener('load',measure); if(document.fonts) document.fonts.ready.then(measure); measure();
  // Someone tabbing back to the first buttons should see them.
  if(hero) hero.addEventListener('focusin',()=>{ if(hero._q>.2) scrollTo({top:0,behavior:'smooth'}); });
})();

