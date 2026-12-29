/* words the code puts on the page, in the page's language */
const T=s=>(window.WORDS&&window.WORDS[s])||s;
const bar=document.getElementById('bar');
  addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});

  // parallax on hero (smooth)
  const mtn=document.getElementById('mtn'),hn=document.getElementById('hname');
  let ty=0,cur=0;
  addEventListener('scroll',()=>{ty=scrollY;},{passive:true});
  if(mtn&&hn) (function pl(){cur+=(ty-cur)*.12;if(!document.documentElement.classList.contains('mo')){mtn.style.transform='translateY('+(cur*0.12)+'px)';hn.style.transform='translateY('+(cur*-0.06)+'px)';}requestAnimationFrame(pl);})();

  const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(sndOn&&e.target.classList.contains('pc'))tone(760,.06,'sine',.04);io.unobserve(e.target);}}),{threshold:.2,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.rv,.nfs').forEach(el=>io.observe(el));

  let AC=null,sndOn=false;const sbtn=document.getElementById('snd');
  function ensureAC(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return;}}if(AC.state==='suspended')AC.resume();}
  function tone(f,d,t,v){if(!sndOn)return;ensureAC();if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(v||.05,AC.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}
  function clickSnd(){if(!sndOn)return;tone(520,.05,'triangle',.055);setTimeout(()=>tone(880,.08,'sine',.035),16);}
  sbtn.addEventListener('click',()=>{sndOn=!sndOn;sbtn.classList.toggle('on',sndOn);sbtn.childNodes[1].textContent=' '+T(sndOn?'Sound on':'Sound off');if(sndOn){ensureAC();tone(660,.12,'sine',.06);}});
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
    // A small dot, and a thin ring that catches up with it. Nothing is drawn while the mouse rests.
    let mx=0,my=0,rx=0,ry=0,on=false,seen=false;
    const lp=()=>{ rx+=(mx-rx)*.34; ry+=(my-ry)*.34; const near=Math.abs(mx-rx)+Math.abs(my-ry)<.3; if(near){ rx=mx; ry=my; }
      r.style.transform='translate('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px) translate(-50%,-50%)'; if(near) on=false; else requestAnimationFrame(lp); };
    addEventListener('mousemove',e=>{ mx=e.clientX; my=e.clientY; if(!seen){ seen=true; rx=mx; ry=my; } d.style.transform='translate('+mx+'px,'+my+'px) translate(-50%,-50%)'; if(!on){ on=true; requestAnimationFrame(lp); } },{passive:true});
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
    f.title = st.dataset.name + T(', running live');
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
/* First, the films. Every film is stored in several sizes; each screen gets the one it can show
   sharply and play smoothly, and it starts loading about one screen before it is reached. */
window.FILM=(function(){
  const net=navigator.connection||{}, guess=net.effectiveType||''; let slow=!!net.saveData||/2g/.test(guess), timed;
  // Browsers often call a fast line "3g". So before giving anyone the small films, time a quarter of a megabyte of a real one.
  const line=v=>timed||(timed=slow||guess!=='3g'?Promise.resolve():(async()=>{ try{ const r=await fetch(v.src,{headers:{Range:'bytes=0-249999'},cache:'no-store'}), t=performance.now(), n=(await r.arrayBuffer()).byteLength; slow=n*.008/(performance.now()-t)<4; }catch(e){} })());
  const sizes=v=>(v.dataset.w||'').split(',').filter(Boolean).map(Number), at=v=>+((v.getAttribute('src')||'').match(/-(\d+)\.mp4$/)||[])[1]||0;
  // Bigger than 1920 needs a chip that decodes it: ask the browser instead of guessing.
  const can={}, asked=(async()=>{ if(!navigator.mediaCapabilities) return; await Promise.all([[2560,1600,'33',16e6],[3680,2300,'34',3e7]].map(async([width,height,l,bitrate])=>{ try{
      const r=await navigator.mediaCapabilities.decodingInfo({type:'file',video:{contentType:`video/mp4; codecs="avc1.6400${l}"`,width,height,bitrate,framerate:60}}); can[width]=r.supported&&r.smooth&&r.powerEfficient; }catch(e){} })); })();
  function best(v,full){ const W=sizes(v).filter(w=>(w<=1920||(w<=2560?can[2560]:full&&can[3680]))&&(!v._max||w<=v._max)), d=devicePixelRatio||1;
    if(slow&&!full) return W[0]; if(!v.loop&&innerWidth>700) return W[W.length-1]; const box=full?Math.max(screen.width,screen.height):v.getBoundingClientRect().width||v.parentNode.clientWidth;
    return W.find(w=>w>=box*d*(d>2.4?.86:.97))||W[W.length-1]; }
  const set=(v,w)=>{ if(w&&w!==at(v)) v.setAttribute('src',v.getAttribute('src').replace(/-\d+\.mp4$/,`-${w}.mp4`)); };
  const ready=v=>v._ready||(v._ready=asked.then(()=>line(v)).then(()=>{ if(!v.currentTime) set(v,best(v)); if(!slow) v.preload=v.loop?'auto':'metadata'; }));
  const play=v=>{ v._on=true; return ready(v).then(()=>{ if(v._on) return v.play(); }).catch(()=>{}); };
  // Keep the last picture on screen while another size loads.
  function swap(v,w){ const t=v.currentTime; if(v.readyState>1) try{ const c=document.createElement('canvas'); c.width=Math.min(1600,v.videoWidth); c.height=c.width*v.videoHeight/v.videoWidth; c.getContext('2d').drawImage(v,0,0,c.width,c.height); v.poster=c.toDataURL('image/jpeg',.9); }catch(e){}
    v.addEventListener('loadedmetadata',()=>{ v.currentTime=t; },{once:true}); set(v,w); }
  // A film that stutters on this machine, or waits for the line, comes back one size smaller the next time it is seen.
  function pause(v){ v._on=false; v.pause(); const q=v.getVideoPlaybackQuality&&v.getVideoPlaybackQuality(), W=sizes(v), n=W.indexOf(at(v));
    if(n>0&&(v._wait>1||q&&q.totalVideoFrames>150&&q.droppedVideoFrames/q.totalVideoFrames>.2)){ v._wait=0; v._max=W[n-1]; swap(v,v._max); } }
  const big=()=>document.fullscreenElement||document.webkitFullscreenElement;
  function full(v){ const go=v.requestFullscreen||v.webkitRequestFullscreen; v._on=true;
    if(!go){ if(!v.webkitEnterFullscreen) return; const f=()=>v.webkitEnterFullscreen(); if(v.readyState) f(); else v.addEventListener('loadedmetadata',f,{once:true}); v.play().catch(()=>{}); return; }
    const w=best(v,true); if(w>at(v)) swap(v,w); v.controls=true; const r=go.call(v); if(r&&r.catch) r.catch(()=>{ v.controls=false; }); v.play().catch(()=>{}); }
  for(const e of ['fullscreenchange','webkitfullscreenchange']) document.addEventListener(e,()=>document.querySelectorAll('.flm video').forEach(v=>{ if(v!==big()) v.controls=false; }));
  // One film loads at a time, the closest to the middle of the screen first, so the one being watched gets the whole line.
  const wait=[]; let busy=false; const off=v=>{ const r=v.getBoundingClientRect(); return Math.abs(r.top+r.height/2-innerHeight/2); };
  function next(){ if(busy||!wait.length) return; busy=true; const v=wait.sort((a,b)=>off(b)-off(a)).pop(); const done=()=>{ if(!done.x){ done.x=1; busy=false; next(); } };
    ready(v).then(()=>{ if(slow||!v.loop||v.readyState>3) return done(); v.addEventListener('canplaythrough',done,{once:true}); v.addEventListener('error',done,{once:true}); setTimeout(done,8000); }); }
  const near=new IntersectionObserver(es=>{ es.forEach(x=>{ if(x.isIntersecting){ near.unobserve(x.target); wait.push(x.target); } }); next(); },{rootMargin:'110% 0px'});
  document.querySelectorAll('video[data-w]').forEach(v=>{ if(!window.CALM||!v.loop) near.observe(v); v.addEventListener('waiting',()=>{ if(v.currentTime>.5&&!v.seeking) v._wait=(v._wait||0)+1; }); });
  return {play,pause,full,best,big};
})();
(function(){
  const show=document.getElementById('show'); if(!show) return;
  const stage=show.querySelector('.stage'), dock=show.querySelector('.dock');
  const slides=[...stage.children], keys=[...dock.children], pp=document.getElementById('showpp');
  const calm=!!window.CALM;
  let i=0, off=calm; const why=new Set(['away']);
  const hold=(k,on)=>{ on?why.add(k):why.delete(k); show.classList.toggle('hold',why.size>0); clip(); };
  // Only the open slide's film plays, and only while it can be seen.
  function clip(){ slides.forEach((s,n)=>{ const v=s.querySelector('video'); if(!v) return;
    if(n===i&&!why.has('away')&&!calm) FILM.play(v); else FILM.pause(v); }); }
  function still(on){ off=on; show.classList.toggle('still',on); stage.setAttribute('aria-live',on?'polite':'off');
    pp.setAttribute('aria-label',T(on?'Play the slideshow':'Pause the slideshow')); }
  const warm=n=>slides[(n+slides.length)%slides.length].querySelectorAll('img').forEach(m=>{ const n=new Image(); if(m.srcset){ n.sizes=m.sizes; n.srcset=m.srcset; } n.src=m.src; });
  function go(n){
    n=(n+slides.length)%slides.length; if(n===i) return;
    const a=slides[i], b=slides[n], from=keys[i], to=keys[n]; i=n;
    slides.forEach(s=>{ s.getAnimations({subtree:true}).forEach(x=>x.cancel()); if(s!==a&&s!==b) s.hidden=true; });
    keys.forEach((k,m)=>m===n?k.setAttribute('aria-current','true'):k.removeAttribute('aria-current'));
    b.hidden=false; stage.style.setProperty('--sc',b.style.getPropertyValue('--c'));
    { const q=to.getBoundingClientRect(), k=dock.getBoundingClientRect(); dock.scrollBy({left:q.left+q.width/2-k.left-k.width/2,behavior:calm?'auto':'smooth'}); }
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
  const calm=!!window.CALM; let loud=false;
  new IntersectionObserver(es=>{ if(es[0].isIntersecting){ if(!loud&&!calm) FILM.play(v); } else FILM.pause(v); },{threshold:.4}).observe(v);
  b.addEventListener('click',()=>{ loud=true; v.muted=false; v.loop=false; v.controls=true; v.currentTime=0; b.hidden=true; v.play(); v.focus(); });
  v.addEventListener('ended',()=>{ loud=false; v.muted=true; v.loop=true; v.controls=false; b.hidden=false; });
})();
/* the cursor effect waits for the mouse, so it never rests on a picture */
addEventListener('pointermove',()=>document.body.classList.add('mv'),{once:true,passive:true});

/* ── FILMS: each plays silently while it is on screen, and opens full screen ── */
(function(){
  const calm=!!window.CALM;
  const io=new IntersectionObserver(es=>es.forEach(x=>{ const v=x.target; if(x.isIntersecting){ if(!v._off) FILM.play(v); } else if(FILM.big()!==v) FILM.pause(v); }),{threshold:.45});
  document.querySelectorAll('.flm').forEach(f=>{ const v=f.querySelector('video'), b=f.querySelector('.flm-b');
    const set=()=>{ f.classList.toggle('off',!!v._off); b.setAttribute('aria-label',T(v._off?'Play: ':'Pause: ')+b.dataset.f); };
    const x=document.createElement('button'); x.type='button'; x.className='flm-b flm-x'; x.setAttribute('aria-label',T('Full screen: ')+b.dataset.f); x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4.5h5.5V10M19.5 4.5l-6 6M10 19.5H4.5V14M4.5 19.5l6-6"/></svg>'; b.before(x);
    x.addEventListener('click',()=>{ v._off=false; set(); FILM.full(v); });
    v._off=calm; set(); b.addEventListener('click',()=>{ v._off=!v._off; v._off?FILM.pause(v):FILM.play(v); set(); }); io.observe(v); });
})();

/* ── CUSTOM APPS: the steps are chapters of the film ───────────────── */
(function(){
  const v=document.getElementById('appv'), b=document.getElementById('appp'); if(!v) return;
  const S=[...document.querySelectorAll('.app-s button')], at=S.map(x=>+x.dataset.at);
  const from=t=>{ b.hidden=true; v.controls=true; const go=()=>{ v.currentTime=t; v.play().catch(()=>{}); }; if(v.readyState) go(); else { v.addEventListener('loadedmetadata',go,{once:true}); v.preload='auto'; v.load(); } };
  b.addEventListener('click',()=>{ from(0); v.focus(); });
  S.forEach((x,k)=>x.addEventListener('click',()=>{ from(at[k]); const r=v.getBoundingClientRect(); if(r.top<70||r.bottom>innerHeight) v.scrollIntoView({block:'center',behavior:window.CALM?'auto':'smooth'}); }));
  v.addEventListener('timeupdate',()=>{ const t=v.currentTime; let k=-1; at.forEach((a,m)=>{ if(t>=a-.05) k=m; }); S.forEach((x,m)=>{ m===k?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'); x.style.setProperty('--p',m===k?Math.min(1,(t-at[k])/((at[k+1]||v.duration)-at[k])).toFixed(3):0); }); });
  v.addEventListener('ended',()=>{ v.controls=false; b.hidden=false; });
  new IntersectionObserver(es=>{ if(!es[0].isIntersecting) v.pause(); }).observe(v);
})();

/* ── PHONE MENU ────────────────────────────────────────────────────── */
(function(){
  const nl=document.querySelector('nav .nl'); if(!nl||!window.HTMLDialogElement) return;
  const b=document.createElement('button'); b.type='button'; b.className='mb'; b.textContent=T('Menu'); b.setAttribute('aria-haspopup','dialog'); nl.after(b); document.documentElement.classList.add('has-mb');
  const d=document.createElement('dialog'); d.className='mm'; d.setAttribute('aria-label',T('Menu'));
  const top=document.createElement('div'); top.className='mm-t'; const n=document.createElement('span'); n.className='brand'; n.append(document.createElement('i'),' EBIN RAJ'); const x=document.createElement('button'); x.type='button'; x.textContent=T('Close'); top.append(n,x);
  const l=document.createElement('div'); l.className='mm-l'; nl.querySelectorAll(':scope>a').forEach(a=>{ const c=document.createElement('a'); c.href=a.getAttribute('href'); c.textContent=a.textContent; l.append(c); });
  const w=document.createElement('a'); w.className='mm-w'; w.href='https://wa.me/971554016987'; w.target='_blank'; w.rel='noopener'; w.textContent=T('Message me on WhatsApp');
  d.append(top,l,w); document.body.append(d);
  b.addEventListener('click',()=>d.showModal()); x.addEventListener('click',()=>d.close()); d.addEventListener('click',e=>{ if(e.target.closest('a')) d.close(); });
  matchMedia('(min-width:1061px)').addEventListener('change',e=>{ if(e.matches&&d.open) d.close(); });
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
      const nav=76, low0=!small&&vh<=820&&vw>=vh, bar=pk.offsetHeight+(small?26:low0?24:34), H=vh-nav-bar, tall=small||vh>vw*1.15, low=tall?.12:.05, W=Math.min(vw*(small?.84:tall?.7:.56),(H-24)/(.67+low));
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
  const fetchAll=()=>{ rise.querySelectorAll('img[data-src]').forEach(m=>{ if(m.dataset.srcset){ m.sizes=m.dataset.sizes; m.srcset=m.dataset.srcset; } m.src=m.dataset.src; m.removeAttribute('data-src'); }); };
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
  const s=document.querySelector('.gal-s'); if(!s) return; const B=[...s.querySelectorAll('button')], calm=!!window.CALM;
  let g=null, moved=false, v=0, raf=0; const glide=()=>{ v*=.94; s.scrollLeft-=v; if(Math.abs(v)>.4) raf=requestAnimationFrame(glide); };
  s.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'||e.button) return; cancelAnimationFrame(raf); g={x:e.clientX,l:s.scrollLeft,id:e.pointerId}; moved=false; v=0; });
  s.addEventListener('pointermove',e=>{ if(!g) return; const d=e.clientX-g.x; if(!moved){ if(Math.abs(d)<6) return; moved=true; s.setPointerCapture(g.id); s.classList.add('held'); } const l=g.l-d; v=v*.6+(s.scrollLeft-l)*.4; s.scrollLeft=l; });
  const up=()=>{ if(!g) return; g=null; s.classList.remove('held'); if(moved&&!calm) glide(); }; s.addEventListener('pointerup',up); s.addEventListener('pointercancel',up); s.addEventListener('dragstart',e=>e.preventDefault());
  s.addEventListener('click',e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } },true);
  document.querySelectorAll('[data-gal]').forEach(b=>b.addEventListener('click',()=>{ cancelAnimationFrame(raf); s.scrollBy({left:(document.dir==='rtl'?-1:1)*b.dataset.gal*Math.min(s.clientWidth*.7,760),behavior:calm?'auto':'smooth'}); }));
  const d=document.getElementById('lb'); if(!d||!d.showModal) return; const im=d.querySelector('img'), p=d.querySelector('p'); let n=0;
  const pic=k=>{ n=(k+B.length)%B.length; const q=B[n].querySelector('img'); im.width=q.getAttribute('width'); im.height=q.getAttribute('height'); im.srcset=q.srcset; im.sizes='(max-width:700px) 96vw, 1200px'; im.src=q.src; im.alt=q.alt; p.textContent=q.alt; };
  B.forEach((b,k)=>b.addEventListener('click',()=>{ pic(k); d.showModal(); }));
  d.querySelectorAll('[data-by]').forEach(b=>b.addEventListener('click',()=>pic(n+ +b.dataset.by))); d.querySelector('.lb-x').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{ if(e.target===d||e.target.className==='lb-m') d.close(); }); d.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft') pic(n+(e.key==='ArrowRight'?1:-1)); });
  d.addEventListener('close',()=>B[n].scrollIntoView({block:'nearest',inline:'center'}));
})();

const BASE=document.documentElement.lang==='ar'?'../':'', PS=k=>[640,960].map(w=>`${BASE}img/type/${k}-${w}.webp ${w}w, `).join('')+`${BASE}img/type/${k}.webp 1600w`;
/* ── THE BIG WORDS ─────────────────────────────────────────────────────
   One variable font: every letter has its own width and weight, and a row always adds up to the same length. */
(function(){
  const H=document.querySelector('.ty:not(.tya)'); if(!H) return;
  const root=document.documentElement, hero=H.closest('.hero'), live=()=>root.classList.contains('mo');
  // how wide each letter is, in em: rows are weights 200, 400, 600, 800, columns are widths 75 to 125
  const ADV={"I":[[0.163,0.195,0.226,0.204,0.182],[0.186,0.22,0.253,0.238,0.222],[0.21,0.245,0.28,0.271,0.263],[0.233,0.27,0.307,0.305,0.303]],"b":[[0.344,0.468,0.592,0.616,0.64],[0.38,0.495,0.61,0.638,0.665],[0.416,0.522,0.627,0.659,0.691],[0.452,0.549,0.645,0.681,0.716]],"u":[[0.354,0.468,0.581,0.604,0.626],[0.388,0.494,0.601,0.627,0.654],[0.423,0.521,0.62,0.651,0.681],[0.457,0.548,0.64,0.675,0.709]],"i":[[0.149,0.178,0.207,0.188,0.169],[0.172,0.203,0.233,0.221,0.208],[0.196,0.228,0.26,0.254,0.248],[0.219,0.253,0.286,0.287,0.287]],"l":[[0.149,0.178,0.207,0.188,0.169],[0.172,0.203,0.233,0.221,0.208],[0.196,0.228,0.26,0.254,0.248],[0.219,0.253,0.286,0.287,0.287]],"d":[[0.344,0.468,0.592,0.616,0.64],[0.38,0.495,0.61,0.638,0.666],[0.416,0.522,0.627,0.659,0.691],[0.452,0.549,0.645,0.681,0.717]],"w":[[0.472,0.598,0.724,0.771,0.818],[0.514,0.613,0.711,0.779,0.848],[0.569,0.67,0.771,0.826,0.881],[0.624,0.727,0.831,0.873,0.915]],"e":[[0.324,0.445,0.565,0.59,0.615],[0.354,0.446,0.538,0.593,0.648],[0.389,0.475,0.561,0.614,0.666],[0.425,0.505,0.585,0.635,0.684]],"s":[[0.288,0.391,0.494,0.517,0.539],[0.326,0.418,0.509,0.537,0.564],[0.364,0.444,0.525,0.557,0.59],[0.402,0.471,0.54,0.578,0.615]],"t":[[0.163,0.247,0.33,0.33,0.33],[0.198,0.279,0.359,0.365,0.37],[0.234,0.311,0.389,0.4,0.411],[0.269,0.344,0.418,0.435,0.451]],".":[[0.124,0.147,0.17,0.156,0.142],[0.145,0.166,0.188,0.182,0.176],[0.165,0.185,0.205,0.208,0.211],[0.186,0.204,0.223,0.234,0.245]],"f":[[0.157,0.237,0.316,0.31,0.304],[0.204,0.254,0.303,0.325,0.346],[0.244,0.294,0.345,0.362,0.38],[0.284,0.335,0.386,0.4,0.415]],"o":[[0.337,0.463,0.589,0.615,0.64],[0.37,0.482,0.594,0.625,0.655],[0.404,0.502,0.6,0.635,0.671],[0.437,0.521,0.605,0.646,0.686]],"n":[[0.354,0.468,0.581,0.604,0.626],[0.388,0.494,0.6,0.627,0.653],[0.423,0.521,0.62,0.65,0.681],[0.457,0.548,0.639,0.674,0.708]]," ":[[0.239,0.239,0.239,0.239,0.239],[0.214,0.221,0.229,0.229,0.229],[0.188,0.203,0.218,0.218,0.218],[0.163,0.185,0.208,0.208,0.208]]}, LS=-.055;
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), out=t=>1-Math.pow(1-cl(t),4), ease=t=>{ t=cl(t); return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; };
  const adv=(c,w,g)=>{ const t=ADV[c], y=cl((g-200)/200,0,2.999), r=y|0, x=cl(w*4,0,3.999), k=x|0, m=q=>q[k]+(q[k+1]-q[k])*(x-k); return m(t[r])+(m(t[r+1])-m(t[r]))*(y-r); };
  const row=q=>{ const el=H.querySelector(q), sets=[...H.querySelectorAll(q+' .ty-l')].map(l=>[...l.children]); return {el,l:el.querySelector('.ty-l'),sets,ch:sets[0].map(i=>i.textContent),b:sets[0].map(()=>0),g:sets[0].map(()=>600),x:[],w:[],W:1,f:1}; };
  const A=row('.ty-a'), B=row('.ty-b'), C=row('.ty-c'), all=[A,B,C], lens=H.querySelector('.lens'), glass=[...lens.querySelectorAll('.ty-l')], Z=[.94,1.09], MID=.615;
  let rest=[.62,MID], lp=null;
  function lay(r){
    const gs=r.g.map((g,i)=>g+190*r.b[i]), len=k=>r.ch.reduce((s,c,i)=>s+(c?adv(c,cl(k*(1+.5*r.b[i])),gs[i])+LS:.205),0)-LS; let lo=0, hi=1.4;
    for(let n=0;n<15;n++){ const m=(lo+hi)/2; len(m)>r.W?hi=m:lo=m; }
    let x=0; r.ch.forEach((c,i)=>{ const w=cl(lo*(1+.5*r.b[i])); r.x[i]=x; r.w[i]=c?adv(c,w,gs[i]):.205; x+=r.w[i]+(c?LS:0); if(!c) return;
      const v=`'wdth' ${(75+50*w).toFixed(1)},'wght' ${Math.round(gs[i])}`; r.sets.forEach(s=>s[i].style.fontVariationSettings=v); });
    if(r===C) rest=[r.x[1]+r.w[1]/2,MID];
  }
  function look(p){ lp=p; lens.style.setProperty('--lx',p[0].toFixed(4)+'em'); lens.style.setProperty('--ly',p[1].toFixed(4)+'em'); glass.forEach((g,i)=>g.style.transform=`translate(${(.37-p[0]*Z[i]).toFixed(4)}em,${(.37-p[1]*Z[i]).toFixed(4)}em) scale(${Z[i]})`); }
  function size(){ all.forEach(r=>{ r.f=parseFloat(getComputedStyle(r.l).fontSize); r.W=r.el.clientWidth/r.f; lay(r); }); look(rest); }
  size();

  // 1. The opening
  let t0=0, done=false, on=false;
  const rise=(r,t,from,step,dur)=>r.ch.forEach((c,i)=>{ if(!c) return; const k=(t-from-i*step)/dur, y=k<1?`translateY(${((1-out(k))*96).toFixed(2)}%)`:''; r.sets.forEach(s=>s[i].style.transform=y); r.g[i]=200+400*ease(k*.95+.02); });
  function open(t){
    rise(A,t,60,48,1250); rise(B,t,620,42,1250); lay(A); lay(B);
    // the glass crosses the word once, slowly; each letter it passes comes into focus
    const s=ease((t-1500)/1500), x0=C.W+.22, x=t<3000?x0+(rest[0]-x0)*s:rest[0]; look([x,MID]); lens.style.opacity=cl((t-1500)/260);
    C.sets[0].forEach((e,i)=>{ if(t>1500&&x<C.x[i]+C.w[i]+.1) e.classList.add('in'); });
    if(t>3150) finish();
  }
  function finish(){ done=true; H.classList.add('done'); all.forEach(r=>{ r.g.fill(600); r.sets.forEach(s=>s.forEach(e=>e.style.transform='')); lay(r); }); lens.style.opacity=''; look(rest); wake(); }
  // 2. Letters grow heavier under the finger or the pointer, and the glass follows a finger across "found"; with a mouse it stays on the o
  let ptr=null, wave=0;
  function move(now){
    let busy=false; const wv=wave?(now-wave)/2600:0; if(wv>1) wave=0;
    all.forEach((r,n)=>{ let ch=false; r.b.forEach((b,i)=>{ if(!r.ch[i]) return; const c=(r.x[i]+r.w[i]/2)/r.W; let to=0;
        if(ptr){ const q=ptr[n], d=(q[0]-c)/.16, dy=Math.max(0,Math.abs(q[1]-.6)-.42); to=Math.exp(-d*d-dy*dy*16); } else if(wave){ const d=(wv*1.7-.35-c)/.2; to=.55*Math.exp(-d*d); }
        const nb=b+(to-b)*.11; if(Math.abs(nb-b)>.0012){ r.b[i]=nb; ch=busy=true; } else if(to<.002&&b){ r.b[i]=0; ch=true; } });
      if(ch) lay(r); });
    let to=rest; if(ptr&&ptr.finger&&ptr[2][1]>-.1&&ptr[2][1]<1.2) to=[cl(ptr[2][0]*C.W,.25,C.W-.2),cl(ptr[2][1],.5,.7)];
    const nx=lp[0]+(to[0]-lp[0])*.09, ny=lp[1]+(to[1]-lp[1])*.09; if(Math.abs(nx-lp[0])+Math.abs(ny-lp[1])>.0006){ look([nx,ny]); busy=true; } else if(lp!==to) look(to);
    return busy||!!wave;
  }
  const tick=now=>{ if(!done){ if(!t0) t0=now; if(hero._q>.12){ H.classList.add('now'); finish(); return; } open(now-t0); requestAnimationFrame(tick); return; } if(move(now)) requestAnimationFrame(tick); else on=false; };
  const wake=()=>{ if(!on){ on=true; requestAnimationFrame(tick); } };
  const idle=()=>live()&&done&&!document.hidden&&!(hero._q>.1);
  // 3. The picture changes from one real site to the next

  const S=[['wave','Wave Fest'],['naj','NAJ Computer Trading'],['stem','Stem by Stem'],['muneera','Muneera']], P=[...H.querySelectorAll('.pn-i')], cap=H.querySelector('.pn-c'); let n=0, top=0;
  P[1].style.visibility='hidden';
  function swap(){ if(!idle()) return; n=(n+1)%S.length; const was=P[top], now=P[top^=1], im=now.firstElementChild; im.sizes=P[0].firstElementChild.sizes||P[1].firstElementChild.sizes; im.srcset=PS(S[n][0]); im.src=BASE+'img/type/'+S[n][0]+'.webp';
    (im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{ was.style.zIndex=0; now.style.zIndex=1; now.style.visibility=''; const o={duration:1500,easing:'cubic-bezier(.76,0,.18,1)'};
      now.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],o).onfinish=()=>{ was.style.visibility='hidden'; }; im.animate([{transform:'translateX(18%) scale(1.12)'},{transform:'none'}],o); was.firstElementChild.animate([{transform:'none'},{transform:'translateX(-14%)'}],o);
      cap.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>{ cap.textContent=S[n][1]; cap.animate([{opacity:0},{opacity:1}],{duration:600,delay:450,fill:'both'}); }; }); }
  const start=()=>{
    H.classList.add('go'); if(!live()||hero.classList.contains('late')){ H.classList.add('now'); done=true; H.classList.add('done'); size(); } else { on=true; requestAnimationFrame(tick); setTimeout(()=>{ if(!done){ H.classList.add('now'); finish(); } },4600); } // a slow phone gets the finished words, not a half-empty page
    if(!live()) return;
    setTimeout(()=>S.slice(1).forEach(x=>{ const m=new Image(); m.sizes=P[0].firstElementChild.sizes; m.srcset=PS(x[0]); }),3200); setInterval(swap,5200); setInterval(()=>{ if(idle()&&!ptr){ wave=performance.now(); wake(); } },10400);
    let off=0; const where=e=>{ if(!done) return; clearTimeout(off); ptr=all.map(r=>{ const b=r.el.getBoundingClientRect(); return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/r.f]; }); ptr.finger=e.pointerType!=='mouse'; wake(); }, leave=e=>{ clearTimeout(off); off=setTimeout(()=>{ ptr=null; wake(); },e.pointerType==='mouse'?0:600); };
    H.addEventListener('pointermove',where,{passive:true}); H.addEventListener('pointerdown',where,{passive:true}); H.addEventListener('pointerup',e=>{ if(e.pointerType!=='mouse') leave(e); }); ['pointerleave','pointercancel'].forEach(t=>H.addEventListener(t,leave));
  };
  const fonts=document.fonts&&document.fonts.load?Promise.race([document.fonts.load("20px Words",'b'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
  const shown=new Promise(r=>{ if(!root.hasAttribute('data-loading')) return r(); const m=new MutationObserver(()=>{ if(!root.hasAttribute('data-loading')){ m.disconnect(); r(); } }); m.observe(root,{attributes:true}); });
  Promise.all([fonts,shown]).then(()=>{ size(); start(); });
  let rz; addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>{ if(done) size(); },80); });
})();

/* ── THE BIG WORDS IN ARABIC: whole words arrive, the pictures change ─ */
(function(){
  const H=document.querySelector('.tya'); if(!H) return; const root=document.documentElement, hero=H.closest('.hero'), move=root.classList.contains('mo');
  const S=[['wave','Wave Fest'],['naj','NAJ Computer Trading'],['stem','Stem by Stem'],['muneera','Muneera']], P=[...H.querySelectorAll('.pn-i')], cap=H.querySelector('.pn-c'); let n=0, top=0; P[1].style.visibility='hidden';
  const swap=()=>{ if(document.hidden||hero._q>.1) return; n=(n+1)%S.length; const was=P[top], now=P[top^=1], im=now.firstElementChild; im.sizes=P[0].firstElementChild.sizes||P[1].firstElementChild.sizes; im.srcset=PS(S[n][0]); im.src=BASE+'img/type/'+S[n][0]+'.webp';
    (im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{ was.style.zIndex=0; now.style.zIndex=1; now.style.visibility=''; const o={duration:1500,easing:'cubic-bezier(.76,0,.18,1)'};
      now.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],o).onfinish=()=>{ was.style.visibility='hidden'; }; im.animate([{transform:'translateX(-18%) scale(1.12)'},{transform:'none'}],o);
      cap.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>{ cap.textContent=S[n][1]; cap.animate([{opacity:0},{opacity:1}],{duration:600,delay:450,fill:'both'}); }; }); };
  const go=()=>{ H.classList.add('go'); if(move) setInterval(swap,5200); };
  const shown=new Promise(r=>{ if(!root.hasAttribute('data-loading')) return r(); const m=new MutationObserver(()=>{ if(!root.hasAttribute('data-loading')){ m.disconnect(); r(); } }); m.observe(root,{attributes:true}); });
  const fonts=document.fonts&&document.fonts.load?Promise.race([document.fonts.load("600 20px Alex",'\u0628'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
  Promise.all([shown,fonts]).then(go);
})();

/* ── THE RING: says Drag or Open where that helps ──────────────────── */
(function(){
  const r=document.querySelector('.cr'); if(!r) return;
  addEventListener('pointermove',e=>{ const z=e.target.closest&&e.target.closest('.hero.row,.gal-s'); let t='';
    if(z&&!e.target.closest('.pk')) t=document.querySelector('.held')?T('Drag'):T(e.target.closest('.crd,.gal-s button')?'Open':'Drag');
    if(t!==r.dataset.l){ r.dataset.l=t; r.classList.toggle('lab',!!t); } },{passive:true});
})();

/* ── OPENING A PROJECT: its picture grows into the page ────────────── */
document.addEventListener('click',e=>{ const a=e.target.closest('a[href*="projects/"],a.pj-x'); if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button) return;
  const box=a.closest('.crd,.sl,.pj-x')||(a.id==='pko'&&[...document.querySelectorAll('.crd')].find(c=>c.tabIndex===0)); const im=box&&(box.querySelector('.crw,.win,.pj-xi')); if(im) im.style.viewTransitionName='shot'; });
addEventListener('pageshow',e=>{ if(e.persisted) document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>{ if(!x.closest('.pjh')) x.style.viewTransitionName=''; }); });

/* ── DARK MODE: BLACK PAINT CREEPS OUT OF THE BUTTON ───────────────────
   One full-screen picture drawn on the graphics chip. A thickness is worked out for every pixel: a spill that
   starts at the button, spreads unevenly and runs down where it gets heavy. Its slope gives the light, so it looks
   wet and round. While the page is fully covered the colours change underneath, then the paint soaks in. */
const DRIP=(function(){
  const FS=`precision highp float;
uniform vec2 R,B; uniform float T,M,D;               // B is the button, M the way to the farthest corner
float r0,S;                                          // how far the spill has got, and how thick it is
float h1(float n){ n=fract(n*.1031+.137); n*=n+33.33; n*=n+n; return fract(n); }
float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); float a=i.x+i.y*57.; return mix(mix(h1(a),h1(a+1.),f.x),mix(h1(a+57.),h1(a+58.),f.x),f.y); }
float sm(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return max(a,b)+h*h*k*.25; }
// a drop swells on the button, then it lets go and spreads
float spill(float t){ float u=clamp((t-.24)/1.62,0.,1.); return .044*smoothstep(0.,.32,t)+(M*1.16+.1)*pow(u,1.7); }
// How far the paint has to creep to get here. Some directions lead and some lag, never a clean circle, but it always
// grows away from the button (the noise climbs slower than the distance), so no island of paint can appear by itself.
float reach(vec2 d,out float g){ float dn=smoothstep(0.,.25,d.y), l=length(d*vec2(1.,mix(1.12,.84,dn))); g=smoothstep(.02,.46,l);
  float an=atan(d.x,d.y+.0001); return l+g*((n2(vec2(an*2.1+40.,l*.62+3.))-.5)*.40+(n2(vec2(an*5.3+90.,l*1.25+9.))-.5)*.16*smoothstep(.12,.85,l)); }
float way(vec2 p){ vec2 d=p-B; float g,m=length(d),c=smoothstep(.03,.5,m);
  d+=c*.17*(vec2(n2(p*2.5+3.),n2(p*2.5+19.))-.5)+smoothstep(.2,.8,m)*.05*(vec2(n2(p*7.+31.),n2(p*7.+57.))-.5);
  return reach(d,g); }
// Drips hang from the lower edge: w is the space between them, r the radius, len how far they run.
// Each is worked out once for a pixel: where it hangs, where its tip is, how thick it is, how long.
vec4 K[6]; bool any_;
vec4 hang(vec2 p,float i,float w,float r,float len,float seed){
  float a=h1(i+seed),b=h1(i*1.7+seed+3.),g=h1(i*2.3+seed+9.), x=(i+.5+(a-.5)*.55)*w, bx=x-B.x, o=r0-abs(bx)-.03-.09*b;
  if(o<=0.||abs(p.x-x)>.07) return vec4(9.);
  float e0=sqrt(max(r0*r0-bx*bx,0.))/.84, z, e1=e0+(r0-reach(vec2(bx,e0),z))*1.1; if(e1<.03) return vec4(9.);   // where the lower edge really is
  float edge=B.y+e1+(r0-reach(vec2(bx,e1),z))*.9-.075, on=smoothstep(0.,.07,o)*smoothstep(-.005,.04,r0-way(vec2(x,edge))); if(on<.02) return vec4(9.);
  float run=len*(.2+.8*g)*(1.-exp(-o*2.6)), tip=edge-.06+(run+.11)*on;                                           // it stretches out of the edge
  if(p.y>tip+.075) return vec4(9.);
  any_=true; return vec4(x,tip,r*(.72+.5*a)*mix(.55,1.,on),run); }
void gather(vec2 p){ float c=floor(p.x/.155), d=floor((p.x+.043)/.083); any_=false;
  for(int k=0;k<3;k++){ float f=float(k)-1.; K[k]=hang(p,c+f,.155,.0255,.46,1.); K[k+3]=hang(p,d+f-.518,.083,.0135,.32,31.); } }
float drips(vec2 p,float s){ float q=-1.;
  for(int k=0;k<6;k++){ vec4 v=K[k]; if(v.x>8.) continue; float y=p.y-v.y, x=p.x-v.x+v.z*.35*sin(p.y*9.+v.x*41.)*smoothstep(0.,.2,-y);
    float neck=v.z*mix(.62,1.,smoothstep(-.11,-.004,y));
    q=sm(q,neck*neck-x*x-max(y,0.)*max(y,0.)*.72-.004*smoothstep(.10,.24,-y-v.w)-.007*smoothstep(.12,.27,s),.00033); }
  return q; }
float paint(vec2 p,bool deep){
  float s=deep?1.:r0-way(p), q=any_?drips(p,s):-1.;
  float rim=S*S*.6*exp(-pow((s-S*1.1)/(S*1.1),2.)), sheet=(s<S? S*S-(S-s)*(S-s) : S*S)+rim;
  if(s>S*.3){                                        // slow folds inside, sliding down
    float f=T*.75, wx=p.x+(n2(vec2(p.x*3.1,p.y*1.5-f*.9))-.5)*.22;
    float wave=n2(vec2(wx*8.,p.y*1.9-f*1.5))*.62+n2(vec2(wx*17.+7.,p.y*3.6-f*2.4))*.26+n2(vec2(wx*3.7+3.,p.y*2.-f*1.9))*.5;
    sheet+=S*S*4.*wave*smoothstep(S*.3,S*6.5,s); }
  return sm(q,sheet,.00055); }
float box(vec2 p,vec2 c,vec2 b,float s){ vec2 d=abs(p-c)-b; return smoothstep(s,-s,max(d.x,d.y)); }
// what the wet paint mirrors: a tall window on the left, a lamp strip on the right, a low glow from the floor
vec3 room(vec3 r){ float up=-r.y;
  vec3 c=vec3(.010,.010,.013)+vec3(.05,.053,.062)*smoothstep(-.4,1.,up);
  float w=box(r.xy,vec2(-.50,-.2),vec2(.22,.6),.05), g=clamp((r.x+.74)/.46,0.,1.); w*=mix(.30,1.,g*g)*(.6+.4*smoothstep(.45,-.7,r.y));
  c+=vec3(.97,.985,1.)*w*1.5;
  c+=vec3(1.)*box(r.xy,vec2(-.38,-.12),vec2(.04,.72),.045)*.42;
  c+=vec3(1.,.97,.93)*box(r.xy,vec2(.66,-.12),vec2(.03,.6),.03)*.16;
  c+=vec3(.70,.78,.95)*box(r.xy,vec2(0.,.8),vec2(.55,.05),.08)*.22;
  return c; }
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R.y; float e=1.6/R.y;
  r0=spill(T); S=mix(.017,.034,smoothstep(.04,.6,r0)); float l=way(p);
  if(l>r0+.72){ gl_FragColor=vec4(0.); return; }                             // no paint here
  // it soaks in where it has been longest, and the page comes through
  float u=clamp((T-1.78)/.9,0.,1.), film=1.; if(u>0.) film=1.-smoothstep(0.,.42,u*(M*1.12+.62)-l-.12*n2(p*vec2(23.,9.))+.02);
  if(film<=0.){ gl_FragColor=vec4(0.); return; }
  float s0=r0-l; bool deep=s0>.31; any_=false; if(!deep&&p.y>B.y-.06) gather(p);
  if(!any_&&s0<-.08){ gl_FragColor=vec4(0.); return; }
  float q=paint(p,deep), a=0., sh=0.; vec2 g=vec2(0.);
  if(q>-.0016){ g=vec2(paint(p+vec2(e,0.),deep)-q,paint(p+vec2(0.,e),deep)-q)/e; a=clamp(.5+q/max(length(g)*1.3/R.y,1e-6)*.5,0.,1.); }
  if(a<1.) sh=smoothstep(-.0026,.0006,paint(p-vec2(.004,.011),false))*(.30-.1*D);   // soft shadow on the page behind
  if(a<=0.){ gl_FragColor=vec4(0.,0.,0.,sh); return; }
  float z=sqrt(max(q,0.)+1e-7); vec3 n=normalize(vec3(-g*.5,z*.92));
  vec3 r=vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);
  float fr=.045+.955*pow(1.-clamp(n.z,0.,1.),5.);
  vec3 c=vec3(.0195,.0195,.0215)+room(r)*(.42+.58*fr);
  c+=vec3(.93,.94,.95)*pow(1.-clamp(n.z,0.,1.),3.2)*.34*(1.-D);           // the light page shows in the very edge
  c=1.-exp(-c*1.25); c+=(h1(gl_FragCoord.x*1.7+gl_FragCoord.y*91.3)-.5)/255.;
  gl_FragColor=vec4(c*a,a+(1.-a)*sh)*film; }`;
  const LEN=2.68, COVER=1.78; let G=null, bad=false, live=null;
  // The picture program is prepared when the pointer or finger reaches the button, so the click starts at once.
  function make(){ if(G||bad) return G;
    const c=document.createElement('canvas'); c.id='drip'; c.setAttribute('aria-hidden','true'); c.width=c.height=2;
    const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
    if(!gl||!(gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)||{}).precision){ bad=true; return null; }
    const wait=gl.getExtension('KHR_parallel_shader_compile'), P=gl.createProgram();
    [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]].forEach(([t,x])=>{ const h=gl.createShader(t); gl.shaderSource(h,x); gl.compileShader(h); gl.attachShader(P,h); }); gl.linkProgram(P);
    c.addEventListener('webglcontextlost',()=>{ if(live) live(); G=null; });
    G={c,gl,P,u:null,done:()=>!wait||gl.getProgramParameter(P,wait.COMPLETION_STATUS_KHR)}; return G; }
  function ready(){ const {gl,P}=G; if(G.u) return true; if(!gl.getProgramParameter(P,gl.LINK_STATUS)){ bad=true; return false; }
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(P,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    G.u={}; ['R','B','T','M','D'].forEach(k=>G.u[k]=gl.getUniformLocation(P,k)); return true; }
  // cover() changes the colours while nothing of the page can be seen. Returns false when this screen can't draw paint.
  function run(x,y,cover){ if(live) live(); if(!make()||G.gl.isContextLost()) return false;
    const {c,gl}=G; let k=1, t=.05, last=0, slow=0, n=0, W=0, H=0, did=false, raf=0, u=null; const t0=performance.now();
    const flip=()=>{ if(!did){ did=true; cover(); } }, stop=()=>{ cancelAnimationFrame(raf); live=null; flip(); c.remove(); c.width=c.height=2; };
    const fit=()=>{ const d=Math.min(devicePixelRatio||1,2,Math.sqrt(2.4e6/(W*H)))*k; c.width=Math.max(2,Math.round(W*d)); c.height=Math.max(2,Math.round(H*d)); gl.viewport(0,0,c.width,c.height); gl.uniform2f(u.R,c.width,c.height); };
    const frame=now=>{
      if(!u){ if(!G||!G.done()&&now-t0<1200){ if(!G) return stop(); raf=requestAnimationFrame(frame); return; }
        if(!ready()) return stop(); u=G.u; document.body.append(c); W=c.clientWidth; H=c.clientHeight; if(!W||!H) return stop(); fit(); gl.uniform2f(u.B,x/H,y/H); gl.uniform1f(u.M,Math.hypot(Math.max(x,W-x),Math.max(y,H-y)*.84)/H); }
      const dt=last?now-last:16; last=now; t+=Math.min(dt,k<.3?160:50)/1000;   // a late frame waits, the paint never jumps
      if(t>=LEN) return stop();
      if(++n>2&&dt>34&&k>.25&&++slow>1){ k*=.6; slow=0; fit(); }                 // a slow screen gets a softer, lighter picture
      if(t>=COVER&&!did){ flip(); last=0; }
      gl.uniform1f(u.T,t); gl.uniform1f(u.D,did?1:0); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(frame); };
    live=stop; raf=requestAnimationFrame(frame); return true; }
  return {make,run,stop:()=>live&&live()};
})();

/* ── TOP BAR: DARK MODE, AND THE MOVEMENT SWITCH ───────────────────── */
(function(){
  const R=document.documentElement, save=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  const paint=dark=>{ if(dark) R.dataset.theme='dark'; else delete R.dataset.theme; const m=document.querySelector('meta[name=theme-color]'); if(m) m.content=dark?'#0e0e10':'#f4f4f2'; document.querySelectorAll('.nt-d').forEach(b=>{ b.setAttribute('aria-pressed',dark); b.title=T(dark?'Light mode':'Dark mode'); }); };
  paint(R.dataset.theme==='dark');
  document.querySelectorAll('.nt-d').forEach(b=>{
    b.addEventListener('click',()=>{ DRIP.stop(); const dark=R.dataset.theme!=='dark', r=b.getBoundingClientRect(); save('theme',dark?'dark':'light');
      if(dark&&!window.CALM&&DRIP.run(r.left+r.width/2,r.top+r.height/2,()=>paint(true))) return;
      if(document.startViewTransition&&!window.CALM) document.startViewTransition(()=>paint(dark)); else paint(dark); });
    if(!window.CALM) ['pointerenter','pointerdown','focus'].forEach(e=>b.addEventListener(e,()=>{ if(R.dataset.theme!=='dark') DRIP.make(); },{passive:true})); });
  if(R.classList.contains('rm')){ const b=document.createElement('button'); b.type='button'; b.id='mot'; b.textContent=T(window.CALM?'Turn motion on':'Turn motion off'); b.addEventListener('click',()=>{ save('motion',window.CALM?'on':'off'); location.reload(); }); document.body.append(b); }
})();
