(() => {
  "use strict";
  // Dependency-free morphology primitives for the visitor-facing sketches.
  // These are drawing tools, not claims of anatomically complete organisms.
  function radialBody(ctx, x, y, rx, ry, phase, amount, fill, stroke, segments=48) {
    const pts=[];
    for(let i=0;i<=segments;i++){
      const a=i/segments*Math.PI*2;
      const wave=Math.sin(a*3-phase)*.55+Math.sin(a*5+phase*.7)*.25+Math.cos(a*2+phase)*.2;
      const r=1+amount*wave;
      pts.push([x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r]);
    }
    const path=new Path2D();
    path.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++){
      const prev=pts[i-1],p=pts[i];
      path.quadraticCurveTo(prev[0],prev[1],(prev[0]+p[0])*.5,(prev[1]+p[1])*.5);
      if(i===pts.length-1)path.lineTo(p[0],p[1]);
    }
    path.closePath();ctx.fillStyle=fill;ctx.fill(path);ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke(path);
    return pts;
  }

  function membrane(ctx, ax, ay, bx, by, phase, lift, color, alpha=.8) {
    const dx=bx-ax,dy=by-ay,steps=18;
    ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(ax,ay);
    for(let i=1;i<=steps;i++){const t=i/steps;const flutter=Math.sin(t*Math.PI)*Math.sin(phase*1.4+t*5)*lift;ctx.lineTo(ax+dx*t,ay+dy*t-flutter);}
    ctx.lineTo(bx,by);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.stroke();ctx.restore();
  }

  function segmentedBody(ctx, points, radius, fill, highlight) {
    if(points.length<2)return;
    ctx.lineCap="round";ctx.lineJoin="round";
    for(let i=0;i<points.length-1;i++){
      const t=i/(points.length-1),r=radius*(.48+.52*Math.sin(Math.PI*t)**.45);
      ctx.beginPath();ctx.moveTo(points[i][0],points[i][1]);ctx.lineTo(points[i+1][0],points[i+1][1]);
      ctx.strokeStyle=fill;ctx.lineWidth=r*2;ctx.stroke();
      ctx.beginPath();ctx.arc(points[i][0],points[i][1],Math.max(1,r*.13),0,Math.PI*2);ctx.fillStyle=highlight;ctx.fill();
    }
    ctx.beginPath();ctx.arc(points[points.length-1][0],points[points.length-1][1],radius*.13,0,Math.PI*2);ctx.fillStyle=highlight;ctx.fill();
  }

  // Fixed-step XPBD chain for soft silhouettes and flexible appendages.
  // Compliance permits controlled stretch; this is not a general collision solver.
  function createSoftChain(initialPoints, options={}) {
    if(!Array.isArray(initialPoints)||initialPoints.length<2)throw new TypeError("A soft chain needs at least two points.");
    const particles=initialPoints.map(point=>{
      if(!Array.isArray(point)||point.length<2||!Number.isFinite(point[0])||!Number.isFinite(point[1]))throw new TypeError("Soft-chain points must contain finite x/y coordinates.");
      return {x:point[0],y:point[1],px:point[0],py:point[1]};
    });
    const damping=options.damping??.92;
    const spring=options.spring??34;
    const iterations=options.iterations??6;
    const compliance=options.compliance??.00002;
    const fixedStep=options.fixedStep??1/120;
    const maxSubsteps=options.maxSubsteps??12;
    if(!(damping>0&&damping<=1)||!(spring>=0)||!Number.isInteger(iterations)||iterations<1||!(compliance>=0)||!(fixedStep>0)||!Number.isInteger(maxSubsteps)||maxSubsteps<1)throw new RangeError("Invalid soft-chain solver options.");
    const restLengths=particles.slice(1).map((p,i)=>Math.hypot(p.x-particles[i].x,p.y-particles[i].y));
    const lambdas=new Float64Array(restLengths.length);
    let accumulator=0;

    function validateTargets(targets) {
      if(!Array.isArray(targets)||targets.length!==particles.length)throw new TypeError("Soft-chain targets must match the particle count.");
      targets.forEach(target=>{
        if(!Array.isArray(target)||target.length<2||!Number.isFinite(target[0])||!Number.isFinite(target[1]))throw new TypeError("Soft-chain targets must contain finite x/y coordinates.");
      });
    }

    function solveConstraints(h) {
      const alpha=compliance/(h*h);
      lambdas.fill(0);
      for(let pass=0;pass<iterations;pass++)for(let i=0;i<restLengths.length;i++){
        const a=particles[i],b=particles[i+1],dx=b.x-a.x,dy=b.y-a.y;
        const distance=Math.hypot(dx,dy)||1e-9;
        const constraint=distance-restLengths[i];
        const deltaLambda=(-constraint-alpha*lambdas[i])/(2+alpha);
        lambdas[i]+=deltaLambda;
        const nx=dx/distance,ny=dy/distance;
        a.x-=nx*deltaLambda;a.y-=ny*deltaLambda;
        b.x+=nx*deltaLambda;b.y+=ny*deltaLambda;
      }
    }

    function step(targets,dt) {
      validateTargets(targets);
      if(!Number.isFinite(dt)||dt<0)throw new RangeError("Soft-chain delta time must be finite and non-negative.");
      if(dt===0){
        accumulator=0;
        targets.forEach((target,i)=>{const p=particles[i];p.x=p.px=target[0];p.y=p.py=target[1];});
        return particles;
      }
      accumulator=Math.min(accumulator+Math.min(dt,.1),fixedStep*maxSubsteps);
      let count=0;
      while(accumulator+1e-12>=fixedStep&&count<maxSubsteps){
        const h=fixedStep,retention=Math.pow(damping,h*60);
        particles.forEach((p,i)=>{
          const vx=(p.x-p.px)*retention,vy=(p.y-p.py)*retention;
          p.px=p.x;p.py=p.y;
          p.x+=vx+(targets[i][0]-p.x)*spring*h*h;
          p.y+=vy+(targets[i][1]-p.y)*spring*h*h;
        });
        solveConstraints(h);
        accumulator-=h;count++;
      }
      return particles;
    }
    return Object.freeze({step,particles,restLengths:Object.freeze(restLengths.slice())});
  }

  window.CXMorphology=Object.freeze({radialBody,membrane,segmentedBody,createSoftChain});
})();
