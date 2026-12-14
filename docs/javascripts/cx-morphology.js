(() => {
  "use strict";
  // Small, dependency-free morphology primitives for the visitor-facing sketches.
  // These are drawing tools, not claims of anatomically or physically complete organisms.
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

  // XPBD distance-constrained chain. Target points describe the creature's desired
  // travelling wave; compliance controls stretch, while fixedEnds can pin its tips.
  // This remains a deliberately small visual solver, not a general soft-body engine.
  function createSoftChain(initialPoints, options={}) {
    const damping=options.damping??.92;
    const iterations=Math.max(1,Math.floor(options.iterations??6));
    const substeps=Math.max(1,Math.floor(options.substeps??2));
    const compliance=Math.max(0,options.compliance??0.00002);
    const follow=Math.max(0,options.follow??28);
    const fixedEnds=Boolean(options.fixedEnds);
    const particles=initialPoints.map(p=>({x:p[0],y:p[1],px:p[0],py:p[1]}));
    const lengths=particles.slice(1).map((p,i)=>Math.hypot(p.x-particles[i].x,p.y-particles[i].y));
    const lambdas=new Float64Array(lengths.length);

    function step(targets,dt) {
      if(!Array.isArray(targets)||targets.length!==particles.length) return particles;
      const frame=Math.max(0,Math.min(.04,Number(dt)||0));
      if(frame===0){
        targets.forEach((t,i)=>{const p=particles[i];p.x=p.px=t[0];p.y=p.py=t[1];});
        return particles;
      }
      const h=frame/substeps,alpha=compliance/(h*h);
      for(let sub=0;sub<substeps;sub++){
        lambdas.fill(0);
        particles.forEach((p,i)=>{
          const tx=targets[i][0],ty=targets[i][1];
          if(fixedEnds&&(i===0||i===particles.length-1)){
            p.x=p.px=tx;p.y=p.py=ty;return;
          }
          const vx=(p.x-p.px)*Math.pow(damping,h*60);
          const vy=(p.y-p.py)*Math.pow(damping,h*60);
          p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy;
          const blend=1-Math.exp(-follow*h);
          p.x+=(tx-p.x)*blend;p.y+=(ty-p.y)*blend;
        });
        for(let pass=0;pass<iterations;pass++){
          for(let i=0;i<lengths.length;i++){
            const a=particles[i],b=particles[i+1];
            const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
            const constraint=d-lengths[i],denominator=2+alpha;
            const delta=(-constraint-alpha*lambdas[i])/denominator;
            lambdas[i]+=delta;
            const nx=dx/d,ny=dy/d;
            if(!(fixedEnds&&i===0)){a.x-=nx*delta;a.y-=ny*delta;}
            if(!(fixedEnds&&i+1===particles.length)){b.x+=nx*delta;b.y+=ny*delta;}
          }
          if(fixedEnds){
            const first=targets[0],last=targets[targets.length-1];
            particles[0].x=particles[0].px=first[0];particles[0].y=particles[0].py=first[1];
            const end=particles[particles.length-1];
            end.x=end.px=last[0];end.y=end.py=last[1];
          }
        }
      }
      return particles;
    }
    return Object.freeze({step,particles,restLengths:Object.freeze(lengths.slice())});
  }

  window.CXMorphology=Object.freeze({radialBody,membrane,segmentedBody,createSoftChain});
})();
