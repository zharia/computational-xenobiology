(() => {
  function initLab() {
  const root = document.getElementById('cx-locomotion-lab');
  if (!root || root.dataset.initialised) return;
  root.dataset.initialised = 'true';
  const $ = (id) => root.querySelector('#' + id);
  const read = (id) => Number($(id).value);
  const output = (id, value) => { $(id).textContent = value; };
  const canvas = (id) => { const c = $(id); return { c, x: c.getContext('2d') }; };
  const colors = { ink: '#182a35', blue: '#4d829d', copper: '#c28b70', pale: '#dce8ed', muted: '#718087' };
  const line = (ctx, points, color = colors.ink, width = 2) => {
    ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  const clear = (ctx, w = 720, h = 260) => { ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#f8f6ef'; ctx.fillRect(0, 0, w, h); };
  let running = !window.matchMedia('(prefers-reduced-motion: reduce)').matches, phase = 0, last = 0, raf = 0;
  const walk = canvas('cx-lab-walk');
  const squirmer = canvas('cx-lab-squirmer');
  const granular = canvas('cx-lab-granular');

  function drawWalk(t) {
    const ctx = walk.x, f = read('cx-walk-frequency'), offset = read('cx-walk-phase') * Math.PI / 180;
    clear(ctx); line(ctx, [[40,220],[680,220]], '#aeb9b5', 2);
    const cx = 360, hipY = 92;
    ctx.beginPath(); ctx.arc(cx, hipY, 22, 0, Math.PI*2); ctx.fillStyle = colors.blue; ctx.fill();
    line(ctx, [[cx,hipY+20],[cx,hipY+76]], colors.ink, 8);
    for (let i=0;i<2;i++) {
      const a = 2*Math.PI*f*t + i*offset;
      const swing = Math.sin(a), lift = Math.max(0, Math.cos(a))*27;
      const hipX = cx + (i ? 10 : -10), kneeX = hipX + swing*31, kneeY = 158-lift*.25;
      const footX = hipX + swing*54, footY = 218-lift;
      const col = i ? colors.copper : colors.blue;
      line(ctx, [[hipX,hipY+76],[kneeX,kneeY],[footX,footY]], col, 8);
      ctx.beginPath(); ctx.arc(footX,footY,6,0,Math.PI*2); ctx.fillStyle=col; ctx.fill();
    }
    ctx.fillStyle=colors.muted; ctx.font='12px system-ui'; ctx.fillText('schematic · no contact dynamics',22,28);
    output('cx-walk-readout', 'Phase offset ' + read('cx-walk-phase') + '° · ' + f.toFixed(1) + ' cycles/s · kinematic only');
  }
  function drawSquirmer() {
    const ctx=squirmer.x, b1=read('cx-squirmer-b1'), beta=read('cx-squirmer-beta'), b2=b1*beta;
    clear(ctx); const cx=360, cy=132, r=48;
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle='#dce8ed';ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=2;ctx.stroke();
    const speed=2*b1/3, direction=Math.sign(speed)||1;
    line(ctx, [[cx-direction*100,cy-83],[cx+direction*100,cy-83]], colors.muted,1);
    for(let k=0;k<16;k++){
      const th=2*Math.PI*k/16, x=cx+r*Math.cos(th), y=cy+r*Math.sin(th);
      const tangentX=-Math.sin(th), tangentY=Math.cos(th);
      const slip=(b1*Math.sin(th)+b2*Math.sin(th)*Math.cos(th));
      const mag=Math.min(34,Math.abs(slip)*13), sign=Math.sign(slip);
      line(ctx, [[x,y],[x+tangentX*mag*sign,y+tangentY*mag*sign]], colors.copper,2);
    }
    line(ctx, [[cx,cy],[cx+direction*speed*65,cy]], colors.blue,4);
    ctx.fillStyle=colors.ink;ctx.font='13px system-ui';ctx.fillText('prescribed tangential surface slip',22,28);
    ctx.fillStyle=colors.blue;ctx.fillText('swimming direction',520,28);
    const kind=beta<0?'pusher-like':beta>0?'puller-like':'neutral stresslet';
    output('cx-squirmer-readout','U = 2B₁/3 = '+speed.toFixed(3)+' (normalised) · '+kind+' · B₂ = '+b2.toFixed(2));
  }
  function granularVelocity(A, ratio) {
    const n=400, wave=2*Math.PI, dt=1/n, eps=1e-5;
    let fx=0, drag=0;
    for(let i=0;i<n;i++){
      const s=(i+.5)*dt, slope=A*wave*Math.cos(wave*s), vy=-A*wave*Math.cos(wave*s);
      const norm=Math.hypot(1,slope), tx=1/norm, ty=slope/norm, nx=-ty, ny=tx;
      const vx=0, vrelx=vx, vrely=vy;
      const vt=vrelx*tx+vrely*ty, vn=vrelx*nx+vrely*ny;
      fx += (-vt*tx-ratio*vn*nx)*dt;
      drag += (tx*tx+ratio*nx*nx)*dt;
    }
    return -fx/Math.max(drag,eps);
  }
  function drawGranular(t) {
    const ctx=granular.x,A=read('cx-granular-amplitude'),ratio=read('cx-granular-ratio');
    clear(ctx);
    for(let j=0;j<8;j++)for(let i=0;i<22;i++){
      const x=28+i*31+(j%2)*14,y=34+j*27;
      ctx.beginPath();ctx.arc(x,y,2+(i*j%3),0,Math.PI*2);ctx.fillStyle='#b8b4a8';ctx.fill();
    }
    const pts=[];
    for(let i=0;i<=160;i++){const s=i/160;pts.push([90+s*540,130+Math.sin(2*Math.PI*s- t*2)*A*220]);}
    line(ctx,pts,colors.copper,5);
    ctx.fillStyle=colors.ink;ctx.font='13px system-ui';ctx.fillText('travelling body wave · granular bed represented schematically',22,20);
    const v=granularVelocity(A,ratio);
    output('cx-granular-readout','Reduced-order force-balance proxy = '+v.toFixed(3)+' (dimensionless; illustrative only).');
  }
  function updateLabels(){
    output('cx-walk-frequency-value',read('cx-walk-frequency').toFixed(1)+' Hz');
    output('cx-walk-phase-value',read('cx-walk-phase')+'°');
    output('cx-squirmer-b1-value',read('cx-squirmer-b1').toFixed(1));
    output('cx-squirmer-beta-value',read('cx-squirmer-beta').toFixed(1));
    output('cx-granular-amplitude-value',read('cx-granular-amplitude').toFixed(2));
    output('cx-granular-ratio-value',read('cx-granular-ratio').toFixed(1));
    drawWalk(phase);drawSquirmer();drawGranular(phase);
  }
  root.querySelectorAll('input[type=range]').forEach(el=>el.addEventListener('input',updateLabels));
  root.querySelector('[data-cx-action="walk-toggle"]').addEventListener('click',e=>{running=!running;e.currentTarget.textContent=running?'Pause':'Resume';if(running&&!raf)raf=requestAnimationFrame(frame);});
  root.querySelector('[data-cx-action="walk-reset"]').addEventListener('click',()=>{ $('cx-walk-frequency').value=1.5;$('cx-walk-phase').value=180;phase=0;updateLabels();});
  root.querySelector('[data-cx-action="squirmer-reset"]').addEventListener('click',()=>{$('cx-squirmer-b1').value=1;$('cx-squirmer-beta').value=0;updateLabels();});
  root.querySelector('[data-cx-action="granular-reset"]').addEventListener('click',()=>{$('cx-granular-amplitude').value=.2;$('cx-granular-ratio').value=2;updateLabels();});
  function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!running){raf=0;return;}phase+=dt;drawWalk(phase);drawGranular(phase);raf=requestAnimationFrame(frame);}
  updateLabels();
  const toggle=root.querySelector('[data-cx-action="walk-toggle"]');
  if(toggle)toggle.textContent=running?'Pause':'Resume';
  if(running&&!raf)raf=requestAnimationFrame(frame);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initLab,{once:true});else initLab();
  if(typeof document$!=='undefined'&&documentfunction frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(running)phase+=dt;drawWalk(phase);drawGranular(phase);requestAnimationFrame(frame);}
  updateLabels();requestAnimationFrame(frame);
})();&typeof document$.subscribe==='function')document$.subscribe(initLab);
})();