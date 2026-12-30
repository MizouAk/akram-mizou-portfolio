(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const control = $('.motion-switch'), dialog = $('#detail');
  const stage = $('.stage'), artwork = $('.sculpture');
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const PI = Math.PI, TAU=PI*2, {cos,sin,exp} = Math;
  const clamp = (n,a=0,b=1) => Math.max(a,Math.min(b,n));
  let allowed = false, paused = false, clock = 0, frame = 0, last = 0;
  let showHero = true, showModel = false;
  try { paused = localStorage.getItem('akram-motion') === 'paused'; } catch {}
  function layer(canvas) { return {canvas, ctx:canvas.getContext('2d'),w:0,h:0}; }
  const model=layer(artwork), field=layer($('.field')), stream=layer($('.stream'));
  function size(l) {
    const {width,height} = l.canvas.getBoundingClientRect();
    if (l.w === width && l.h === height) return;
    const ratio = Math.min(2,window.devicePixelRatio || 1);
    l.canvas.width = width*ratio;
    l.canvas.height = height*ratio;
    l.w = width; l.h = height;
    l.ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  // A fixed particle seed keeps the scene stable during resizing and motion changes.
  let seed = 216;
  function rand(){seed=(seed * 16807) % 2147483647;return seed/2147483647}
  const stars = Array.from({length:300}, () => [rand(),rand(),rand(),rand()*6]);
  let cursor=0, target=0;
  stage.addEventListener('pointermove',e => {
    if (!allowed || e.pointerType === 'touch') return;
    const b=stage.getBoundingClientRect();
    target=clamp((e.clientY-b.top)/b.height-.5,-.5,.5);
  },{passive:true});
  stage.addEventListener('pointerleave',()=>target=0);

  // Parameterize parallel paths across the back and front of the portrait.
  function drawFlow(layer,t,front) {
    const {w,h,ctx:c}=layer;
    if (!w || !h) return;
    c.clearRect(0,0,w,h);
    const small = w < 705, tick = t * .32;
    const rows = front ? 21 : 31, cols = Math.floor(w/(small?5.4:6.5));
    const paint=c.createLinearGradient(0,0,w,0);
    paint.addColorStop(0,'#3152ff00');
    paint.addColorStop(.13,'#225bff44');
    paint.addColorStop(.24,'#4687ff');
    paint.addColorStop(.39,'#40c8ff');
    paint.addColorStop(.53,front ? '#3d73ff' : '#2d71ff');
    paint.addColorStop(.71,'#497cff');
    paint.addColorStop(.82,'#4cdcff');
    paint.addColorStop(1,'#6d5aff00');
    c.fillStyle=paint;c.strokeStyle=paint;
    if (!front) {
      for(const [x,y,r,p] of stars) {
        c.globalAlpha=(.5+.36*sin(tick*2+p))*Math.min(1,y*8,(1-y)*7);
        c.beginPath();c.arc(x*w,(y+.006*sin(tick+p))*h,r*r*1.65+.42,0,TAU);c.fill();
      }
    }
    c.globalCompositeOperation='lighter';
    for(let i=0;i<rows;i++) {
      const v=i/(rows-1), a=v-.5, cycle=tick+a*1.9;
      const dots=new Path2D(), line=new Path2D();
      const phase=(t*.28+.19*sin(i))%1;
      const radius=(.64+v*.63)*(small ? .85 : 1);
      const shift=.015*sin(cycle)+cursor*.036;
      for(let j=-1;j<=cols+1;j++){
        const u=(j+phase)/cols;
        const x=u*w;
        const y=h*(shift+(front
          ? .792+.071*sin(10.2*u-3.8+.35*sin(cycle))+.034*cos(18*u+cycle*.33+v)+a*(.103+.071*cos(12*u+cycle*.32))
          : .52+.135*sin(9.2*u-2.55+.25*cos(cycle))+.052*sin(18*u+cycle*.38+1.6*v)+a*(.21+.108*cos(11*u+.44*sin(cycle)))-.29*(u-.5)));
        if (j===-1) line.moveTo(x,y); else line.lineTo(x,y);
        const r=radius*(.84+.19*sin(j*.32+cycle+v*9));
        dots.moveTo(x+r,y);dots.arc(x,y,r,0,TAU);
      }
      if(i%3===0 || i===rows-1) {
        c.globalAlpha=(front ? .30 : .27)*(i%6===0?1:.46); c.lineWidth=.75; c.stroke(line);
      }
      c.globalAlpha=(front ? .35 : .51)*(.78+.37*sin(i*.91+tick));
      c.fill(dots);
      // Short highlights travel along a few paths, never across the face.
      if(i===3 || i===rows-1 || i===12) {
        c.setLineDash([16, 1250]);
        c.lineDashOffset=-((t*38+i*83)%1266);
        c.globalAlpha=.82; c.lineWidth=1.45;
        c.stroke(line);
        c.setLineDash([]);
      }
    }
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
  }

  // Points are addressed consistently across each 3D surface to morph without cuts.
  const n=1680, pose=new Float32Array(n*3), startPose=pose.slice();
  const colors=['#6ac3ff','#75a6ff','#b18bff','#6edaef','#61dfd3'];
  const fades=['#346efe','#4268fd','#7747fc','#338bd9','#0caaa8'];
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
        const r=rim ? .74*Math.sqrt(v/.24):.74;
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

  const rows=$$('.skill-row'), keys=$('.skill-keys'), current=$('.skill-current');
  function select(i,force=false) {
    if (!force && i===choice) return;
    choice=i; yawStart=yaw; tiltStart=tilt;
    startPose.set(pose); nextPose=surfaces[i];
    transitionTime=clock; transitioning=allowed;
    if (!allowed) pose.set(nextPose);
    $('.skill-layout').style.setProperty('--accent',colors[i]);
    rows.forEach((row,j) => {
      const button = row.querySelector('button'), active=j===i;
      row.classList.toggle('current',active);
      button.setAttribute('aria-pressed',String(active));
      keys.children[j].setAttribute('aria-pressed',String(active));
      keys.children[j].setAttribute('aria-label',button.textContent);
      if (active) current.textContent=button.textContent;
    });
    if(!allowed)paintModel(clock);
  }
  rows.forEach((row,i)=>{
    const title=row.querySelector('h3'), button=document.createElement('button');
    button.append(title.firstElementChild);
    title.append(button);
    const key=document.createElement('button');
    key.append(row.querySelector('svg').cloneNode(true));
    keys.append(key);
    for(const el of [button,key]){
      el.addEventListener('click',()=>select(i));
      el.addEventListener('focus',()=>select(i));
    }
    row.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse' && allowed && innerWidth>960)select(i);
    });
  });
  artwork.addEventListener('pointermove',e=>{
    if(!allowed)return;
    const b=artwork.getBoundingClientRect();viewTarget=((e.clientX-b.left)/b.width-.5)*1.6;
  },{passive:true});
  artwork.addEventListener('pointerleave',()=>viewTarget=0);
  function paintModel(t){
    const {w,h,ctx:c}=model;
    if(!w||!h)return;
    c.clearRect(0,0,w,h);
    const a=clamp((t-transitionTime)/.93);
    const phase=transitioning ? .5-.5*cos(PI*a) : 1;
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

  function active(){return allowed && !document.hidden && !dialog.open && (showHero||showModel)}
  function draw(now) {
    frame=0;
    if(!active())return;
    if(now-last>32) {
      clock+=Math.min(.06,(now-last)/1000);
      last=now;
      if(showHero){
        cursor+=(target-cursor)*.075;
        drawFlow(field,clock,false);
        drawFlow(stream,clock,true);
      }
      if(showModel) {
        viewAngle+=(viewTarget-viewAngle)*.07;
        paintModel(clock);
      }
    }
    frame=requestAnimationFrame(draw);
  }
  function schedule() {
    if (active()&&!frame) frame=requestAnimationFrame(draw);
    if (!active()&&frame) {cancelAnimationFrame(frame);frame=0}
  }
  function fit(){
    [model,field,stream].forEach(size);
    drawFlow(field,clock,false);
    drawFlow(stream,clock,true);
    paintModel(clock);
  }
  function label(){
    const fr=root.lang==='fr';
    const text=paused ? (fr?'Reprendre les animations':'Resume motion') : (fr?'Suspendre les animations':'Pause motion');
    control.setAttribute('aria-label',text);
    control.title=text;
  }
  function preferences(){
    allowed=!paused&&!pref.matches;
    root.dataset.motion=allowed?'on':'off';
    control.hidden=pref.matches;
    if (!allowed) {
      transitioning=false;pose.set(nextPose);
      document.getAnimations().forEach(a=>{if(a.id==='reveal')a.cancel()});
    }
    label();fit();schedule();
  }
  control.addEventListener('click',()=>{
    paused=!paused;
    try {localStorage.setItem('akram-motion',paused?'paused':'active')} catch {}
    preferences();
  });
  document.addEventListener('languagechange',()=>{label();select(choice,true)});
  pref.addEventListener('change',preferences);
  document.addEventListener('visibilitychange',schedule);
  new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});
  const sizing=new ResizeObserver(fit);
  sizing.observe(stage); sizing.observe(artwork);
  const visibility=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(target===stage)showHero=isIntersecting;
      if(target===artwork)showModel=isIntersecting;
    });
    schedule();
  });
  visibility.observe(stage);visibility.observe(artwork);
  select(0,true);preferences();

  // Start on intersection, never hide content while the page waits for JavaScript.
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      reveal.unobserve(entry.target);
      if(allowed&&entry.target.animate){
        const i = entry.target.matches('.project,.cert') ? [...entry.target.parentElement.children].indexOf(entry.target) : 0;
        entry.target.animate([{opacity:.28,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],
          {id:'reveal',duration:520,delay:55*i,easing:'cubic-bezier(.18,.75,.2,1)',fill:'backwards'});
      }
    }
  },{rootMargin:'0px 0px 24px 0px'});
  $$('[data-reveal]').forEach(el=>reveal.observe(el));
})();
