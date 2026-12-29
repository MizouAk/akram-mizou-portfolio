/* Both canvases run on a shared clock, suspended while they are outside the viewport. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const hero = $('.hero'), stage = $('.stage'), artwork = $('.sculpture');
  const tiles = $$('.tile'), cards = $$('.project'), timeline = $$('.event:has(+.event)');
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const control = $('.motion-switch'), dialog = $('#detail');
  const PI = Math.PI, TAU = 2*PI, {cos, sin, pow, exp} = Math;
  const clamp = (n,a=0,b=1) => Math.max(a, Math.min(b,n));
  const ease = 'cubic-bezier(.18,.85,.18,1)';
  const animations = new Set();
  let stopped = false, allowed = false;
  try { stopped = localStorage.getItem('akram-motion') === 'paused'; } catch {}
  const play = (el,frames,duration,delay=0,easing=ease) => {
    if(!allowed || !el?.animate) return;
    const a = el.animate(frames,{duration,delay,easing,fill:'backwards'});
    animations.add(a);
    a.oncancel = a.onfinish = () => animations.delete(a);
    return a;
  };
  const pop = (el,offset,delay=0) => play(el,[
    {opacity:0,transform:'translateY('+offset+'px)'},
    {opacity:1,transform:'translateY(0)'}
  ],675,delay);
  function applyPreference() {
    allowed = !pref.matches && !stopped;
    root.dataset.motion = allowed ? 'on' : 'off';
    control.hidden = pref.matches;
    control.title = allowed ? 'Suspendre les animations' : 'Activer les animations';
    control.setAttribute('aria-label',control.title);
    if (!allowed) {
      animations.forEach(a=>a.cancel());
      tiles.forEach(t => t.style.removeProperty('translate'));
      targetX = targetY = mouseX = mouseY = 0;
      pulses.length=0;
      if (nextPose) { pose.set(nextPose); transitioning = false; }
    }
    redraw();
  }
  control.addEventListener('click',()=>{
    stopped=!stopped;
    try {localStorage.setItem('akram-motion',stopped?'paused':'enabled')} catch {}
    applyPreference();
  });
  pref.addEventListener('change',applyPreference);

  function intro(){
    if (!allowed || scrollY > 70 || location.hash && location.hash !== '#accueil') return;
    pop($('.availability'),12,40);
    let count=0;
    for (const word of $$('#name strong')) {
      const text=word.textContent;
      word.textContent='';
      for(const char of text){
        const letter=document.createElement('i');
        letter.className='letter';
        letter.textContent=char;
        word.append(letter);
        play(letter,[
          {opacity:0, transform:'perspective(440px) translateY(.55em) rotateX(-78deg)'},
          {opacity:1, transform:'perspective(440px) translateY(-.04em) rotateX(3deg)',offset:.7},
          {opacity:1, transform:'perspective(440px) translateY(0) rotateX(0deg)'}
        ],710,85+count++*31);
      }
    }
    play($('#name span'),[
      {opacity:0,transform:'translate(.25em,-.87em)'},
      {opacity:1,transform:'translateY(0) scale(1.16,.79)',offset:.43},
      {transform:'translateY(-.23em) scale(.9,1.04)',offset:.64},
      {transform:'translateY(0) scale(1.08,.89)',offset:.8},
      {transform:'translateY(-.058em)',offset:.89},
      {transform:'none'}
    ],640,410,'ease-in-out');
    for(const [i,el] of $$('.role,.summary,.intro .actions,.intro .socials').entries())pop(el,15,215+85*i);
    play($('.backdrop'),[{scale:'.54',opacity:.35},{scale:'1',opacity:1}],900);
    play($('.portrait'),[{opacity:0,clipPath:'inset(100% 0 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],780,65);
    play($('.axis'),[{scale:'.75',opacity:0},{scale:'1',opacity:1}],950,120);
    tiles.forEach((t,i)=>play(t,[
      {opacity:0,scale:'.35',rotate:'-22deg'},
      {opacity:1,scale:'1.08',rotate:'4deg',offset:.67},
      {opacity:1,scale:'1',rotate:'0deg'}
    ],730,330+i*115));
  }

  // A perspective ribbon of points with travelling pulses and cursor deflection.
  const ribbon = $('.ribbon'), cloud = $('.cloud');
  const layer = el=>({el,ctx:el.getContext('2d'),w:0,h:0});
  const wave=layer(ribbon), model=layer(cloud);
  let showHero=true,showModel=false, then=0,raf=0,clock=0,oldTime=-1;
  let targetX=0,targetY=0,mouseX=0,mouseY=0, pointer=null, scrollPart=0;
  const pulses=[];
  function size(l) {
    const w = l.el.clientWidth, h = l.el.clientHeight;
    if(!w || !h) return;
    const ratio=Math.min(devicePixelRatio||1, l===wave ? 1.55 : 2);
    l.w=w;l.h=h;
    l.el.width=Math.round(w*ratio);
    l.el.height=Math.round(h*ratio);
    l.ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  function paintWave(t) {
    const {w,h,ctx:c}=wave;
    if(!w||!h)return;
    const small = w<=780, start=small?0:w*.20;
    const rows=small?24:36, dx=small?7:8.8;
    c.clearRect(0,0,w,h);
    const fx=w*(small?.52:.72);
    const cycle=t*.78, shift=mouseY*13 + scrollPart*28;
    const color=c.createLinearGradient(start,h*.55,w,h*.42);
    color.addColorStop(0,'#373ded');
    color.addColorStop(.42,'#115ef4');
    color.addColorStop(.72,'#21b2f4');
    color.addColorStop(1,'#3646fa');
    c.fillStyle=color; c.strokeStyle=color;
    let rr = pulses.length ? pulses[pulses.length-1] : null;
    if(rr && t-rr.at>1.9){pulses.length=0;rr=null}
    const x0=start+((t*12)%dx)-2*dx;
    const span=small? w*1.65:w*.82;
    for(let j=0;j<rows;j++){
      const r=j/(rows-1),z=r-.5;
      const drift = .58*cycle+z*2.55;
      const alpha=.35+.3*cos(4*z-.8+cycle);
      const baseline=small?.46:.535;
      const radius=small?.85+.52*r:.95+.65*r;
      const path=new Path2D(),dots=new Path2D();
      let k=0;
      for(let x=x0; x < w+dx*2;x+=dx){
        const u=(x-fx)/span + mouseX*.015;
        const a = sin(9.4*u+drift*.73), b=cos(17.4*u+z*2.7-cycle*.87);
        const bow=cos(7.2*u+z+cycle*.43);
        const base = baseline+(small?.22:.20)*a+.07*b+.14*z+z*.145*bow;
        let y=base*h + shift, px=x+5*sin(cycle*.52+z*2.1);
        if(pointer){
          const d2=(x-pointer.x)**2+(y-pointer.y)**2;
          if(d2<53000) {
            const pull=exp(-d2/10500)*.32;
            px+=(x-pointer.x)*pull;
            y+=(y-pointer.y)*pull;
          }
        }
        if(rr){
          const elapsed=t-rr.at,dist=Math.hypot(px-rr.x,y-rr.y)-elapsed*475;
          if(Math.abs(dist)<106)y+=28*cos(dist*.043)*exp(-dist*dist/2600)*exp(-elapsed*1.25);
        }
        if(j%4===0){ if(!k)path.moveTo(px,y);else path.lineTo(px,y) }
        dots.moveTo(px+radius,y);dots.arc(px,y,radius,0,TAU);
        k++;
      }
      if(j%4===0){c.globalAlpha=.11;c.lineWidth=.72;c.stroke(path)}
      c.globalAlpha=clamp(alpha+.13*r,.16,.68);c.fill(dots);
    }
    c.globalAlpha=1;
  }
  hero.addEventListener('pointermove',e=>{
    if(!allowed||e.pointerType==='touch')return;
    const b=ribbon.getBoundingClientRect();
    targetX=clamp(((e.clientX-b.left)/b.width-.6)*2,-1,1);
    targetY=clamp(((e.clientY-b.top)/b.height-.5)*2,-1,1);
    pointer={x:e.clientX-b.left,y:e.clientY-b.top};
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{targetX=targetY=0;pointer=null});
  hero.addEventListener('pointerdown',e=>{
    if(!allowed||e.target.closest('button,a'))return;
    const b=ribbon.getBoundingClientRect();
    pulses[0]={x:e.clientX-b.left,y:e.clientY-b.top,at:clock};
  },{passive:true});
  function floatTiles(time){
    for (let i=0;i<tiles.length;i++){
      const depth=[14,22,17][i];
      const x=mouseX*depth+sin(time*.93+i*1.74)*4;
      const y=mouseY*depth+cos(time*1.34+2.9*i)*7-(i===1?8:25)*scrollPart;
      tiles[i].style.translate=x.toFixed(1)+'px '+y.toFixed(1)+'px';
    }
  }

  // Points are addressed consistently across each 3D surface to morph without cuts.
  const n=1680, pose=new Float32Array(n*3), startPose=pose.slice();
  const colors=['#2457f5','#1762db','#6b49dd','#0c77b5','#008274'];
  const fades=['#26bafe','#209ff3','#a982ff','#21bccf','#20cabb'];
  const frac=x=>x-Math.floor(x);
  function shape(mode) {
    const p=new Float32Array(n*3);
    for(let i=0;i<n;i++){
      const q=i/n, u=frac(i*.61803398875),v=frac(i*.41421356237),w=frac(i*.73205080757);
      let x=0,y=0,z=0;
      if(mode===0){
        // Torus knot with three interwoven arcs, a view of the pipeline.
        const a=q*TAU, tube=TAU*u, radius=.80+.315*cos(3*a)+.175*cos(tube);
        x=radius*cos(2*a);y=radius*sin(2*a);z=.515*sin(3*a)+.18*sin(tube);
      } else if(mode===1){
        const tier=Math.floor(q*3), a=TAU*u, rim=v<.24;
        const r=rim?.74*Math.sqrt(v/.24):.74;
        x=r*cos(a);z=r*sin(a);y=(tier-1)*.571+(rim?-.228:(v-.62)*.60);
      } else if(mode===2){
        const bar=i%5,h=[.58,1.06,.84,1.43,1.85][bar];
        const a=u*4,side=Math.floor(a),s=frac(a)*2-1;
        x=(bar-2)*.42+.16*[1,s,-1,s][side];z=.28*[s,1,s,-1][side];y=.86-v*h;
        if(w<.15){y=.86-h;x=(bar-2)*.42+.16*s;z=.56*(v-.5)}
      } else if(mode===3){
        const a=(i%48)/47*2-1,b=Math.floor(i/48)/34*2-1;
        x=a*1.11;z=b*1.11;y=.39-1.34*exp(-3.55*(a*a+b*b));
      } else {
        const tier=Math.floor(q*3),a=u*4,side=Math.floor(a),s=frac(a)*2-1;
        const k=v<.49?1:Math.sqrt((v-.49)/.51);
        x=.83*k*[1,s,-1,s][side];z=.83*k*[s,1,s,-1][side];
        y=(tier-1)*.57+(v<.49?w*.115:0);
      }
      p.set([x,y,z],i*3);
    }
    return p;
  }
  const surfaces=Array.from({length:5},(_,i)=>shape(i));
  let choice=0, transitionTime=0, transitioning=false, nextPose=surfaces[0];
  pose.set(nextPose);
  let viewTarget=0,viewAngle=0, yawStart=0, tiltStart=.45, tilt=.45, yaw=0;
  const rows=$$('.skill-list>div');
  const ribbonTitle=$('.labelline span');
  const keys=document.createElement('div');
  keys.className='skill-keys';keys.setAttribute('role','group');keys.setAttribute('aria-label','Illustrations des compétences');
  $('.skills-intro').append(keys);
  function choose(i,force=false){
    if(!force && choice===i)return;
    choice=i;
    yawStart=yaw;tiltStart=tilt;
    startPose.set(pose);
    nextPose=surfaces[choice];
    transitionTime=clock;
    transitioning=allowed;
    if(!allowed)pose.set(nextPose);
    ribbonTitle.textContent=rows[i].querySelector('h3').textContent;
    $('.skill-layout').style.setProperty('--accent',colors[i]);
    rows.forEach((row,id)=>{
      row.classList.toggle('current',i===id);
      row.querySelector('button').setAttribute('aria-pressed',String(id===i));
      keys.children[id].setAttribute('aria-pressed',String(id===i));
    });
    if(!force)pop(ribbonTitle,5);
    redraw();
  }
  rows.forEach((row,i)=>{
    const h=row.querySelector('h3'),button=document.createElement('button');
    button.type='button';button.textContent=h.textContent;
    h.replaceChildren(button);
    const item=document.createElement('button');
    item.type='button';
    item.setAttribute('aria-label',button.textContent);
    item.append(row.firstElementChild.cloneNode(true));keys.append(item);
    item.addEventListener('click',()=>choose(i));
    button.addEventListener('click',()=>choose(i));
    button.addEventListener('focus',()=>choose(i));
    row.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse' && allowed && innerWidth>980)choose(i);
    });
  });
  artwork.addEventListener('pointermove',e=>{
    const b=artwork.getBoundingClientRect();viewTarget=((e.clientX-b.left)/b.width-.5)*1.6;
  },{passive:true});
  artwork.addEventListener('pointerleave',()=>viewTarget=0);
  function paintModel(t){
    const {w,h,ctx:c}=model;
    if(!w||!h)return;
    c.clearRect(0,0,w,h);
    const a=clamp((t-transitionTime)/.93);
    const phase=transitioning?.5-.5*cos(PI*a):1;
    const burst=.23*sin(phase*PI);
    const targetTilt=[.45,.32,.21,.38,.48][choice];
    const targetYaw=[t*.38,t*.32,-.46,-.66,-.77][choice];
    tilt=tiltStart+(targetTilt-tiltStart)*phase;
    yaw=yawStart+phase*Math.atan2(sin(targetYaw-yawStart),cos(targetYaw-yawStart));
    const look=yaw+viewAngle+sin(t*.84)*.12;
    const cy=cos(look),sy=sin(look),ct=cos(tilt),st=sin(tilt);
    const s=Math.min(w*.338,h*.32),x0=w*.5,y0=h*.465;
    const buckets = Array.from({length:9},()=>new Path2D());
    for(let i=0;i<n;i++){
      const k=3*i;
      if(transitioning){
        const b=phase+burst*.44*sin(i*1.84);
        pose[k]=startPose[k]+b*(nextPose[k]-startPose[k])+burst*sin(i*2.07);
        pose[k+1]=startPose[k+1]+b*(nextPose[k+1]-startPose[k+1])+burst*cos(i*.92);
        pose[k+2]=startPose[k+2]+b*(nextPose[k+2]-startPose[k+2]);
      }
      const x=pose[k], y=pose[k+1], z=pose[k+2];
      const rx=x*cy+z*sy, rz=z*cy-x*sy;
      const ry=y*ct-rz*st, depth=y*st+rz*ct;
      const scale=s*5.8/(5.8-depth);
      const px=x0+rx*scale, py=y0+ry*scale;
      const bucket=clamp(Math.round(4+depth*3.55),0,8);
      const radius=Math.max(.64,(.88+.17*bucket)*s/121);
      const path=buckets[bucket];path.moveTo(px+radius,py);path.arc(px,py,radius,0,TAU);
    }
    if(phase>=1)transitioning=false;
    for(let i=0;i<9;i++){
      c.globalAlpha=.29+.083*i;
      c.fillStyle=i<4?fades[choice]:colors[choice];c.fill(buckets[i]);
    }
    c.globalAlpha=1;
  }
  function visible(){return allowed && !document.hidden && !dialog.open && (showHero||showModel)}
  function draw(now){
    raf=0;if(!visible())return;
    const dt=then?Math.min((now-then)/1000,.066):.016;
    then=now;
    const smoothing=1-exp(-dt*5.8);
    clock+=dt;
    mouseX+=(targetX-mouseX)*smoothing;
    mouseY+=(targetY-mouseY)*smoothing;
    viewAngle+=(viewTarget-viewAngle)*smoothing;
    if(showHero)floatTiles(clock);
    if(clock-oldTime>=.029){
      if(showHero)paintWave(clock);
      if(showModel)paintModel(clock);
      oldTime=clock;
    }
    raf=requestAnimationFrame(draw);
  }
  function redraw(){
    then=0;
    if(!allowed){paintWave(0);paintModel(0)}
    if(!raf && visible())raf=requestAnimationFrame(draw);
  }
  function fit(){size(wave);size(model);paintWave(clock);paintModel(clock);redraw()}
  const resizer = new ResizeObserver(fit);
  resizer.observe(cloud);resizer.observe(ribbon);
  const watcher=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      const el=entry.target;
      if(el===hero){showHero=entry.isIntersecting;hero.classList.toggle('out-of-view',!showHero)}
      if(el===artwork)showModel=entry.isIntersecting;
      if(el.matches('.project'))el.classList.toggle('in-view',entry.isIntersecting);
    }
    redraw();
  });
  [hero,artwork,...cards].forEach(el=>watcher.observe(el));
  document.addEventListener('visibilitychange',redraw);
  new MutationObserver(redraw).observe(dialog,{attributes:true,attributeFilter:['open']});
  function track(){
    const h=innerHeight,y=scrollY;
    $('.reading').style.setProperty('--read',clamp(y/Math.max(1,root.scrollHeight-h)));
    scrollPart=clamp(y/Math.max(1,hero.offsetHeight));
    if(!allowed)return;
    for(const el of timeline){
      const r=el.getBoundingClientRect();
      el.style.setProperty('--travel',clamp((.79*h-r.top)/r.height));
    }
  }
  window.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize',track);
  const onEntry=new IntersectionObserver(entries=>{
    let offset=0;
    for(const e of entries){
      if(!e.isIntersecting)continue;
      onEntry.unobserve(e.target);
      const el=e.target;
      if(el.getBoundingClientRect().top<innerHeight*.42) continue;
      pop(el,23,Math.min(offset++*66,192));
    }
  },{rootMargin:'0px 0px -3% 0px'});
  $$('.section-head,.skill-list>div,.skills-intro,.timeline h3,.event,.credentials a,.contact-main,.section>h2').forEach(el=>onEntry.observe(el));
  for(const card of cards){
    card.addEventListener('pointermove',e=>{
      if(!allowed || e.pointerType!=='mouse')return;
      const b=card.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
      card.style.setProperty('--ax',((.5-y)*4)+'deg');
      card.style.setProperty('--ay',((x-.5)*6)+'deg');
      card.style.setProperty('--cx',100*x+'%');
      card.style.setProperty('--cy',Math.min(y*250,100)+'%');
    },{passive:true});
    card.addEventListener('pointerleave',()=>{card.style.removeProperty('--ax');card.style.removeProperty('--ay')});
  }
  $('.filters').addEventListener('click',e=>{
    if(!allowed||!e.target.closest('button'))return;
    cards.filter(c=>!c.hidden).forEach((el,i)=>{
      play(el,[{opacity:.3,transform:'translateY(16px) scale(.976)'},{opacity:1,transform:'none'}],500,i*60);
    });
  });
  choose(0,true);
  applyPreference();fit();intro();track();
})();
