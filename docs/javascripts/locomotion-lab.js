(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function init() {
    const root = document.getElementById("cx-locomotion-lab");
    if (!root || root.dataset.initialised) return;
    const ids = ["walk","squirmer","granular","glide","jet","swarm"];
    const canvases = Object.fromEntries(ids.map(id => {
      const el = root.querySelector("#cx-lab-" + id);
      return [id, el ? {el,ctx:el.getContext("2d")} : null];
    }));
    if (ids.some(id => !canvases[id]?.ctx)) return;
    root.dataset.initialised = "true";
    const $ = id => root.querySelector("#" + id);
    const val = id => Number($(id).value);
    const out = (id, value) => { const el=$(id); if(el) el.textContent=value; };
    const W=720,H=280;
    const C={ink:"#182a35",blue:"#4d829d",deep:"#173746",sky:"#dcebf0",copper:"#c28b70",sand:"#c9b99e",pale:"#f8f6ef",muted:"#718087",green:"#91a77c"};
    const clocks={walk:0,squirmer:0,granular:0,glide:0,jet:0};
    let raf=0, last=0, running=!reduced.matches, kick=0, swarm=[], granularChain=null, granularParticles=null, swarmAccumulator=0, squirmerWake=window.CXMorphology.createWakeField(), jetWake=window.CXMorphology.createWakeField(), airWake=window.CXMorphology.createWakeField(), wakeEmit={squirmer:0,jet:0,air:0}, waterParticles=[], waterSpawnAccumulator=0, glidePosition={x:355,y:126}, squirmerPosition={x:360,y:137}, jetPosition={x:380,y:137}, jetParticles=[], jetSpawnAccumulator=0, jetSpawnIndex=0, jetPreviousContraction=0;
    function resetSwarm(){swarmAccumulator=0;swarm=Array.from({length:27},(_,i)=>({x:90+(i%9)*65+Math.sin(i*12.9898)*9,y:72+Math.floor(i/9)*62+Math.cos(i*7.233)*10,a:(i%9)*.12+Math.PI/5+Math.sin(i*3.17)*.12,speed:26+(i%5)*2,agility:.78+(i%4)*.14,spacing:29+(i%3)*4,scale:.88+(i%4)*.08}));}
    resetSwarm();
    function ctx(id){return canvases[id].ctx;}
    function base(id, top, bottom, dark=false){
      const c=ctx(id),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bottom);
      c.clearRect(0,0,W,H);c.fillStyle=g;c.fillRect(0,0,W,H);
      c.globalAlpha=.16;c.strokeStyle=dark?"#c9e3e8":"#668b98";c.lineWidth=1;
      for(let x=24;x<W;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      c.globalAlpha=1;
    }
    function path(id,pts,color,width=2){const c=ctx(id);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.stroke();}
    function text(id,s,x=22,y=25,color=C.ink){const c=ctx(id);c.fillStyle=color;c.font="600 11px system-ui";c.fillText(s,x,y);}
    function drawWalk(){
      const c=ctx("walk"),t=clocks.walk,stiffness=val("cx-slip-stiffness"),p=t*2.4+kick;
      base("walk","#e5eff0","#f4eee2");
      c.fillStyle="#d2dfd6";c.beginPath();c.moveTo(0,220);c.quadraticCurveTo(170,190,340,218);c.quadraticCurveTo(520,240,720,205);c.lineTo(720,280);c.lineTo(0,280);c.fill();
      path("walk",[[0,224],[720,224]],"#8b9c91",2);
      const bounce=Math.abs(Math.sin(p))*(.42+stiffness/900),flight=Math.max(0,Math.sin(p)),x=350+Math.sin(t*.45)*100,y=204-bounce*112;
      const compression=1-flight*.22,stretch=1+flight*.18;
      c.fillStyle="rgba(70,90,83,.13)";c.beginPath();c.ellipse(x,224,38-bounce*20,6,0,0,Math.PI*2);c.fill();
      for(let i=0;i<7;i++){c.fillStyle="#b6c7c0";c.beginPath();c.ellipse(80+i*100,218,24,5,0,0,Math.PI*2);c.fill();}
      // Articulated limbs: hip, knee and ankle joints flex through the stride.
      const swing=Math.sin(p)*17, kneeLift=flight*12;
      const limbs=[{hip:[x-12,y+15],knee:[x-24+swing*.4,y+39-kneeLift],foot:[x-30+swing,222]},{hip:[x+12,y+15],knee:[x+25-swing*.4,y+39-kneeLift],foot:[x+30-swing,222]}];
      limbs.forEach((l,i)=>{
        path("walk",[l.hip,l.knee,l.foot],C.copper,7);
        c.beginPath();c.arc(l.knee[0],l.knee[1],5,0,Math.PI*2);c.fillStyle="#e4b89e";c.fill();c.strokeStyle="#8b5f50";c.lineWidth=1;c.stroke();
        path("walk",[[l.foot[0]-3,l.foot[1]],[l.foot[0]+10,l.foot[1]]],C.ink,3);
      });
      c.save();c.translate(x,y);c.scale(1/compression,compression*stretch);
      c.beginPath();c.ellipse(0,0,25,29,Math.sin(p)*.12,0,Math.PI*2);c.fillStyle=C.blue;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
      c.restore();
      c.beginPath();c.arc(x+4,y-34,13,0,Math.PI*2);c.fillStyle="#e1b99f";c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke();
      c.beginPath();c.arc(x+9,y-36,2.3,0,Math.PI*2);c.fillStyle=C.ink;c.fill();
      c.beginPath();c.arc(x,y+32,9,0,Math.PI*2);c.strokeStyle=C.copper;c.lineWidth=2;c.stroke();
      text("walk","BEND · PUSH · SPRING");
      out("cx-walk-readout",bounce>.55?"Look at that leap!":bounce>.25?"Its knees bend and the legs spring back.":"Gathering energy for the next hop.");
    }
        function drawSquirmer(dt=0){
      const c=ctx("squirmer"),t=clocks.squirmer,b=val("cx-squirmer-b1"),waterFlow={scale:250,strength:76,speed:.9,phase:.4},step=Math.min(Math.max(dt,0),.04),phase=t*2.1;
      const ambient=window.CXMorphology.sampleFlowField(squirmerPosition.x,squirmerPosition.y,t,waterFlow),wake=squirmerWake.sample(squirmerPosition.x,squirmerPosition.y),current={x:ambient.x+wake.x,y:ambient.y+wake.y};
      // A travelling body wave supplies a modest forward drive; the current independently carries the swimmer.
      squirmerPosition.x+=(current.x*7+b*3.2)*step;
      squirmerPosition.y+=(current.y*7+Math.sin(phase*.5)*b*.8)*step;
      squirmerPosition.x=Math.max(205,Math.min(515,squirmerPosition.x));
      squirmerPosition.y=Math.max(75,Math.min(205,squirmerPosition.y));
      if(step>0){wakeEmit.squirmer+=step;while(wakeEmit.squirmer>=.11){wakeEmit.squirmer-=.11;squirmerWake.deposit(squirmerPosition.x-38,squirmerPosition.y, b*18,Math.sin(phase)*b*12,15);}}
      const x=squirmerPosition.x,y=squirmerPosition.y;
      base("squirmer","#d8edf1","#a8cbd4");
      // Connected curves follow the local water-flow direction through the field.
      for(let i=0;i<9;i++){
        const pts=window.CXMorphology.traceStreamline(360,24+i*29,t,waterFlow,7,100);
        if(pts.length>2)path("squirmer",pts,i%2?"rgba(255,255,255,.65)":"rgba(77,130,157,.5)",1.5);
      }
      // A tapered, deforming body with paired membranes: an unmistakably different silhouette.
      const flex=Math.sin(phase)*b;
      window.CXMorphology.membrane(c,x-8,y-10,x-61,y-48-flex*8,phase,10*b,"rgba(194,139,112,.72)",.9);
      window.CXMorphology.membrane(c,x-8,y+10,x-61,y+48+flex*8,phase+Math.PI,10*b,"rgba(194,139,112,.72)",.9);
      const g=c.createRadialGradient(x+10,y-10,3,x,y,60);g.addColorStop(0,"#fff");g.addColorStop(1,"#78aabd");
      window.CXMorphology.radialBody(c,x,y,51,29,phase,.12*b,g,"#416c80");
      // Fine cilia ripple along the rear half of the body.
      for(let i=0;i<15;i++){
        const t=i/14,px=x-16-t*37,py=y+Math.sin(t*Math.PI*2-phase)*3*b;
        const flutter=Math.sin(phase*2+t*9)*b*5;
        path("squirmer",[[px,py],[px-5,py+flutter]],"rgba(194,139,112,.85)",1.5);
      }
      // Suspended tracers persist and follow time-dependent water currents.
      waterSpawnAccumulator+=Math.min(Math.max(dt,0),.04);
      while(waterSpawnAccumulator>=.09){
        waterParticles.push({x:x-43,y:y+(Math.sin(clocks.squirmer*2.1+waterParticles.length)*19),age:0,size:1.1+(waterParticles.length%3)*.45});
        waterSpawnAccumulator-=.09;
      }
      waterParticles=waterParticles.map(p=>{
        const next=window.CXMorphology.advectFlowPoint(p.x,p.y,t,Math.min(Math.max(dt,0),.04),waterFlow);
        return{x:next.x,y:next.y,age:p.age+Math.min(Math.max(dt,0),.04),size:p.size};
      }).filter(p=>p.age<2.8&&p.x>-8&&p.x<728&&p.y>-8&&p.y<288);
      waterParticles.forEach(p=>{
        const alpha=Math.max(0,1-p.age/2.8);
        c.beginPath();c.arc(p.x,p.y,p.size*(.8+p.age*.16),0,Math.PI*2);
        c.fillStyle="rgba(255,255,255,"+(alpha*.62)+")";c.fill();
      });

      c.beginPath();c.arc(x+28,y-8,3.6,0,Math.PI*2);c.fillStyle=C.ink;c.fill();
      c.beginPath();c.arc(x+29,y-9,1,0,Math.PI*2);c.fillStyle="#fff";c.fill();
      text("squirmer","A FLEXIBLE BODY SENDS WAVES THROUGH WATER",20,25,"#244c5d");
      out("cx-squirmer-readout",b>1.45?"Its little membranes flutter as waves travel down its body.":b<.55?"A quiet swimmer drifts on a gentle ripple.":"A travelling body wave and flexible fins help it move.");
    }
    function drawGranular(dt=0){
      const c=ctx("granular"),t=clocks.granular,a=val("cx-granular-amplitude");base("granular","#e8dfd0","#c8b89f");
      const targets=[];
      // A travelling wave begins at the head and passes down the body towards the tail.
      // The tapered envelope keeps the leading end readable while the mid-body supplies thrust.
      for(let i=0;i<=48;i++){
        const along=i/48,baseX=75+along*645;
        const phase=along*Math.PI*2*1.35-t*2.6;
        const envelope=.22+.78*Math.pow(Math.sin(Math.PI*along),.7);
        const lateral=Math.sin(phase)*a*112*envelope;
        const longitudinal=Math.cos(phase)*a*5*envelope;
        targets.push([baseX+longitudinal,140+lateral]);
      }
      if(!granularChain)granularChain=window.CXMorphology.createSoftChain(targets,{follow:34,compliance:0.00002,iterations:5,substeps:2});
      const particles=granularChain.step(targets,dt);
      const pts=particles.map(p=>[p.x,p.y]);
      // Grains have persistent positions. Each one is displaced away from the
      // nearest point on the body rather than merely oscillating with the wave.
      if(!granularParticles)granularParticles=Array.from({length:9*25},(_,i)=>{
        const row=Math.floor(i/25),col=i%25,x=12+col*30+(row%2)*14,y=12+row*30;
        return{x,y,baseX:x,baseY:y,radius:2+(col*7+row*3)%4};
      });
      const response=1-Math.exp(-12*Math.min(Math.max(dt,0),.04));
      granularParticles.forEach(grain=>{
        let bestDistance=Infinity,bestX=0,bestY=0,tangentX=1,tangentY=0,bestIndex=0,bestT=0;
        for(let i=0;i<pts.length-1;i++){
          const p=pts[i],q=pts[i+1],dx=q[0]-p[0],dy=q[1]-p[1],length2=dx*dx+dy*dy||1;
          const t=Math.max(0,Math.min(1,((grain.baseX-p[0])*dx+(grain.baseY-p[1])*dy)/length2));
          const nearX=p[0]+dx*t,nearY=p[1]+dy*t,ex=grain.baseX-nearX,ey=grain.baseY-nearY,distance2=ex*ex+ey*ey;
          if(distance2<bestDistance){bestDistance=distance2;bestX=nearX;bestY=nearY;bestIndex=i;bestT=t;const length=Math.sqrt(length2);tangentX=dx/length;tangentY=dy/length;}
        }
        const offsetX=grain.baseX-bestX,offsetY=grain.baseY-bestY;
        const signed= tangentX*offsetY-tangentY*offsetX;
        const side=signed<0?-1:1,distance=Math.sqrt(bestDistance);
        // The shared response model couples normal pressure and tangential
        // grain shear to the local travelling-wave phase.
        const displacement=window.CXMorphology.granularGrainResponse({
          distance,side,tangentX,tangentY,along:(bestIndex+bestT)/48,amplitude:a,time:t
        });
        const targetX=grain.baseX+displacement.x;
        const targetY=grain.baseY+displacement.y;
        grain.x+=(targetX-grain.x)*response;
        grain.y+=(targetY-grain.y)*response;
        c.beginPath();c.arc(grain.x,grain.y,grain.radius,0,Math.PI*2);
        c.fillStyle=distance<48?"#8f765f":"#b9a78d";c.fill();
        c.beginPath();c.arc(grain.x-grain.radius*.28,grain.y-grain.radius*.32,Math.max(.7,grain.radius*.2),0,Math.PI*2);
        c.fillStyle="rgba(255,245,225,.38)";c.fill();
      });
      window.CXMorphology.segmentedBody(c,pts,15,C.copper,"#f0c7a9");
      // Give the leading end a small, unmistakable head so the wave has a direction.
      const head=pts[0],next=pts[2],heading=Math.atan2(next[1]-head[1],next[0]-head[0]);
      c.save();c.translate(head[0],head[1]);c.rotate(heading);
      c.beginPath();c.ellipse(2,0,14,10,0,0,Math.PI*2);c.fillStyle="#dba98c";c.fill();c.strokeStyle="#875f50";c.lineWidth=1.5;c.stroke();
      c.beginPath();c.arc(7,-3,2.1,0,Math.PI*2);c.fillStyle=C.ink;c.fill();
      c.beginPath();c.arc(7.6,-3.6,.7,0,Math.PI*2);c.fillStyle="#fff";c.fill();
      c.restore();
      path("granular",pts.map(([x,y])=>[x,y-2]),"#e6b89d",2);
      text("granular","A HEAD-LED WAVE PARTS AND SHIFTS THE GRAINS");
      out("cx-granular-readout",a>.34?"A stronger travelling wave parts and drags the grains aside.":a<.12?"A gentle ripple makes a smaller passage.":"The grains shift sideways and along the creature as its wave passes.");
    }
        function drawGlide(dt=0){
      const c=ctx("glide"),t=clocks.glide,b=val("cx-glide-breeze");
      const airFlow={scale:310,strength:82,speed:.58,phase:1.1};
      const step=Math.min(Math.max(dt,0),.04),ambient=window.CXMorphology.sampleFlowField(glidePosition.x,glidePosition.y,t,airFlow),wake=airWake.sample(glidePosition.x,glidePosition.y),field={x:ambient.x+wake.x,y:ambient.y+wake.y};
      const wingPhase=t*1.05,leftBeat=Math.sin(wingPhase-.34),rightBeat=Math.sin(wingPhase+.22);
      const lift=(Math.max(0,leftBeat)+Math.max(0,rightBeat))*.5*b;
      glidePosition.x+=field.x*7*step;
      glidePosition.y+=(field.y*7-lift*10)*step;
      glidePosition.x=Math.max(190,Math.min(530,glidePosition.x));
      glidePosition.y=Math.max(68,Math.min(174,glidePosition.y));
      if(step>0){wakeEmit.air+=step;while(wakeEmit.air>=.12){wakeEmit.air-=.12;airWake.deposit(glidePosition.x,glidePosition.y+8,(rightBeat-leftBeat)*b*24,-lift*16,20);}}
      const x=glidePosition.x,y=glidePosition.y;
      base("glide","#dcebf0","#e9e5d6");
      c.fillStyle="#c5d5c8";c.beginPath();c.moveTo(0,235);c.quadraticCurveTo(180,170,360,220);c.quadraticCurveTo(540,255,720,190);c.lineTo(720,280);c.lineTo(0,280);c.fill();
      for(let i=0;i<7;i++){
        const pts=window.CXMorphology.traceStreamline(360,38+i*32,t,airFlow,8,90);
        if(pts.length>2)path("glide",pts,"rgba(77,130,157,.45)",2);
      }
      const phase=wingPhase;
      const leftTipY=y-7*b+leftBeat*12*b,rightTipY=y-7*b+rightBeat*12*b;
      const leftLift=22*b+Math.max(0,leftBeat)*8*b,rightLift=22*b+Math.max(0,rightBeat)*8*b;
      const leftTip=[x-157,leftTipY],rightTip=[x+157,rightTipY];
      // Each wing has its own phase: the two membranes flex independently.
      window.CXMorphology.membrane(c,x-13,y-3,leftTip[0],leftTip[1],phase-.34,leftLift,"#78aabd",.78);
      window.CXMorphology.membrane(c,x+13,y-3,rightTip[0],rightTip[1],phase+.22,rightLift,"#78aabd",.78);
      // Main spars and secondary ribs articulate the membrane instead of leaving it as a flat sheet.
      const wings=[{sign:-1,tip:leftTip,beat:leftBeat},{sign:1,tip:rightTip,beat:rightBeat}];
      wings.forEach(w=>{
        const sx=x+w.sign*13,tx=w.tip[0],ty=w.tip[1],elbowX=x+w.sign*78,elbowY=y-15+w.beat*5*b;
        path("glide",[[sx,y-2],[elbowX,elbowY],[tx,ty]],"#416f83",4);
        c.beginPath();c.arc(elbowX,elbowY,4.5,0,Math.PI*2);c.fillStyle="#d7a58a";c.fill();c.strokeStyle="#416f83";c.lineWidth=1.4;c.stroke();
        for(let i=1;i<=4;i++){
          const t=i/5,rx=sx+(tx-sx)*t,ry=(y-3)+(ty-y+3)*t;
          const bend=Math.sin(phase*1.3+i*.8)*3*b;
          path("glide",[[sx,y-2],[rx,ry+bend]],"rgba(235,248,248,.8)",1.35);
        }
        path("glide",[[sx,y+1],[sx+w.sign*24,y+8+w.beat*3*b]],"#416f83",2);
      });
      // Narrow body, head and a small steering tail remain visually distinct from the wings.
      c.beginPath();c.ellipse(x,y,23,9,-.05,0,Math.PI*2);c.fillStyle=C.copper;c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke();
      c.beginPath();c.arc(x+22,y-4,7,0,Math.PI*2);c.fillStyle="#d9b39b";c.fill();c.strokeStyle=C.ink;c.lineWidth=1;c.stroke();
      path("glide",[[x-20,y+2],[x-43,y+8+Math.sin(phase)*3*b],[x-61,y+5]],C.copper,3);
      c.beginPath();c.arc(x+25,y-5,1.8,0,Math.PI*2);c.fillStyle=C.ink;c.fill();
      text("glide","FLEXIBLE WINGS · MOVING AIR");
      out("cx-glide-readout",b>1.5?"The stronger breeze lifts the broad, flexible wings.":b<.5?"With little air moving, the wings settle into a quiet glide.":"The wing supports hold shape while each membrane flexes with the air.");
    }
    function drawJet(dt=0){
      const c=ctx("jet"),t=clocks.jet,power=val("cx-jet-pulse");
      base("jet","#cfe7eb","#8bb8c5");
      const jetFlow={scale:250,strength:76,speed:.9,phase:.4};
      for(let i=0;i<8;i++){
        const pts=window.CXMorphology.traceStreamline(360,24+i*31,t,jetFlow,7,90);
        if(pts.length>2)path("jet",pts,"rgba(255,255,255,.55)",1.8);
      }
      const phase=t*2.2,pulse=(Math.sin(phase)+1)/2;
      const contraction=Math.pow(pulse,1.7)*power;
      const ambient=window.CXMorphology.sampleFlowField(jetPosition.x,jetPosition.y,t,jetFlow),wake=jetWake.sample(jetPosition.x,jetPosition.y),current={x:ambient.x+wake.x,y:ambient.y+wake.y},step=Math.min(Math.max(dt,0),.04);
      // Downward water expulsion gives the swimmer an opposing upward drive.
      jetPosition.x+=(current.x*7+Math.sin(t*.35)*.7)*step;
      jetPosition.y+=(current.y*7-contraction*7*power)*step;
      jetPosition.x=Math.max(220,Math.min(530,jetPosition.x));
      jetPosition.y=Math.max(78,Math.min(194,jetPosition.y));
      if(step>0){wakeEmit.jet+=step;while(wakeEmit.jet>=.11){wakeEmit.jet-=.11;if(contraction>.12)jetWake.deposit(jetPosition.x,jetPosition.y+42,Math.sin(phase)*contraction*28,contraction*52,12+contraction*12);}}
      const x=jetPosition.x,y=jetPosition.y,ambientCurrent=current;
      const width=1-.2*contraction,height=1-.16*contraction;
      // The bell is drawn as a real contracting silhouette, not merely a pulsing oval.
      c.save();c.translate(x,y);c.scale(width,height);
      c.beginPath();c.moveTo(0,-52);
      c.bezierCurveTo(27,-51,39,-25,36,7);
      c.bezierCurveTo(34,27,20,38,11,42);
      c.quadraticCurveTo(0,34,-11,42);
      c.bezierCurveTo(-20,38,-34,27,-36,7);
      c.bezierCurveTo(-39,-25,-27,-51,0,-52);c.closePath();
      const g=c.createRadialGradient(-12,-24,4,0,0,65);
      g.addColorStop(0,"rgba(255,255,255,.96)");g.addColorStop(.55,"rgba(133,190,201,.92)");g.addColorStop(1,"rgba(66,111,126,.95)");
      c.fillStyle=g;c.fill();c.strokeStyle="#426f7e";c.lineWidth=2.2;c.stroke();
      // Radial muscle bands make the bell's contraction legible.
      for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*7,-39);c.quadraticCurveTo(i*12,0,i*5,35);c.strokeStyle="rgba(255,255,255,.42)";c.lineWidth=1.2;c.stroke();}
      c.restore();
      // Ejected water and refill bubbles persist as particles and are carried by the same water field.
      const plumeLength=24+contraction*100,plumeWidth=5+contraction*18;
      jetPreviousContraction=contraction;
      jetSpawnAccumulator+=step;
      while(jetSpawnAccumulator>=.035){
        jetSpawnAccumulator-=.035;
        if(Math.cos(phase)>0&&contraction>.18){
          const spread=(Math.sin((jetSpawnIndex+1)*12.9898)*.5+.5)*2-1;
          jetParticles.push({kind:"jet",x:x+spread*plumeWidth*.45,y:y+43,vx:spread*18,vy:65+contraction*125,age:0,size:1.1+(jetSpawnIndex%3)*.45});
          jetSpawnIndex++;
        }else if(Math.cos(phase)<0&&contraction<.3){
          const side=(jetSpawnIndex%2?1:-1),offset=((jetSpawnIndex%5)-2)*7;
          jetParticles.push({kind:"bubble",x:x+side*(22+Math.abs(offset)),y:y+48+Math.abs(offset),vx:-side*7,vy:-17,age:0,size:1.7+(jetSpawnIndex%2)*.45});
          jetSpawnIndex++;
        }
      }
      if(jetParticles.length>180)jetParticles=jetParticles.slice(-180);
      jetParticles=jetParticles.map(p=>{
        const moved=window.CXMorphology.advectFlowPoint(p.x,p.y,t,step,jetFlow);
        return {...p,x:moved.x+p.vx*step,y:moved.y+(p.vy+(p.kind==="bubble"?-10:0))*step,age:p.age+step,
          vx:p.vx*Math.exp(-step*1.8),vy:p.vy*Math.exp(-step*1.25)};
      }).filter(p=>p.age<(p.kind==="bubble"?3.2:1.8)&&p.x>-12&&p.x<732&&p.y>-20&&p.y<300);
      jetParticles.forEach(p=>{
        const alpha=Math.max(0,1-p.age/(p.kind==="bubble"?3.2:1.8));
        c.beginPath();c.arc(p.x,p.y,p.size*(.85+p.age*.12),0,Math.PI*2);
        if(p.kind==="bubble"){c.strokeStyle="rgba(255,255,255,"+(alpha*.78)+")";c.lineWidth=1;c.stroke();}
        else{c.fillStyle="rgba(255,255,255,"+(alpha*.68)+")";c.fill();}
      });
      // A tapered water jet exits the bell opening; its length and width follow contraction.
      const plume=c.createLinearGradient(x,y+39,x+ambientCurrent.x*2.5,y+39+plumeLength);
      plume.addColorStop(0,"rgba(255,255,255,.72)");plume.addColorStop(1,"rgba(255,255,255,0)");
      const plumeLeft=[],plumeRight=[];
      for(let i=0;i<=12;i++){
        const fraction=i/12,yy=y+39+fraction*plumeLength;
        const current=window.CXMorphology.sampleFlowField(x,yy,t,{scale:250,strength:76,speed:.9,phase:.4});
        const centreX=x+current.x*3.2*fraction,centreY=yy+current.y*2.2*fraction;
        const halfWidth=plumeWidth*(1-.82*fraction);
        plumeLeft.push([centreX-halfWidth,centreY]);plumeRight.push([centreX+halfWidth,centreY]);
      }
      c.beginPath();plumeLeft.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));
      for(let i=plumeRight.length-1;i>=0;i--)c.lineTo(plumeRight[i][0],plumeRight[i][1]);
      c.closePath();c.fillStyle=plume;c.fill();
      c.beginPath();c.arc(x+13,y-20,4,0,Math.PI*2);c.fillStyle=C.ink;c.fill();
      c.beginPath();c.arc(x+14,y-21,1.2,0,Math.PI*2);c.fillStyle="#fff";c.fill();
      text("jet","CONTRACT · EXPEL · GLIDE",20,25,"#244c5d");
      out("cx-jet-readout",contraction>.72?"The bell contracts and sends a strong jet of water below.":contraction<.16?"The bell relaxes and draws water back in.":"A gentle pulse sends a small stream behind it.");
    }
    function drawSwarm(dt){
      const c=ctx("swarm"),follow=val("cx-swarm-follow");
      base("swarm","#132b39","#244b59",true);
      swarmAccumulator+=Math.min(Math.max(dt,0),.04);
      const fixedStep=1/60;
      while(swarmAccumulator>=fixedStep){
      // Advance the flock at a fixed rate so its behaviour does not depend on display refresh.
      const neighbours=swarm.map(p=>({x:p.x,y:p.y,a:p.a}));
      const viewRadius=118;
      swarm.forEach((p,i)=>{
        const separationRadius=p.spacing,speed=p.speed,turnRate=(.25+follow*1.05)*p.agility;
        let alignX=0,alignY=0,cohereX=0,cohereY=0,sepX=0,sepY=0,count=0,close=0;
        for(let j=0;j<neighbours.length;j++){
          if(i===j)continue;
          const q=neighbours[j],dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;
          if(d2<1||d2>viewRadius*viewRadius)continue;
          const d=Math.sqrt(d2);
          alignX+=Math.cos(q.a);alignY+=Math.sin(q.a);
          cohereX+=q.x;cohereY+=q.y;count++;
          if(d<separationRadius){const weight=(separationRadius-d)/separationRadius;sepX-=(dx/d)*weight;sepY-=(dy/d)*weight;close++;}
        }
        let steerX=0,steerY=0;
        if(count){
          const alignLength=Math.hypot(alignX,alignY)||1;
          alignX/=alignLength;alignY/=alignLength;
          const cx=cohereX/count-p.x,cy=cohereY/count-p.y,cohereLength=Math.hypot(cx,cy)||1;
          const sepLength=Math.hypot(sepX,sepY)||1;
          // Separation prevents crowding; alignment shares heading; cohesion keeps the group connected.
          steerX=alignX*.9+(close?sepX/sepLength*1.9:0)+(cohereLength>1?cx/cohereLength*.32:0);
          steerY=alignY*.9+(close?sepY/sepLength*1.9:0)+(cohereLength>1?cy/cohereLength*.32:0);
        }else{steerX=Math.cos(p.a);steerY=Math.sin(p.a);}
        // A soft inward pressure avoids hard wall reflections and edge-hugging.
        const margin=58;
        if(p.x<margin)steerX+=(margin-p.x)/margin*1.8;
        if(p.x>W-margin)steerX-=(p.x-(W-margin))/margin*1.8;
        if(p.y<margin)steerY+=(margin-p.y)/margin*1.8;
        if(p.y>H-margin)steerY-=(p.y-(H-margin))/margin*1.8;
        if(Math.hypot(steerX,steerY)>.001&&follow>.001){
          const target=Math.atan2(steerY,steerX);
          const delta=Math.atan2(Math.sin(target-p.a),Math.cos(target-p.a));
          const maxTurn=turnRate*fixedStep;
          p.a+=Math.max(-maxTurn,Math.min(maxTurn,delta));
        }
        p.x+=Math.cos(p.a)*speed*fixedStep;
        p.y+=Math.sin(p.a)*speed*fixedStep;
        p.x=Math.max(14,Math.min(W-14,p.x));
        p.y=Math.max(14,Math.min(H-14,p.y));
      });
        swarmAccumulator-=fixedStep;
      }
      swarm.forEach((p,i)=>{c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(p.scale,p.scale);c.shadowColor="#77b7d2";c.shadowBlur=9;c.fillStyle=i%4===0?"#e0c09e":i%4===1?"#9bcbd3":i%4===2?"#a8c99d":"#c0b4df";c.strokeStyle="rgba(225,245,245,.65)";c.lineWidth=1;c.beginPath();if(i%4===0){c.ellipse(0,0,8,4,0,0,Math.PI*2);c.moveTo(-7,0);c.lineTo(-14,-5);c.lineTo(-12,0);c.lineTo(-14,5);c.closePath();}else if(i%4===1){c.moveTo(11,0);c.lineTo(-7,-5);c.lineTo(-4,0);c.lineTo(-7,5);c.closePath();}else if(i%4===2){c.ellipse(0,0,7,5,0,0,Math.PI*2);c.moveTo(-5,0);c.lineTo(-12,-4);c.lineTo(-10,0);c.lineTo(-12,4);c.closePath();}else{c.moveTo(9,0);c.quadraticCurveTo(1,-8,-8,-4);c.quadraticCurveTo(-5,0,-8,4);c.quadraticCurveTo(2,8,9,0);c.closePath();}c.fill();c.stroke();c.restore();});
      text("swarm","DIFFERENT CREATURES · SHARED MOTION",20,25,"#dcebf0");
      out("cx-swarm-readout",follow>1.5?"The group turns as one flowing shape.":follow<.5?"The companions wander more independently.":"Nearby companions keep together while giving one another room.");
    }
    function drawWake(ctx,field,colour){
      field.snapshot().forEach(v=>{
        const alpha=Math.max(0,Math.min(.18,(Math.abs(v.circulation)+Math.abs(v.shear))*.00055))*(1-v.age/8);
        ctx.beginPath();ctx.ellipse(v.x,v.y,v.radius*1.5,v.radius*.72,Math.atan2(v.shear,v.circulation),0,Math.PI*2);
        ctx.strokeStyle=colour.replace("ALPHA",String(alpha));ctx.lineWidth=1.2;ctx.stroke();
      });
    }
    function render(dt=0){
      const step=Math.min(Math.max(dt,0),.04);
      squirmerWake.step(step,clocks.squirmer,(x,y,time)=>window.CXMorphology.sampleFlowField(x,y,time,{scale:250,strength:76,speed:.9,phase:.4}));
      jetWake.step(step,clocks.jet,(x,y,time)=>window.CXMorphology.sampleFlowField(x,y,time,{scale:250,strength:76,speed:.9,phase:.4}));
      airWake.step(step,clocks.glide,(x,y,time)=>window.CXMorphology.sampleFlowField(x,y,time,{scale:310,strength:82,speed:.58,phase:1.1}));
      drawWalk();drawSquirmer(dt);drawGranular(dt);drawGlide(dt);drawJet(dt);drawSwarm(dt);
      drawWake(ctx("squirmer"),squirmerWake,"rgba(255,255,255,ALPHA)");
      drawWake(ctx("jet"),jetWake,"rgba(255,255,255,ALPHA)");
      drawWake(ctx("glide"),airWake,"rgba(77,130,157,ALPHA)");
    }
    function labels(){out("cx-slip-stiffness-value",val("cx-slip-stiffness").toFixed(0));out("cx-squirmer-b1-value",val("cx-squirmer-b1").toFixed(1));out("cx-granular-amplitude-value",val("cx-granular-amplitude").toFixed(2));out("cx-glide-breeze-value",val("cx-glide-breeze").toFixed(1));out("cx-jet-pulse-value",val("cx-jet-pulse").toFixed(1));out("cx-swarm-follow-value",val("cx-swarm-follow").toFixed(1));render();}
    function frame(ts){if(!running){raf=0;return;}const dt=Math.min(.04,(ts-last)/1000||0);last=ts;Object.keys(clocks).forEach(key=>{clocks[key]+=dt;});render(dt);raf=requestAnimationFrame(frame);}
    function start(){if(running&&!raf){last=0;raf=requestAnimationFrame(frame);}}
    root.querySelectorAll('input[type="range"]').forEach(el=>el.addEventListener("input",labels));
    const investigationClues={
      walk:"Try increasing the leg springiness. Watch the height and rhythm of the hops. In this sketch, a springier leg changes the bounce; a real runner also depends on muscle control, timing and contact with the ground.",
      squirmer:"Turn up the ripples. Look for the body wave and the water tracers together. This is a simplified swimmer in a prescribed flow, not a microscopic fluid simulation.",
      granular:"Increase the body wave gently. Watch grains nearest the body move aside and slide along it. The grains respond to the burrower's shape and wave, but they do not yet collide or form a fully simulated granular material.",
      glide:"Strengthen the breeze. Follow the air streamlines and the glider's changing path. This sketch illustrates the influence of moving air; it does not calculate aerodynamic lift from first principles.",
      jet:"Increase the pulse. Watch the bell contract and the plume stream away as the swimmer moves in the opposite direction. The reaction is illustrative rather than a resolved fluid-structure simulation.",
      swarm:"Increase how closely neighbours follow. Look for changes in group coherence and turning. No creature receives instructions from a leader; the pattern comes from local rules in this simplified flock."
    };
    root.querySelector('[data-cx-action="investigation-clue"]')?.addEventListener("click",()=>{
      const subject=$("cx-investigation-subject")?.value;
      const clue=$("cx-investigation-clue");
      if(clue&&investigationClues[subject])clue.textContent=investigationClues[subject];
    });
    root.querySelector('[data-cx-action="walk-toggle"]').addEventListener("click",e=>{running=!running;e.currentTarget.textContent=running?"Pause all":"Resume all";start();});
    const resets={"walk-reset":()=>{clocks.walk=0;kick=0;},"squirmer-reset":()=>{clocks.squirmer=0;squirmerPosition={x:360,y:137};squirmerWake.clear();wakeEmit.squirmer=0;waterParticles=[];waterSpawnAccumulator=0;$("cx-squirmer-b1").value=1;},"granular-reset":()=>{clocks.granular=0;$("cx-granular-amplitude").value=.2;granularChain=null;granularParticles=null;},"glide-reset":()=>{clocks.glide=0;glidePosition={x:355,y:126};airWake.clear();wakeEmit.air=0;$("cx-glide-breeze").value=1;},"jet-reset":()=>{clocks.jet=0;jetPosition={x:380,y:137};jetWake.clear();wakeEmit.jet=0;jetParticles=[];jetSpawnAccumulator=0;jetSpawnIndex=0;jetPreviousContraction=0;$("cx-jet-pulse").value=1;},"swarm-reset":()=>resetSwarm()};
    Object.entries(resets).forEach(([action,fn])=>root.querySelector('[data-cx-action="'+action+'"]')?.addEventListener("click",()=>{fn();labels();}));
    root.querySelector('[data-cx-action="slip-kick"]').addEventListener("click",()=>{kick+=Math.PI*.65;clocks.walk+=.12;render();});
    labels();root.querySelector('[data-cx-action="walk-toggle"]').textContent=running?"Pause all":"Resume all";start();
    if(reduced.addEventListener)reduced.addEventListener("change",e=>{running=!e.matches;const button=root.querySelector('[data-cx-action="walk-toggle"]');button.textContent=running?"Pause all":"Resume all";start();});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
  if(typeof document$!=="undefined"&&document$&&typeof document$.subscribe==="function")document$.subscribe(init);
})();