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

  // Contours generated in polar coordinates. The cursor changes their inclination.
  function drawFlow(layer,t,front){
    const {ctx:c,w,h}=layer;
    if(!w||!h)return;
    c.clearRect(0,0,w,h);
    const unit=Math.min(w*.69,h*1.09);
    const cx=w*.538,cy=h*.51;
    const angle=t*.19, small=w<680;
    if(!front){
      c.fillStyle='#e7ffd6';
      for(const [u,v,r,p] of stars){
        c.globalAlpha=(.23+.21*sin(angle*4+p))*Math.min(1,v*7,(1-v)*7);
        c.fillRect(u*w,h*(v+.012*sin(p+angle)),Math.max(.6,r*1.4),Math.max(.6,r*1.4));
      }
      c.globalAlpha=1;
      const gradient=c.createLinearGradient(.11*w,0,w,.45*h);
      gradient.addColorStop(0,'#d3ff5344');
      gradient.addColorStop(.31,'#c5ff56');
      gradient.addColorStop(.62,'#ccff68');
      gradient.addColorStop(1,'#bdff3366');
      c.strokeStyle=gradient;
      const N=small?48:77, K=small?185:280;
      const ax=-.42+.08*sin(angle*.72)+.18*cursor, co=cos(ax), si=sin(ax);
      for(let i=0;i<N;i++){
        const f=i/(N-1),off=angle+f*1.28,rib=.6+.4*cos(7*f-.2);
        c.beginPath();
        for(let j=0;j<=K;j++){
          const a=TAU*j/K,b=a+off*.38;
          const r=.334+.19*f+.065*sin(3*a-1.5+off)+.024*cos(5*a+off*1.3)+.014*cos(7*a+f*3+angle);
          const x=1.06*r*cos(a)+.024*sin(a*3+angle),y=.75*r*sin(a)+.083*sin(2*a+f*2+.3*sin(angle))+.034*cos(2*b+off);
          const px=cx+unit*(x*co-y*si),py=cy+unit*(y*co+x*si);
          if(!j)c.moveTo(px,py);else c.lineTo(px,py);
        }
        c.closePath();
        c.lineWidth=(small ? .62 : .8);
        c.globalAlpha=(.19+.52*rib)*(.28+.72*sin(f*PI)**.7);
        c.stroke();
        if(i%17===0){
          c.globalAlpha=.95;
          c.lineWidth=small ? .8 : 1.1;
          c.setLineDash([unit*.095,unit*2.35]);c.lineDashOffset=unit*(t*.054+i*.23);
          c.stroke();c.setLineDash([]);
        }
      }
    }else{
      const gradient=c.createLinearGradient(w*.09,0,.94*w,0);
      gradient.addColorStop(0,'#c9ff5e00');
      gradient.addColorStop(.2,'#c9ff5e');
      gradient.addColorStop(.51,'#c9ff5e99');
      gradient.addColorStop(.86,'#c9ff5ee6');
      gradient.addColorStop(1,'#c9ff5e00');
      c.fillStyle=gradient;
      const K=small?85:174;
      for(let i=0;i<21;i++){
        const f=i/20, s=sin(f*PI);
        c.globalAlpha=.42*s;
        const d=small ? .88 : 1.26;
        for(let j=0;j<K;++j){
          const u=(j+((t*1.4)%1))/K;
          const y=.738+.158*f+.088*sin(9*u-2.2+f*.75+cursor*.23)+.051*cos(16*u+f*1.7+angle)+.02*sin(32*u+angle);
          c.fillRect(u*w,y*h,d,d);
        }
      }
    }
    c.globalAlpha=1;
  }
  // Points are addressed consistently across each 3D surface to morph without cuts.
  const n=1680, pose=new Float32Array(n*3), startPose=pose.slice();
  const colors=['#c5fa54','#b296ff','#b18bff','#6edaef','#61dfd3'];
  const fades=['#6aba23','#6651d9','#7747fc','#338bd9','#0caaa8'];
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
    const text=paused ? 'Reprendre les animations' : 'Suspendre les animations';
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


  const covers=$$('.cover');
  let waiting=false;
  function updateDepth(){
    waiting=false;
    if(!allowed||document.hidden||dialog.open)return;
    const rate=innerWidth<=740 ? .035 : .092;
    const dy=Math.max(0,Math.min(scrollY,innerHeight));
    const boxes=covers.map(card=>card.getBoundingClientRect());
    stage.style.setProperty('--photo-y',(dy*rate).toFixed(2)+'px');
    stage.style.setProperty('--wave-y',(dy*rate*1.63).toFixed(2)+'px');
    boxes.forEach((box,i)=>{
      if(box.bottom<0||box.top>innerHeight||!box.height)return;
      const progress=clamp((box.top+box.height/2-innerHeight/2)/(innerHeight+box.height),-.5,.5);
      covers[i].style.setProperty('--offset',(progress*box.height*.125).toFixed(2)+'px');
    });
  }
  function requestDepth(){
    if(waiting||!allowed)return;
    waiting=true;requestAnimationFrame(updateDepth);
  }
  window.addEventListener('scroll',requestDepth,{passive:true});
  window.addEventListener('resize',requestDepth);
  $('.section-head').addEventListener('click',requestDepth);
  control.addEventListener('click',requestDepth);
  requestDepth();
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
