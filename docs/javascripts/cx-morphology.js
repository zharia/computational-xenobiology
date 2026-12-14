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
  window.CXMorphology=Object.freeze({radialBody,membrane,segmentedBody});
})();