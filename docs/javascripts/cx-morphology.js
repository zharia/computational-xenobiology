(() => {
  "use strict";
  // Dependency-free morphology primitives for visitor-facing sketches.
  // These tools create visual forms; they do not claim complete anatomy or physics.
  function radialBody(ctx,x,y,rx,ry,phase,amount,fill,stroke,segments=48){
    const pts=[];for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,w=Math.sin(a*3-phase)*.55+Math.sin(a*5+phase*.7)*.25+Math.cos(a*2+phase)*.2,r=1+amount*w;pts.push([x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r]);}
    const path=new Path2D();path.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];path.quadraticCurveTo(p[0],p[1],(p[0]+q[0])*.5,(p[1]+q[1])*.5);if(i===pts.length-1)path.lineTo(q[0],q[1]);}
    path.closePath();ctx.fillStyle=fill;ctx.fill(path);ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke(path);return pts;
  }
  function membrane(ctx,ax,ay,bx,by,phase,lift,color,alpha=.8){
    const dx=bx-ax,dy=by-ay,steps=18;ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(ax,ay);
    for(let i=1;i<=steps;i++){const t=i/steps,f=Math.sin(t*Math.PI)*Math.sin(phase*1.4+t*5)*lift;ctx.lineTo(ax+dx*t,ay+dy*t-f);}
    ctx.lineTo(bx,by);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.stroke();ctx.restore();
  }
  function segmentedBody(ctx,points,radius,fill,highlight){
    if(points.length<2)return;ctx.lineCap="round";ctx.lineJoin="round";
    for(let i=0;i<points.length-1;i++){const t=i/(points.length-1),r=radius*(.48+.52*Math.sin(Math.PI*t)**.45);ctx.beginPath();ctx.moveTo(points[i][0],points[i][1]);ctx.lineTo(points[i+1][0],points[i+1][1]);ctx.strokeStyle=fill;ctx.lineWidth=r*2;ctx.stroke();ctx.beginPath();ctx.arc(points[i][0],points[i][1],Math.max(1,r*.13),0,Math.PI*2);ctx.fillStyle=highlight;ctx.fill();}
    ctx.beginPath();ctx.arc(points[points.length-1][0],points[points.length-1][1],radius*.13,0,Math.PI*2);ctx.fillStyle=highlight;ctx.fill();
  }
  // Fixed-step XPBD-inspired chain for flexible silhouettes; not a collision engine.
  function createSoftChain(initialPoints,options={}){
    if(!Array.isArray(initialPoints)||initialPoints.length<2)throw new TypeError("A soft chain needs at least two points.");
    const particles=initialPoints.map(p=>{if(!Array.isArray(p)||p.length<2||!Number.isFinite(p[0])||!Number.isFinite(p[1]))throw new TypeError("Soft-chain points must have finite x/y coordinates.");return{x:p[0],y:p[1],px:p[0],py:p[1]};});
    const damping=options.damping??.92,follow=options.follow??34,compliance=options.compliance??.00002,iterations=options.iterations??5,substeps=options.substeps??2;
    const fixedStep=options.fixedStep??(1/60/substeps),maxSubsteps=options.maxSubsteps??12;
    if(!(damping>0&&damping<=1)||!(follow>=0)||!(compliance>=0)||!Number.isInteger(iterations)||iterations<1||!Number.isInteger(substeps)||substeps<1||!(fixedStep>0)||!Number.isInteger(maxSubsteps)||maxSubsteps<1)throw new RangeError("Invalid soft-chain solver options.");
    const fixedEnds=Boolean(options.fixedEnds),restLengths=particles.slice(1).map((p,i)=>Math.hypot(p.x-particles[i].x,p.y-particles[i].y)),lambdas=new Float64Array(restLengths.length);
    let accumulator=0;
    function validateTargets(targets){if(!Array.isArray(targets)||targets.length!==particles.length)throw new TypeError("Targets must match the soft-chain particle count.");targets.forEach(p=>{if(!Array.isArray(p)||p.length<2||!Number.isFinite(p[0])||!Number.isFinite(p[1]))throw new TypeError("Soft-chain targets must have finite x/y coordinates.");});}
    function pinEnds(targets){if(fixedEnds)for(const i of [0,particles.length-1]){const p=particles[i],t=targets[i];p.x=p.px=t[0];p.y=p.py=t[1];}}
    function solve(h,targets){
      const alpha=compliance/(h*h),retention=Math.pow(damping,h*60),blend=1-Math.exp(-follow*h);
      particles.forEach((p,i)=>{if(fixedEnds&&(i===0||i===particles.length-1)){const t=targets[i];p.x=p.px=t[0];p.y=p.py=t[1];return;}const vx=(p.x-p.px)*retention,vy=(p.y-p.py)*retention;p.px=p.x;p.py=p.y;p.x+=vx+(targets[i][0]-p.x)*blend;p.y+=vy+(targets[i][1]-p.y)*blend;});
      lambdas.fill(0);
      for(let pass=0;pass<iterations;pass++){for(let i=0;i<restLengths.length;i++){const a=particles[i],b=particles[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-9,delta=(-(d-restLengths[i])-alpha*lambdas[i])/(2+alpha);lambdas[i]+=delta;const nx=dx/d,ny=dy/d;if(!(fixedEnds&&i===0)){a.x-=nx*delta;a.y-=ny*delta;}if(!(fixedEnds&&i+1===particles.length)){b.x+=nx*delta;b.y+=ny*delta;}}pinEnds(targets);}
    }
    function step(targets,dt){
      validateTargets(targets);if(!Number.isFinite(dt)||dt<0)throw new RangeError("Delta time must be finite and non-negative.");
      if(dt===0){accumulator=0;targets.forEach((t,i)=>{const p=particles[i];p.x=p.px=t[0];p.y=p.py=t[1];});return particles;}
      accumulator=Math.min(accumulator+Math.min(dt,.1),fixedStep*maxSubsteps);
      let count=0;while(accumulator+1e-12>=fixedStep&&count<maxSubsteps){solve(fixedStep,targets);accumulator-=fixedStep;count++;}
      return particles;
    }
    return Object.freeze({step,particles,restLengths:Object.freeze(restLengths.slice())});
  }
  // Analytic incompressible flow field shared by water and air scenes.
  // It is a coherent visual field, not a fluid-dynamics solver.
  function sampleFlowField(x,y,time,options={}){
    const scale=options.scale??240,strength=options.strength??1,speed=options.speed??1,phase=options.phase??0;
    if(![x,y,time,scale,strength,speed,phase].every(Number.isFinite)||scale<=0||strength<0)throw new TypeError("Invalid environmental flow inputs.");
    const k=Math.PI*2/scale,p1=k*x+speed*time+phase,p2=.72*k*y-.65*speed*time;
    const p3=.55*k*x-.48*speed*time+phase*.7,p4=1.25*k*y+.85*speed*time;
    const u=strength*(.72*k*Math.sin(p1)*Math.cos(p2)+.32*1.25*k*Math.sin(p3)*Math.cos(p4));
    const v=-strength*(k*Math.cos(p1)*Math.sin(p2)+.32*.55*k*Math.cos(p3)*Math.sin(p4));
    return Object.freeze({x:u,y:v});
  }
  // Trace a spatial streamline through the instantaneous analytic flow field.
  // Midpoint integration follows local direction rather than independently
  // displacing decorative samples. This is a frozen-time streamline, not a pathline.
  function traceStreamline(seedX,seedY,time,options={},stepLength=7,steps=64,bounds={width:720,height:280}){
    if(![seedX,seedY,time,stepLength,bounds?.width,bounds?.height].every(Number.isFinite)||
      stepLength<=0||!Number.isInteger(steps)||steps<1||bounds.width<=0||bounds.height<=0)
      throw new TypeError("Invalid streamline inputs.");
    function trace(sign){
      const points=[[seedX,seedY]];
      let x=seedX,y=seedY;
      function direction(px,py){
        const v=sampleFlowField(px,py,time,options),speed=Math.hypot(v.x,v.y);
        return speed>1e-9?{x:sign*v.x/speed,y:sign*v.y/speed}:null;
      }
      for(let i=0;i<steps;i++){
        const first=direction(x,y);if(!first)break;
        const midX=x+first.x*stepLength*.5,midY=y+first.y*stepLength*.5;
        const middle=direction(midX,midY);if(!middle)break;
        const nx=x+middle.x*stepLength,ny=y+middle.y*stepLength;
        if(nx<0||ny<0||nx>bounds.width||ny>bounds.height)break;
        x=nx;y=ny;points.push([x,y]);
      }
      return points;
    }
    const backward=trace(-1).reverse(),forward=trace(1);
    return Object.freeze(backward.concat(forward.slice(1)).map(point=>Object.freeze(point)));
  }
  // Advance a suspended tracer through a time-varying flow field (pathline).
  // Midpoint integration samples both space and time along the trajectory.
  function advectFlowPoint(x,y,time,dt,options={}){
    if(![x,y,time,dt].every(Number.isFinite)||dt<0)throw new TypeError("Invalid flow-advection inputs.");
    if(dt===0)return Object.freeze({x,y});
    const first=sampleFlowField(x,y,time,options);
    const middle=sampleFlowField(x+first.x*dt*.5,y+first.y*dt*.5,time+dt*.5,options);
    return Object.freeze({x:x+middle.x*dt,y:y+middle.y*dt});
  }
  // Lightweight two-way wake model: finite-core vortices are deposited by
  // moving organisms, advected by the ambient field, diffused and dissipated.
  // This is a visual interaction model, not a Navier-Stokes solver.
  function createWakeField(options={}){
    const maxVortices=options.maxVortices??96,diffusion=options.diffusion??34,decay=options.decay??.72;
    if(!Number.isInteger(maxVortices)||maxVortices<1||!Number.isFinite(diffusion)||diffusion<0||!Number.isFinite(decay)||decay<0)
      throw new TypeError("Invalid wake-field options.");
    let vortices=[];
    function deposit(x,y,vx,vy,radius=18){
      if(![x,y,vx,vy,radius].every(Number.isFinite)||radius<=0)throw new TypeError("Invalid wake impulse.");
      const circulation=Math.max(-180,Math.min(180,(vx+vy)*.5));
      const shear=Math.max(-180,Math.min(180,(vy-vx)*.5));
      if(Math.abs(circulation)+Math.abs(shear)<1e-5)return;
      vortices.push({x,y,circulation,shear,radius,age:0});
      if(vortices.length>maxVortices)vortices=vortices.slice(-maxVortices);
    }
    function step(dt,time,flow,limit={width:720,height:280}){
      if(!Number.isFinite(dt)||dt<0||!Number.isFinite(time)||!flow||typeof flow!=="object")throw new TypeError("Invalid wake timestep.");
      const h=Math.min(dt,.04),retention=Math.exp(-decay*h);
      vortices=vortices.map(v=>{
        const first=flow(v.x,v.y,time),middle=flow(v.x+first.x*h*.5,v.y+first.y*h*.5,time+h*.5);
        return {...v,x:v.x+middle.x*h,y:v.y+middle.y*h,
          radius:Math.sqrt(v.radius*v.radius+2*diffusion*h),circulation:v.circulation*retention,
          shear:v.shear*retention,age:v.age+h};
      }).filter(v=>v.age<8&&Math.abs(v.circulation)+Math.abs(v.shear)>.08&&v.x>-80&&v.x<limit.width+80&&v.y>-80&&v.y<limit.height+80);
    }
    function sample(x,y){
      if(!Number.isFinite(x)||!Number.isFinite(y))throw new TypeError("Wake sample coordinates must be finite.");
      let u=0,v=0;
      for(const p of vortices){
        const dx=x-p.x,dy=y-p.y,r2=dx*dx+dy*dy+1,core=p.radius*p.radius;
        const weight=(1-Math.exp(-r2/core))/(2*Math.PI*r2)*Math.exp(-r2/(core*7));
        u+=(-dy*p.circulation+dx*p.shear)*weight;
        v+=(dx*p.circulation+dy*p.shear)*weight;
      }
      const speed=Math.hypot(u,v),scale=speed>34?34/speed:1;
      return Object.freeze({x:u*scale,y:v*scale});
    }
    function snapshot(){return Object.freeze(vortices.map(v=>Object.freeze({...v})));}
    function clear(){vortices=[];}
    return Object.freeze({deposit,step,sample,snapshot,clear});
  }
  // Bounded coarse-grid momentum wake for the air and water sketches.
  // This is an interaction field for visual exploration, not a turbulence solver.
  function createWakeField(options={}) {
    const width=options.width??720,height=options.height??280,columns=options.columns??37,rows=options.rows??15;
    const diffusion=options.diffusion??.22,decay=options.decay??.72,maxSpeed=options.maxSpeed??34;
    if(![width,height,diffusion,decay,maxSpeed].every(Number.isFinite)||width<=0||height<=0||
      !Number.isInteger(columns)||columns<2||!Number.isInteger(rows)||rows<2||diffusion<0||decay<0||maxSpeed<=0)
      throw new TypeError("Invalid wake-field configuration.");
    const count=columns*rows,dx=width/(columns-1),dy=height/(rows-1);
    let u=new Float32Array(count),v=new Float32Array(count);
    const index=(x,y)=>y*columns+x;
    function sampleArrays(a,b,x,y){
      const gx=Math.max(0,Math.min(columns-1,x/dx)),gy=Math.max(0,Math.min(rows-1,y/dy));
      const x0=Math.floor(gx),y0=Math.floor(gy),x1=Math.min(columns-1,x0+1),y1=Math.min(rows-1,y0+1);
      const tx=gx-x0,ty=gy-y0;
      const blend=arr=>arr[index(x0,y0)]*(1-tx)*(1-ty)+arr[index(x1,y0)]*tx*(1-ty)+arr[index(x0,y1)]*(1-tx)*ty+arr[index(x1,y1)]*tx*ty;
      return {x:blend(a),y:blend(b)};
    }
    function sample(x,y){
      if(!Number.isFinite(x)||!Number.isFinite(y))throw new TypeError("Wake sample coordinates must be finite.");
      return Object.freeze(sampleArrays(u,v,x,y));
    }
    function deposit(x,y,vx,vy,radius=28){
      if(![x,y,vx,vy,radius].every(Number.isFinite)||radius<=0)throw new TypeError("Invalid wake impulse.");
      const reach=radius*2.5,minX=Math.max(0,Math.floor((x-reach)/dx)),maxX=Math.min(columns-1,Math.ceil((x+reach)/dx));
      const minY=Math.max(0,Math.floor((y-reach)/dy)),maxY=Math.min(rows-1,Math.ceil((y+reach)/dy));
      for(let gy=minY;gy<=maxY;gy++)for(let gx=minX;gx<=maxX;gx++){
        const px=gx*dx-x,py=gy*dy-y,weight=Math.exp(-(px*px+py*py)/(2*radius*radius)),i=index(gx,gy);
        u[i]+=vx*weight;v[i]+=vy*weight;
        const speed=Math.hypot(u[i],v[i]);if(speed>maxSpeed){u[i]*=maxSpeed/speed;v[i]*=maxSpeed/speed;}
      }
    }
    function step(dt,ambientFlow){
      if(!Number.isFinite(dt)||dt<0)throw new TypeError("Wake timestep must be finite and non-negative.");
      if(dt===0)return;
      const h=Math.min(dt,.04),advU=new Float32Array(count),advV=new Float32Array(count);
      for(let gy=0;gy<rows;gy++)for(let gx=0;gx<columns;gx++){
        const x=gx*dx,y=gy*dy,flow=typeof ambientFlow==="function"?ambientFlow(x,y):{x:0,y:0};
        if(!flow||!Number.isFinite(flow.x)||!Number.isFinite(flow.y))throw new TypeError("Ambient wake flow must return finite velocity components.");
        const back=sampleArrays(u,v,x-flow.x*h,y-flow.y*h),i=index(gx,gy);
        advU[i]=back.x;advV[i]=back.y;
      }
      const alpha=Math.min(.22,diffusion*h*3),fade=Math.exp(-decay*h),nextU=new Float32Array(count),nextV=new Float32Array(count);
      for(let gy=0;gy<rows;gy++)for(let gx=0;gx<columns;gx++){
        const i=index(gx,gy),l=index(Math.max(0,gx-1),gy),r=index(Math.min(columns-1,gx+1),gy);
        const up=index(gx,Math.max(0,gy-1)),down=index(gx,Math.min(rows-1,gy+1));
        const lap=arr=>(arr[l]+arr[r]+arr[up]+arr[down])*.25-arr[i];
        nextU[i]=(advU[i]+alpha*lap(advU))*fade;nextV[i]=(advV[i]+alpha*lap(advV))*fade;
      }
      u=nextU;v=nextV;
    }
    function clear(){u.fill(0);v.fill(0);}
    return Object.freeze({deposit,sample,step,clear});
  }
  // Local grain response driven by the burrower's travelling body wave.
  // Returns displacement components in the supplied tangent/normal frame.
  function granularGrainResponse({distance,side,tangentX,tangentY,along,amplitude,time}){
    const values=[distance,side,tangentX,tangentY,along,amplitude,time];
    if(!values.every(Number.isFinite)||distance<0||![-1,1].includes(side)||along<0||along>1||amplitude<0)throw new TypeError("Invalid granular response inputs.");
    const phase=along*Math.PI*2*1.35-time*2.6;
    const envelope=.22+.78*Math.pow(Math.sin(Math.PI*along),.7);
    const pressure=Math.exp(-distance/58)*Math.max(0,25-distance*.22)*(.35+amplitude*1.45);
    const lateralVelocity=-Math.cos(phase)*amplitude*112*2.6*envelope;
    const shear=Math.max(-10,Math.min(10,-lateralVelocity*.025));
    const normalX=-tangentY,normalY=tangentX;
    return Object.freeze({
      x:normalX*side*pressure+tangentX*shear,
      y:normalY*side*pressure+tangentY*shear,
      pressure,shear
    });
  }
  window.CXMorphology=Object.freeze({radialBody,membrane,segmentedBody,createSoftChain,sampleFlowField,traceStreamline,advectFlowPoint,createWakeField,granularGrainResponse});
})();