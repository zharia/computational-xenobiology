(() => {
  "use strict";

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initLab() {
    const root = document.getElementById("cx-locomotion-lab");
    if (!root || root.dataset.initialised) return;
    root.dataset.initialised = "true";

    const $ = (id) => root.querySelector("#" + id);
    const read = (id) => Number($(id).value);
    const output = (id, value) => { const node = $(id); if (node) node.textContent = value; };
    const canvas = (id) => {
      const element = $(id);
      return element ? { element, ctx: element.getContext("2d") } : null;
    };
    const colors = {
      ink: "#182a35",
      blue: "#4d829d",
      copper: "#c28b70",
      pale: "#dce8ed",
      muted: "#718087"
    };
    const walk = canvas("cx-lab-walk");
    const squirmer = canvas("cx-lab-squirmer");
    const granular = canvas("cx-lab-granular");
    if (!walk?.ctx || !squirmer?.ctx || !granular?.ctx) return;

    let running = !motionPreference.matches;
    let phase = 0;
    let last = 0;
    let raf = 0;

    function line(ctx, points, color = colors.ink, width = 2) {
      ctx.beginPath();
      points.forEach((point, index) => {
        if (index) ctx.lineTo(point[0], point[1]);
        else ctx.moveTo(point[0], point[1]);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function clear(ctx) {
      ctx.clearRect(0, 0, 720, 260);
      ctx.fillStyle = "#f8f6ef";
      ctx.fillRect(0, 0, 720, 260);
    }

    function makeRunner() {
      return {x:0,y:0.91,vx:read("cx-slip-speed"),vy:0.15,footX:0.2,stance:true,cleared:false,time:0,steps:0,failed:false,trail:[],phase:0,touchdownAngle:read("cx-slip-angle")*Math.PI/180};
    }
    let runners=[makeRunner(),makeRunner()];
    const slipDt=1/600;
    function resetSlip(){runners=[makeRunner(),makeRunner()];}
    function controllerAngle(state,controller){
      const nominal=read("cx-slip-angle")*Math.PI/180, amplitude=read("cx-slip-control-amplitude")*Math.PI/180;
      if(controller==="CPG"){return nominal+amplitude*Math.sin(state.phase);}
      const error=read("cx-slip-target-height")-state.y;
      return Math.max(0.08,Math.min(0.62,nominal+read("cx-slip-feedback-gain")*error-0.035*state.vy));
    }
    function stepSlip(state,dt,controller){
      const g=read("cx-slip-gravity"),k=read("cx-slip-stiffness");
      if(controller==="CPG") state.phase+=dt*read("cx-slip-cpg-frequency")*2*Math.PI;
      if(state.stance){
        const dx=state.x-state.footX,dy=state.y,len=Math.max(1e-6,Math.hypot(dx,dy));
        const vr=(dx*state.vx+dy*state.vy)/len,f=Math.max(0,k*(1-len)-1.4*vr);
        state.vx+=f*dx/len*dt;state.vy+=(f*dy/len-g)*dt;state.x+=state.vx*dt;state.y+=state.vy*dt;
        const nl=Math.hypot(state.x-state.footX,state.y),nvr=((state.x-state.footX)*state.vx+state.y*state.vy)/Math.max(nl,1e-6);
        if(nl>=1&&nvr>0){state.stance=false;state.cleared=false;state.steps++;}
      }else{
        state.vy-=g*dt;state.x+=state.vx*dt;state.y+=state.vy*dt;
        if(state.y>Math.cos(state.touchdownAngle))state.cleared=true;
        if(state.cleared&&state.vy<0&&state.y<=Math.cos(state.touchdownAngle)&&state.x>state.footX+0.2){
          state.y=Math.cos(state.touchdownAngle);state.touchdownAngle=controllerAngle(state,controller);
          state.footX=state.x+Math.sin(state.touchdownAngle);state.stance=true;
        }
      }
      state.time+=dt;
      if(state.y<0.22||!Number.isFinite(state.y)||Math.abs(state.vx)>20)state.failed=true;
      if(!state.trail.length||state.time-state.trail[state.trail.length-1].t>0.025){state.trail.push({x:state.x,y:state.y,t:state.time});if(state.trail.length>90)state.trail.shift();}
    }
    function drawRunner(ctx,state,lane,label,color){
      const ground=lane+70,scale=70,px=x=>360+(x-state.x)*scale,py=y=>ground-y*scale;
      line(ctx,[[18,ground],[702,ground]],"#899a9c",1.5);
      if(state.trail.length>1)line(ctx,state.trail.map(p=>[px(p.x),py(p.y)]),color+"66",2);
      const bx=px(state.x),by=py(state.y),fx=px(state.footX);
      if(state.stance){line(ctx,[[fx,ground],[bx,by]],colors.copper,5);ctx.beginPath();ctx.arc(fx,ground,5,0,Math.PI*2);ctx.fillStyle=colors.copper;ctx.fill();}
      else line(ctx,[[bx-5,by+6],[bx-18,by+20],[bx-7,by+30]],colors.copper,4);
      ctx.beginPath();ctx.ellipse(bx,by,12,16,-0.18,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.arc(bx+3,by-17,7,0,Math.PI*2);ctx.fillStyle="#d8b49b";ctx.fill();
      ctx.fillStyle=colors.ink;ctx.font="bold 11px system-ui";ctx.fillText(label,18,lane+12);
      ctx.font="10px system-ui";ctx.fillText(state.failed?"FALLEN":state.stance?"STANCE":"FLIGHT",620,lane+12);
    }
    function drawWalk(){
      const ctx=walk.ctx;clear(ctx);
      drawRunner(ctx,runners[0],24,"CPG-INSPIRED",colors.blue);
      drawRunner(ctx,runners[1],142,"STATE FEEDBACK",colors.copper);
      ctx.fillStyle=colors.muted;ctx.font="10px system-ui";ctx.fillText("SAME SLIP PLANT · SAME INITIAL STATE · SAME DISTURBANCE",18,254);
      const c=runners[0],f=runners[1];
      output("cx-walk-readout","CPG: "+c.steps+" liftoffs, "+c.x.toFixed(2)+" m* "+(c.failed?"(fallen)":"")+" · Feedback: "+f.steps+" liftoffs, "+f.x.toFixed(2)+" m* "+(f.failed?"(fallen)":""));
    }
    function drawSquirmer(time = 0) {
      const ctx = squirmer.ctx;
      const b1 = read("cx-squirmer-b1");
      const beta = read("cx-squirmer-beta");
      const b2 = b1 * beta;
      clear(ctx);
      const cx = 360, cy = 132, radius = 43;
      const speed = 2 * b1 / 3;
      const direction = Math.sign(speed) || 1;
      // Animated tracer paths are explicitly illustrative: the exact analytical
      // swimming speed is shown, but no Stokes PDE is solved by this panel.
      for (let row = 0; row < 9; row++) {
        const y0 = 48 + row * 21;
        ctx.beginPath();
        for (let j = 0; j <= 90; j++) {
          const x = 18 + j * 7.6;
          const phaseShift = ((x / 105 + time * 0.32) % 1);
          const dx = x - cx;
          const r2 = dx * dx + (y0 - cy) * (y0 - cy) + 850;
          const wake = beta * Math.exp(-Math.abs(dx) / 135) * (y0 - cy) / 110;
          const yy = y0 + direction * 17 * (dx / Math.sqrt(r2)) * Math.sin(phaseShift * Math.PI * 2) + wake * 12;
          if (j === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.strokeStyle = row % 2 ? "rgba(77,130,157,.32)" : "rgba(194,139,112,.34)";
        ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = colors.pale; ctx.fill(); ctx.strokeStyle = colors.ink; ctx.lineWidth = 2; ctx.stroke();
      for (let index = 0; index < 32; index++) {
        const theta = 2 * Math.PI * index / 32;
        const x = cx + radius * Math.cos(theta), y = cy + radius * Math.sin(theta);
        const tx = -Math.sin(theta), ty = Math.cos(theta);
        const slip = b1 * Math.sin(theta) + b2 * Math.sin(theta) * Math.cos(theta);
        const magnitude = Math.min(28, Math.abs(slip) * 10);
        const sign = Math.sign(slip);
        line(ctx, [[x, y], [x + tx * magnitude * sign, y + ty * magnitude * sign]], colors.copper, 2);
      }
      line(ctx, [[cx - direction * 105, 204], [cx + direction * 105, 204]], colors.muted, 1);
      line(ctx, [[cx, cy], [cx + direction * Math.min(80, Math.abs(speed) * 65), cy]], colors.blue, 4);
      ctx.fillStyle = colors.ink; ctx.font = "12px system-ui";
      ctx.fillText("QUALITATIVE TRACERS · NOT A NUMERICAL FLOW SOLUTION", 22, 25);
      ctx.fillText("Swimming axis", 22, 246);
      const kind = Math.abs(beta) < 0.05 ? "neutral stresslet" : beta < 0 ? "pusher-like" : "puller-like";
      output("cx-squirmer-readout", "U = 2B₁/3 = " + speed.toFixed(3) + " (normalised) · " + kind + " · B₂ = " + b2.toFixed(2));
    }

    function granularVelocity(amplitude, ratio) {
      const samples = 400;
      const waveNumber = 2 * Math.PI;
      const ds = 1 / samples;
      let forceAtZero = 0;
      let dragCoefficient = 0;
      for (let index = 0; index < samples; index++) {
        const s = (index + 0.5) * ds;
        const slope = amplitude * waveNumber * Math.cos(waveNumber * s);
        const transverseVelocity = -amplitude * waveNumber * Math.cos(waveNumber * s);
        const norm = Math.hypot(1, slope);
        const tangentX = 1 / norm;
        const tangentY = slope / norm;
        const normalX = -tangentY;
        const normalY = tangentX;
        const tangentVelocity = transverseVelocity * tangentY;
        const normalVelocity = transverseVelocity * normalY;
        const forceX = -tangentVelocity * tangentX - ratio * normalVelocity * normalX;
        forceAtZero += forceX * ds;
        dragCoefficient += (tangentX * tangentX + ratio * normalX * normalX) * ds;
      }
      return -forceAtZero / Math.max(dragCoefficient, 1e-9);
    }

    function drawGranular(time) {
      const ctx = granular.ctx;
      const amplitude = read("cx-granular-amplitude");
      const ratio = read("cx-granular-ratio");
      clear(ctx);
      const bodyY = 130, bodyX = 360;
      // Grain displacement is exaggerated for legibility and is not DEM.
      const wave = (x) => Math.sin((x - bodyX) / 86 - time * 2.2);
      for (let row = 0; row < 9; row++) {
        for (let column = 0; column < 24; column++) {
          const baseX = 14 + column * 30 + (row % 2) * 14;
          const baseY = 25 + row * 27;
          const near = Math.exp(-Math.pow((baseY - bodyY) / 75, 2)) * Math.exp(-Math.pow((baseX - bodyX) / 250, 4));
          const dx = near * wave(baseX) * amplitude * 25;
          const dy = near * Math.cos((baseX - bodyX) / 86 - time * 2.2) * amplitude * 15;
          ctx.beginPath(); ctx.arc(baseX + dx, baseY + dy, 2 + ((column * 3 + row) % 3), 0, Math.PI * 2);
          ctx.fillStyle = near > 0.2 ? "#a88c76" : "#c8c2b5"; ctx.fill();
        }
      }
      const points = [];
      for (let index = 0; index <= 180; index++) {
        const s = index / 180;
        points.push([95 + s * 530, bodyY + Math.sin(2 * Math.PI * s * 1.45 - time * 2.2) * amplitude * 175]);
      }
      line(ctx, points, colors.copper, 10);
      // Directional markers make the travelling wave and medium interaction legible.
      for (let i = 0; i < 8; i++) {
        const x = 120 + i * 68;
        const y = bodyY + Math.sin((x - 95) / 530 * 2 * Math.PI * 1.45 - time * 2.2) * amplitude * 175;
        line(ctx, [[x, y - 18], [x + 13, y - 18]], colors.blue, 2);
        line(ctx, [[x + 13, y - 18], [x + 8, y - 22]], colors.blue, 2);
        line(ctx, [[x + 13, y - 18], [x + 8, y - 14]], colors.blue, 2);
      }
      ctx.fillStyle = colors.ink; ctx.font = "12px system-ui";
      ctx.fillText("TRAVELLING DEFORMATION · EXAGGERATED GRAIN RESPONSE", 22, 20);
      const velocity = granularVelocity(amplitude, ratio);
      output("cx-granular-readout", "Force-balance proxy = " + velocity.toFixed(3) + " · anisotropy " + ratio.toFixed(1) + " · illustrative, not DEM");
    }

    function updateLabels() {
      output("cx-slip-stiffness-value", read("cx-slip-stiffness").toFixed(0));
      output("cx-slip-speed-value", read("cx-slip-speed").toFixed(1));
      output("cx-slip-gravity-value", read("cx-slip-gravity").toFixed(1));
      output("cx-slip-angle-value", read("cx-slip-angle").toFixed(0) + "°");
      output("cx-slip-control-amplitude-value", read("cx-slip-control-amplitude").toFixed(0) + "°");
      output("cx-slip-cpg-frequency-value", read("cx-slip-cpg-frequency").toFixed(1) + " Hz");
      output("cx-slip-target-height-value", read("cx-slip-target-height").toFixed(2));
      output("cx-slip-feedback-gain-value", read("cx-slip-feedback-gain").toFixed(2));
      output("cx-squirmer-b1-value", read("cx-squirmer-b1").toFixed(1));
      output("cx-squirmer-beta-value", read("cx-squirmer-beta").toFixed(1));
      output("cx-granular-amplitude-value", read("cx-granular-amplitude").toFixed(2));
      output("cx-granular-ratio-value", read("cx-granular-ratio").toFixed(1));
      drawWalk();
      drawSquirmer(phase);
      drawGranular(phase);
    }

    function frame(timestamp) {
      if (!running) {
        raf = 0;
        return;
      }
      const delta = Math.min(0.05, (timestamp - last) / 1000 || 0);
      last = timestamp;
      phase += delta;
      let rem=delta; while(rem>1e-9){const h=Math.min(slipDt,rem);if(!runners[0].failed)stepSlip(runners[0],h,"CPG");if(!runners[1].failed)stepSlip(runners[1],h,"FEEDBACK");rem-=h;}
      drawWalk();
      drawSquirmer(phase);
      drawGranular(phase);
      raf = window.requestAnimationFrame(frame);
    }

    function startAnimation() {
      if (running && !raf) raf = window.requestAnimationFrame(frame);
    }

    root.querySelectorAll('input[type="range"]').forEach((element) => {
      element.addEventListener("input", updateLabels);
    });

    const walkToggle = root.querySelector('[data-cx-action="walk-toggle"]');
    if (walkToggle) {
      walkToggle.addEventListener("click", (event) => {
        running = !running;
        event.currentTarget.textContent = running ? "Pause" : "Resume";
        startAnimation();
      });
    }

    root.querySelector('[data-cx-action="walk-reset"]')?.addEventListener("click", () => {
      resetSlip(); phase=0; updateLabels();
    });
    root.querySelector('[data-cx-action="slip-kick"]')?.addEventListener("click", () => { runners.forEach(state=>{state.vy+=1.6;state.vx*=0.88;}); });
    root.querySelector('[data-cx-action="squirmer-reset"]')?.addEventListener("click", () => {
      $("cx-squirmer-b1").value = 1;
      $("cx-squirmer-beta").value = 0;
      updateLabels();
    });
    root.querySelector('[data-cx-action="granular-reset"]')?.addEventListener("click", () => {
      $("cx-granular-amplitude").value = 0.2;
      $("cx-granular-ratio").value = 2;
      updateLabels();
    });

    resetSlip();
    updateLabels();
    if (walkToggle) walkToggle.textContent = running ? "Pause" : "Resume";
    startAnimation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLab, { once: true });
  } else {
    initLab();
  }
  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(initLab);
  }
})();