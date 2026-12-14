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
      const prev=pts[i-1],p=pts[i],next=pts[Math.min(i+1,pts.length-1)];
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

  // A light Verlet chain for flexible bodies. It is deliberately small and
  // visually oriented: constraints preserve a soft silhouette, not anatomy.
  function createSoftChain(initialPoints, options={}) {
    const damping=options.damping??.92;
    const spring=options.spring??34;
    const iterations=options.iterations??4;
    const particles=initialPoints.map(p=>({x:p[0],y:p[1],px:p[0],py:p[1]}));
    const lengths=particles.slice(1).map((p,i)=>Math.hypot(p.x-particles[i].x,p.y-particles[i].y));
    function step(targets,dt) {
      const h=Math.max(0,Math.min(.04,dt||0));
      if(!h){targets.forEach((t,i)=>{particles[i].x=t[0];particles[i].y=t[1];particles[i].px=t[0];particles[i].py=t[1];});return particles;}
      particles.forEach((p,i)=>{
        const vx=(p.x-p.px)*damping,vy=(p.y-p.py)*damping;
        p.px=p.x;p.py=p.y;
        p.x+=vx+(targets[i][0]-p.x)*spring*h*h;
        p.y+=vy+(targets[i][1]-p.y)*spring*h*h;
      });
      for(let pass=0;pass<iterations;pass++)for(let i=0;i<particles.length-1;i++){
        const a=particles[i],b=particles[i+1],dx=b.x-a.x,dy=b.y-a.y;
        const d=Math.hypot(dx,dy)||1,correction=(d-lengths[i])/d*.5;
        a.x+=dx*correction;a.y+=dy*correction;b.x-=dx*correction;b.y-=dy*correction;
      }
      return particles;
    }
    return Object.freeze({step,particles});
  }
  window.CXMorphology=Object.freeze({radialBody,membrane,segmentedBody,createSoftChain});
})();