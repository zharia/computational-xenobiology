(() => {
  "use strict";
  const root = document.getElementById("cx-vocal-lab");
  if (!root || root.dataset.initialised) return;
  root.dataset.initialised = "true";
  const $ = id => root.querySelector("#" + id);
  const sampleRate = 48000;
  const duration = 4.8;
  const count = Math.floor(sampleRate * duration);
  const names = {cavern:"the cavern",forest:"the forest",plain:"the open expanse"};
  const descriptions = {
    cavern:{title:"A chamber that remembers.",copy:"Hard enclosing surfaces return part of the sound to the chamber. Delayed reflections overlap the original call, extending its tail and creating a sense of space.",condition:"REFLECTIVE BOUNDARIES · MULTIPLE ECHOES",interpretation:"The cavern preserves more of the call in delayed reflections. Listen for repeated energy after the direct sound has faded."},
    forest:{title:"A world that softens the call.",copy:"This simplified forest model absorbs high-frequency energy and adds weak, diffuse short delays to represent a cluttered, scattering environment.",condition:"ABSORPTIVE FOLIAGE · HIGH-FREQUENCY LOSS",interpretation:"The forest model removes proportionally more high-frequency energy. The received call sounds darker and less sharply defined."},
    plain:{title:"A call without a chamber.",copy:"The open expanse has no strong nearby reflecting surfaces in this model. The sound loses level with distance, but keeps most of its spectral character.",condition:"OPEN PROPAGATION · LITTLE REVERBERATION",interpretation:"The open environment adds almost no echo. The main change is reduced level with distance, rather than a long reflected tail."}
  };
  let frequency = 420, distance = 35, reflectivity = 100, absorption = 100, source = null, selected = "cavern", audioContext = null, animation = 0, phase = 0, lastFrame = 0, playing = null;
  const scene = $("cx-vocal-scene"), sceneCtx = scene.getContext("2d");
  const sourceSpec = $("cx-vocal-source-spec"), receivedSpec = $("cx-vocal-received-spec");
  const sourceCtx = sourceSpec.getContext("2d"), receivedCtx = receivedSpec.getContext("2d");
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  let callNumber = 0, sourceProfile = null;
  const between = (min,max) => min + Math.random() * (max-min);
  function makeHarmonicSource(f0) {
    // Each regeneration draws a new, audible vocal gesture. The requested
    // fundamental remains the anchor; contour, timbre, modulation and envelope vary.
    const profile = {
      call: ++callNumber,
      sweepSemitones: between(-3.5,3.5),
      vibratoRate: between(3.2,7.8),
      vibratoDepth: between(0.004,0.026),
      harmonics: [0.68,between(0.12,0.34),between(0.045,0.19),between(0.018,0.11)],
      attack: between(0.025,0.12),
      release: between(0.22,0.78),
      air1: Math.round(between(1150,2050)),
      air2: Math.round(between(2250,3900)),
      breath: between(0.008,0.04)
    };
    sourceProfile = profile;
    const data = new Float32Array(count);
    const sweepRatio=Math.pow(2,profile.sweepSemitones/12);
    for (let i=0;i<count;i++) {
      const t=i/sampleRate, progress=t/duration;
      const attack=Math.min(1,t/profile.attack), release=Math.min(1,Math.max(0,(duration-t)/profile.release));
      const envelope=attack*release*(0.78+0.22*Math.sin(Math.PI*Math.min(1,progress)));
      const vibrato=profile.vibratoDepth*Math.sin(2*Math.PI*profile.vibratoRate*t);
      // Integrate a linear frequency glide so the phase remains continuous.
      const glidePhase=2*Math.PI*f0*(t+(sweepRatio-1)*t*progress/2);
      const p=glidePhase+2*Math.PI*f0*vibrato/profile.vibratoRate;
      const pulse=profile.harmonics.reduce((sum,amplitude,index)=>sum+amplitude*Math.sin((index+1)*p+index*0.18),0);
      const breath=profile.breath*(Math.sin(2*Math.PI*profile.air1*t)+0.45*Math.sin(2*Math.PI*profile.air2*t));
      data[i]=0.72*envelope*(pulse+breath);
    }
    return data;
  }
  function makeLeniaSource(f0, options={}) {
    // Lenia-inspired 2-D continuous cellular automaton; a generative analogy,
    // not a validated model of biological vocal tissue.
    const p={
      call:++callNumber,model:"lenia",
      seed:Math.abs(Math.trunc(Number(options.seed)||1))%2147483647,
      kernelProfile:options.kernelProfile||"ring",
      kernelRadius:clamp(Number(options.kernelRadius)||3.2,2,6),
      growthCentre:clamp(Number(options.growthCentre)||0.18,0.05,0.35),
      growthWidth:clamp(Number(options.growthWidth)||0.065,0.02,0.15),
      timeStep:clamp(Number(options.timeStep)||0.12,0.02,0.2),
      pitchRange:5.5,air:0.014,
      tempo:clamp(Number(options.tempo)||100,70,160),
      groove:options.groove||"broken",
      swing:clamp(Number(options.swing)||0,0,0.45),
      rhyme:clamp(Number(options.rhyme)||0.72,0,1),
      beatDensity:clamp(Number(options.beatDensity)||0.72,0.2,1)
    };
    const size=28,cells=size*size,frames=288,radius=Math.ceil(p.kernelRadius);
    let state=new Float32Array(cells),next=new Float32Array(cells),seed=p.seed>>>0;
    const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
    const blobs=Array.from({length:3+Math.floor(random()*3)},()=>({x:random()*size,y:random()*size,r:2.2+random()*3.2,strength:0.48+random()*0.42}));
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      let v=0;
      for(const b of blobs){
        const dx=Math.min(Math.abs(x-b.x),size-Math.abs(x-b.x)),dy=Math.min(Math.abs(y-b.y),size-Math.abs(y-b.y));
        v=Math.max(v,b.strength*Math.exp(-(dx*dx+dy*dy)/(2*b.r*b.r)));
      }
      state[y*size+x]=v;
    }
    const kernel=[];
    for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){
      const r=Math.hypot(dx,dy)/p.kernelRadius;
      if(r>1)continue;
      let weight;
      if(p.kernelProfile==="gaussian")weight=Math.exp(-(r*r)/(2*0.34*0.34));
      else if(p.kernelProfile==="disk")weight=1;
      else weight=Math.exp(-Math.pow((r-0.55)/0.19,2));
      kernel.push({dx,dy,weight});
    }
    const norm=kernel.reduce((a,k)=>a+k.weight,0);
    kernel.forEach(k=>k.weight/=norm);
    const history=new Float32Array(frames*cells),activity=new Float32Array(frames),centroid=new Float32Array(frames),varianceSeries=new Float32Array(frames),harmonics=Array.from({length:4},()=>new Float32Array(frames));
    for(let f=0;f<frames;f++){
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const i=y*size+x;let perception=0;
        for(const k of kernel)perception+=state[((y+k.dy+size)%size)*size+(x+k.dx+size)%size]*k.weight;
        const z=(perception-p.growthCentre)/p.growthWidth;
        next[i]=Math.max(0,Math.min(1,state[i]+p.timeStep*(2*Math.exp(-z*z)-1)));
      }
      const swap=state;state=next;next=swap;history.set(state,f*cells);
      let mean=0,mx=0,energy=0;const sector=[0,0,0,0];
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const v=state[y*size+x];mean+=v;energy+=v*v;mx+=x*v;
        sector[Math.min(3,Math.floor(4*x/size))]+=v;
      }
      mean/=cells;activity[f]=mean;centroid[f]=mean>1e-5?mx/(mean*cells)/size:0.5;
      const variance=Math.sqrt(Math.max(0,energy/cells-mean*mean));varianceSeries[f]=variance;
      for(let h=0;h<4;h++)harmonics[h][f]=0.12+0.88*Math.min(1,sector[h]/(size*size/4)*2.4+variance*1.8);
    }
    // The field supplies melodic material and timbral motion; a compact
    // two-bar sequencer supplies metre, groove, repetition and syncopation.
    const data=new Float32Array(count);
    const scale=[0,2,4,7,9,12,14,16,19,21,24];
    const interp=(series,t)=>{const fi=clamp(t/duration*(frames-1),0,frames-1),lo=Math.floor(fi),hi=Math.min(frames-1,lo+1),q=fi-lo;return series[lo]*(1-q)+series[hi]*q;};
    const smooth=x=>x*x*(3-2*x);
    let previousActivity=activity[0],lowNoise=0,midNoise=0,highNoise=0;
    let rng=p.seed>>>0;const noise=()=>{rng=(1664525*rng+1013904223)>>>0;return rng/2147483648-1;};
    const formants=[Math.max(420,f0*2.1),Math.max(1050,f0*4.7),Math.max(2200,f0*8.2)];
    const formantGain=f=>0.32+0.68*Math.max(0,...formants.map((c,i)=>Math.exp(-Math.pow((f-c)/(c*(i===0?0.42:0.28)),2))));
    const bodyEnv=(t)=>smooth(clamp(t/0.055,0,1))*smooth(clamp((duration-t)/0.28,0,1));
    for(let i=0;i<count;i++){
      const t=i/sampleRate,progress=t/duration;
      const pulse=interp(activity,t),position=interp(centroid,t),rough=interp(varianceSeries,t);
      const change=pulse-previousActivity;previousActivity=pulse;
      const movement=interp(centroid,Math.min(duration,t+0.012))-position;
      const phrase=0.76+0.24*Math.sin(2*Math.PI*(0.42+position*0.18)*t+position*3);
      const degree=scale[Math.min(scale.length-1,Math.floor(clamp(position*0.72+pulse*1.8,0,0.999)*scale.length))];
      const root=f0*Math.pow(2,(degree-12)/12);
      let ensemble=0;
      for(let v=0;v<3;v++){
        const interval=[1,1.5,2][v],hz=root*interval*(1+movement*3.5);
        const ph=2*Math.PI*hz*t+0.012*Math.sin(2*Math.PI*(0.16+v*0.05)*t+v);
        const gate=0.22+0.78*clamp(pulse*3.4+rough*1.7,0,1);
        const partials=Math.sin(ph)+0.34*Math.sin(2*ph+0.12)+(0.16+rough*0.2)*Math.sin(3*ph+0.31)+0.07*Math.sin(4*ph+0.47);
        ensemble+=([0.28,0.16,0.10][v])*bodyEnv(t)*gate*phrase*partials*formantGain(hz);
      }
      const excitation=clamp(Math.abs(change)*26+rough*0.08,0,0.65);
      const bell=Math.sin(2*Math.PI*(f0*2.76)*t)*0.55+Math.sin(2*Math.PI*(f0*4.08)*t+0.4)*0.29+Math.sin(2*Math.PI*(f0*6.31)*t+0.8)*0.16;
      const n=noise();lowNoise+=0.035*(n-lowNoise);midNoise+=0.19*(n-midNoise);highNoise+=0.62*(n-highNoise);
      const breath=(highNoise-midNoise)*0.025*(0.2+rough*2),grain=(midNoise-lowNoise)*0.035*(0.15+excitation);
      data[i]=0.38*(ensemble+excitation*bell*0.12+breath+grain);
    }
    const beatSeconds=60/p.tempo,stepSeconds=beatSeconds/4,barSeconds=beatSeconds*4;
    const patterns={
      pulse:{kick:[0,8],snare:[4,12],hat:[0,4,8,12]},
      broken:{kick:[0,6,8,11],snare:[4,12],hat:[2,6,10,14]},
      shuffle:{kick:[0,7,8,14],snare:[4,12],hat:[0,3,6,8,11,14]},
      glitch:{kick:[0,3,10,13],snare:[5,12,15],hat:[1,3,5,7,9,11,13,15]}
    };
    const pattern=patterns[p.groove]||patterns.broken;
    const addEvent=(at,length,kind,velocity,frequencyHz)=>{
      const first=Math.max(0,Math.floor(at*sampleRate)),last=Math.min(count,first+Math.ceil(length*sampleRate));
      let local=0;
      for(let i=first;i<last;i++){
        const age=(i-first)/sampleRate;
        if(kind==="kick"){
          const env=Math.exp(-age*19),hz=48+72*Math.exp(-age*34);
          data[i]+=velocity*0.72*env*Math.sin(2*Math.PI*hz*age);
        }else if(kind==="snare"){
          const env=Math.exp(-age*25),n=noise();
          data[i]+=velocity*env*(0.22*Math.sin(2*Math.PI*185*age)+0.24*n);
        }else if(kind==="hat"){
          const env=Math.exp(-age*58),n=noise();
          data[i]+=velocity*env*(0.12*n+0.025*Math.sin(2*Math.PI*7900*age));
        }else{
          const env=Math.exp(-age*(7.5+roughnessAt(at)*8));
          const ph=2*Math.PI*frequencyHz*age;
          data[i]+=velocity*env*(Math.sin(ph)+0.28*Math.sin(2*ph)+0.11*Math.sin(3*ph));
        }
      }
    };
    function roughnessAt(t){return interp(varianceSeries,t);}
    const bars=Math.ceil(duration/barSeconds);
    const motif=[];
    for(let step=0;step<8;step++){
      const t=(step/8)*barSeconds;
      const fieldPosition=interp(centroid,t),fieldActivity=interp(activity,t);
      const raw=Math.floor(clamp(fieldPosition*0.72+fieldActivity*1.8,0,0.999)*scale.length);
      motif.push({degree:raw,velocity:0.42+fieldActivity*0.9});
    }
    for(let bar=0;bar<bars;bar++){
      for(const step of pattern.kick){
        if(p.beatDensity>0.36||step===0)addEvent(bar*barSeconds+step*stepSeconds,0.24,"kick",0.72*p.beatDensity);
      }
      for(const step of pattern.snare){
        if(p.beatDensity>0.48)addEvent(bar*barSeconds+step*stepSeconds,0.19,"snare",0.58*p.beatDensity);
      }
      for(const step of pattern.hat){
        if(p.beatDensity>0.28)addEvent(bar*barSeconds+step*stepSeconds*(1+(step%2)*p.swing*0.42),0.075,"hat",0.30*p.beatDensity);
      }
      for(let note=0;note<8;note++){
        const step=note*2,base=motif[note];
        const fieldTime=bar*barSeconds+step*stepSeconds;
        const fresh=Math.floor(clamp(interp(centroid,Math.min(duration,fieldTime))*0.72+interp(activity,Math.min(duration,fieldTime))*1.8,0,0.999)*scale.length);
        const degree=bar===0?base.degree:Math.round(base.degree*p.rhyme+fresh*(1-p.rhyme));
        const velocity=base.velocity*(0.76+0.24*interp(activity,Math.min(duration,fieldTime)));
        if(note%2===0||p.beatDensity>0.42){
          const at=bar*barSeconds+step*stepSeconds+(step%2)*p.swing*stepSeconds*0.42;
          const semitones=scale[degree%scale.length];
          addEvent(at,0.34,"note",0.30*velocity, f0*Math.pow(2,(semitones-12)/12));
        }
      }
    }
    // Keep headroom after adding the percussive layer.
    let peak=0;for(const value of data)peak=Math.max(peak,Math.abs(value));
    if(peak>0.92){const gain=0.92/peak;for(let i=0;i<data.length;i++)data[i]*=gain;}
    p.field={size,frames,history,activity,centroid,variance:varianceSeries,harmonics,kernelCount:kernel.length};
    sourceProfile=p;return data;
  }
  function readLeniaControls(){
    return {seed:Number($("cx-lenia-seed").value),tempo:Number($("cx-groove-tempo").value),groove:$("cx-groove-style").value,swing:Number($("cx-groove-swing").value)/100,rhyme:Number($("cx-groove-rhyme").value)/100,beatDensity:Number($("cx-groove-density").value)/100,kernelProfile:$("cx-lenia-kernel").value,
      kernelRadius:Number($("cx-lenia-radius").value),growthCentre:Number($("cx-lenia-centre").value),
      growthWidth:Number($("cx-lenia-width").value),timeStep:Number($("cx-lenia-step").value)};
  }
  function makeSource(f0){return makeLeniaSource(f0,readLeniaControls());}
  function processEnvironment(input, env, metres, reflectivityPercent, absorptionPercent) {
    // Interactive propagation approximation for air near 20 °C. Distance
    // attenuation uses free-field pressure spreading (1/r, relative to 1 m).
    // Frequency-dependent loss is represented by a distance-dependent one-pole
    // low-pass per propagation path; it is a transparent proxy, not a measured
    // atmospheric absorption coefficient or a full wave-equation solution.
    const worlds = {
      cavern: {
        speed:343, baseCutoff:19000, absorptionPerMetre:0.0012,
        room:{width:120,height:30,source:{x:10,y:15},reflectionCoefficient:0.78}
      },
      forest: {
        speed:343, baseCutoff:7000, absorptionPerMetre:0.018,
        reflections:[[0.027,0.10],[0.061,0.065],[0.104,0.035]]
      },
      plain: {
        speed:343, baseCutoff:20500, absorptionPerMetre:0.00045,
        reflections:[]
      }
    };
    const world=worlds[env]||worlds.plain;
    const directDelay=Math.round((metres/world.speed)*sampleRate);
    const distanceGain=1/Math.max(1,metres);
    let reflectedPaths=[];
    if(env==="cavern"&&world.room){
      // First-order image-source construction in a 2-D rectangular chamber.
      // The receiver moves along the chamber centreline; all four wall images
      // therefore have analytically determined path lengths.
      const room=world.room, sx=room.source.x, sy=room.source.y;
      const rx=sx+metres, ry=sy, W=room.width, H=room.height;
      const images=[
        {label:"West wall",surface:"west",x:-sx,y:sy},
        {label:"East wall",surface:"east",x:2*W-sx,y:sy},
        {label:"South wall",surface:"south",x:sx,y:-sy},
        {label:"North wall",surface:"north",x:sx,y:2*H-sy}
      ];
      reflectedPaths=images.map(image=>{
        const pathLength=Math.hypot(rx-image.x,ry-image.y);
        return {
          label:image.label,surface:image.surface,pathLength,
          extraMetres:pathLength-metres,
          delay:Math.round((pathLength-metres)/world.speed*sampleRate),
          gain:room.reflectionCoefficient
        };
      });
    } else if(reflectivityPercent>0&&world.reflections){
      // Forest delays remain a clearly disclosed scattering approximation.
      reflectedPaths=world.reflections.map(([seconds,gain],index)=>({
        label:"Foliage scatter "+(index+1),delay:Math.floor(seconds*sampleRate),
        gain,extraMetres:seconds*world.speed
      }));
    }
    const paths=[{label:"Direct",delay:0,gain:1,extraMetres:0,pathLength:metres}].concat(
      reflectivityPercent>0?reflectedPaths:[]
    );
    const tail=paths.reduce((maximum,path)=>Math.max(maximum,path.delay),0);
    const out=new Float32Array(input.length+directDelay+tail);
    const highPassAlpha=1-Math.exp(-2*Math.PI*1500/sampleRate);
    let sourceLow=0,inputHighEnergy=0,inputEnergy=0;
    for(let i=0;i<input.length;i++){
      inputEnergy+=input[i]*input[i];
      sourceLow+=highPassAlpha*(input[i]-sourceLow);
      const sourceHigh=input[i]-sourceLow;
      inputHighEnergy+=sourceHigh*sourceHigh;
    }
    const states=paths.map(path=>{
      const pathLength=path.pathLength??(metres+path.extraMetres);
      const cutoff=Math.max(350,Math.min(sampleRate*.45,
        world.baseCutoff*Math.exp(-world.absorptionPerMetre*pathLength*(absorptionPercent/100))));
      return {
        ...path,
        alpha:1-Math.exp(-2*Math.PI*cutoff/sampleRate),
        gain:path.gain*(metres/pathLength)*(path.delay===0?1:reflectivityPercent/100),
        low:0
      };
    });
    // Construct the exact discrete impulse response of the same path/filter
    // network. Each first-order low-pass path contributes an exponential tail.
    // This is a model response, not a measured or geometry-derived room response.
    const impulseLength=Math.min(Math.round(sampleRate*1.5),Math.max(Math.round(sampleRate*.25),tail+Math.round(sampleRate*.65)));
    const impulseResponse=new Float32Array(impulseLength);
    for(const path of states){
      let low=0;
      for(let i=0;i<impulseLength-path.delay;i++){
        low+=path.alpha*((i===0?1:0)-low);
        impulseResponse[path.delay+i]+=path.gain*distanceGain*low;
      }
    }
    let receivedLow=0,outputHighEnergy=0,outputEnergy=0;
    for(let i=0;i<out.length;i++){
      const sourceIndex=i-directDelay;
      let sample=0;
      for(const path of states){
        const index=sourceIndex-path.delay;
        const incoming=index>=0&&index<input.length?input[index]:0;
        path.low+=path.alpha*(incoming-path.low);
        sample+=path.gain*path.low;
      }
      const shaped=sample*distanceGain;
      out[i]=shaped;
      outputEnergy+=shaped*shaped;
      receivedLow+=highPassAlpha*(shaped-receivedLow);
      const receivedHigh=shaped-receivedLow;
      outputHighEnergy+=receivedHigh*receivedHigh;
    }
    // Integrated energy includes the complete reflected tail. The high-frequency
    // figure is a ratio (not a percentage); the UI converts it to percent.
    const level=10*Math.log10(Math.max(1e-12,outputEnergy/inputEnergy));
    const highRatio=outputHighEnergy/Math.max(1e-12,inputHighEnergy);
    return {
      data:out,level,duration:out.length/sampleRate,high:highRatio,
      tail:tail/sampleRate,arrival:directDelay/sampleRate,
      distanceGain,impulseResponse,impulseDuration:impulseLength/sampleRate,
      paths:states.map(path=>({label:path.label,surface:path.surface||null,pathLength:path.pathLength??(metres+path.extraMetres),delay:path.delay,gain:path.gain})),
      geometry:env==="cavern"?{type:"2d-rectangular-image-source",width:world.room.width,height:world.room.height,source:world.room.source,receiver:{x:world.room.source.x+metres,y:world.room.source.y}}:null,
      model:env==="cavern"?"rectangular-image-source-first-order":"air-one-pole-paths"
    };
  }
  function spectrogram(data,ctx,canvas) {
    const w=canvas.width,h=canvas.height;ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);
    const frames=96, bins=64, windowSize=256;
    const palette=(v)=>{const q=clamp(v,0,1);return q<.5?[Math.round(15+q*70),Math.round(35+q*125),Math.round(47+q*145)]:[Math.round(50+(q-.5)*390),Math.round(160-(q-.5)*125),Math.round(192-(q-.5)*280)];};
    for(let x=0;x<frames;x++){
      const centre=Math.floor(x/(frames-1)*(data.length-1));
      for(let y=0;y<bins;y++){
        const f=y/bins, k=Math.max(1,Math.floor(1+f*windowSize/2));
        let re=0,im=0;
        for(let n=0;n<windowSize;n++){
          const index=clamp(centre-windowSize/2+n,0,data.length-1);
          const win=.5-.5*Math.cos(2*Math.PI*n/(windowSize-1));
          const a=2*Math.PI*k*n/windowSize, v=data[index]*win;
          re+=v*Math.cos(a);im-=v*Math.sin(a);
        }
        const mag=Math.sqrt(re*re+im*im)/windowSize;
        const level=clamp((20*Math.log10(mag+1e-6)+78)/58,0,1);
        const [r,g,b]=palette(level);
        ctx.fillStyle="rgb("+r+","+g+","+b+")";
        const px=Math.floor(x*w/frames),py=Math.floor((bins-1-y)*h/bins);
        ctx.fillRect(px,py,Math.ceil(w/frames)+1,Math.ceil(h/bins)+1);
      }
    }
    ctx.strokeStyle="#d4e4dc55";ctx.lineWidth=1;
    for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,h*i/4);ctx.lineTo(w,h*i/4);ctx.stroke();}
  }
  function drawImpulseResponse(data,ctx,canvas) {
    const w=canvas.width,h=canvas.height;
    ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);
    const peak=Math.max(1e-9,...Array.from(data,Math.abs));
    ctx.strokeStyle="#ffffff24";ctx.lineWidth=1;
    for(let db=0;db>=-60;db-=20){
      const y=(Math.abs(db)/60)*(h-30)+8;
      ctx.beginPath();ctx.moveTo(34,y);ctx.lineTo(w-8,y);ctx.stroke();
      ctx.fillStyle="#9bb3ad";ctx.font="10px system-ui";ctx.fillText(db+" dB",5,y+3);
    }
    ctx.strokeStyle="#83c5cc";ctx.lineWidth=1.5;ctx.beginPath();
    for(let x=0;x<w-42;x++){
      const index=Math.min(data.length-1,Math.floor(x/(w-43)*(data.length-1)));
      const db=20*Math.log10(Math.max(1e-6,Math.abs(data[index])/peak));
      const y=8+(Math.min(60,-db)/60)*(h-30);
      x?ctx.lineTo(34+x,y):ctx.moveTo(34+x,y);
    }
    ctx.stroke();
    ctx.fillStyle="#8ea9a3";ctx.font="10px system-ui";
    ctx.fillText("0 s",34,h-5);ctx.fillText((data.length/sampleRate).toFixed(2)+" s",w-48,h-5);
  }
  function drawWave(ctx,data,w,h,color) {
    ctx.clearRect(0,0,w,h);ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#ffffff20";ctx.beginPath();ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();
    ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();
    const step=Math.max(1,Math.floor(data.length/w));
    for(let x=0;x<w;x++){const y=h/2-data[Math.min(data.length-1,x*step)]*h*.42;x?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    ctx.stroke();
  }
  function drawLeniaField(field){
    const canvas=$("cx-vocal-field"),ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,{size,frames,history}=field;
    ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);const image=ctx.createImageData(w,h),pixels=image.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=Math.min(frames-1,Math.floor(x/w*(frames-1))),r=Math.min(size-1,Math.floor(y/h*size)),v=history[f*size*size+r*size+Math.floor(size/2)],q=Math.max(0,Math.min(1,v*1.6)),i=(y*w+x)*4;pixels[i]=18+q*95;pixels[i+1]=42+q*150;pixels[i+2]=54+q*170;pixels[i+3]=255;}
    ctx.putImageData(image,0,0);ctx.fillStyle="#d5e8df";ctx.font="10px system-ui";ctx.fillText("FIELD ACTIVITY →",10,14);
  }
  function drawVocalIdentity(f0) {
    // Transcribe the actual parameter set used to synthesise this call.
    const p=sourceProfile;
    const canvas=$("cx-vocal-identity-canvas"),ctx=canvas.getContext("2d");
    const w=canvas.width,h=canvas.height;
    ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#9bbab5";ctx.font="10px system-ui";
    ctx.fillText("LENIA FIELD HARMONIC PROJECTION · CALL "+p.call,18,19);
    const amplitudes=p.field.harmonics.map(a=>a.reduce((sum,v)=>sum+v,0)/a.length),max=Math.max(...amplitudes);
    const plotTop=42,plotBottom=158,barWidth=68,gap=46,start=56;
    for(let i=0;i<amplitudes.length;i++){
      const x=start+i*(barWidth+gap),barHeight=amplitudes[i]/max*(plotBottom-plotTop);
      ctx.fillStyle=i===0?"#d59b7b":"#83cbd2";
      ctx.fillRect(x,plotBottom-barHeight,barWidth,barHeight);
      ctx.fillStyle="#e2ebe2";ctx.font="12px system-ui";
      ctx.fillText("H"+(i+1),x+barWidth/2-8,plotBottom+18);
      ctx.fillStyle="#9bbab5";ctx.font="10px system-ui";
      ctx.fillText(Math.round(f0*(i+1))+" Hz",x+barWidth/2-22,plotBottom+34);
    }
    ctx.strokeStyle="#ffffff25";ctx.beginPath();ctx.moveTo(30,plotBottom);ctx.lineTo(w-20,plotBottom);ctx.stroke();
    ctx.fillStyle="#9bbab5";ctx.font="10px system-ui";
    ctx.fillText("Harmonics are integer multiples of the nominal fundamental",18,h-8);
    drawLeniaField(p.field);
    const relative=amplitudes.map(value=>(value/max).toFixed(3)).join(", ");
    $("cx-vocal-notation").textContent="CALL#"+p.call+"{MODEL:LENIA-INSPIRED; F0:"+f0+"Hz; FIELD:28×28; KERNEL:"+p.kernelRadius.toFixed(2)+"; GROWTH:"+p.growthCentre.toFixed(3)+"±"+p.growthWidth.toFixed(3)+"; GROOVE:"+p.groove.toUpperCase()+"; BPM:"+p.tempo+"; SWING:"+Math.round(p.swing*100)+"%; RHYME:"+Math.round(p.rhyme*100)+"%; HARM:[1×,2×,3×,4×]; AMP:["+relative+"]}";
    $("cx-vocal-identity-summary").textContent="Call "+p.call+" · seed "+p.seed+". The "+p.kernelProfile+" kernel and growth rule evolve a 28×28 field. Its spatial movement and activity generate the melodic motif and timbral motion; the groove engine adds a "+p.tempo+" BPM "+p.groove+" beat, with "+Math.round(p.swing*100)+"% swing and "+Math.round(p.rhyme*100)+"% motif repetition. This is an exploratory musical sonification, not a validated model of biological vocal tissue or decoded language.";
    $("cx-lenia-seed-value").textContent=String(p.seed);
    $("cx-lenia-kernel-value").textContent=p.kernelProfile;
    $("cx-lenia-radius-value").textContent=p.kernelRadius.toFixed(1);
    $("cx-lenia-centre-value").textContent=p.growthCentre.toFixed(3);
    $("cx-lenia-width-value").textContent=p.growthWidth.toFixed(3);
    $("cx-lenia-step-value").textContent=p.timeStep.toFixed(3);
    $("cx-groove-tempo-value").textContent=p.tempo+" BPM";
    $("cx-groove-swing-value").textContent=Math.round(p.swing*100)+"%";
    $("cx-groove-rhyme-value").textContent=Math.round(p.rhyme*100)+"%";
    $("cx-groove-density-value").textContent=Math.round(p.beatDensity*100)+"%";
  }
  function renderSignals() {
    if(!source)return;
    const result=processEnvironment(source,selected,distance,reflectivity,absorption);
    spectrogram(source,sourceCtx,sourceSpec);
    spectrogram(result.data,receivedCtx,receivedSpec);
    drawImpulseResponse(result.impulseResponse,$("cx-vocal-ir").getContext("2d"),$("cx-vocal-ir"));
    $("cx-vocal-received-label").textContent="After "+names[selected];
    const paths=result.paths.filter(path=>path.surface);
    $("cx-vocal-path-summary").textContent=paths.length
      ?paths.map(path=>path.label+": "+path.pathLength.toFixed(1)+" m · +"+(path.delay/sampleRate*1000).toFixed(1)+" ms").join("  /  ")
      :"No explicit reflecting-surface geometry in this environment model.";
    root._cxAcousticPaths=result.paths;
    root._cxAcousticGeometry=result.geometry;
    $("cx-vocal-level").textContent=(result.level<0?"":"+")+result.level.toFixed(1)+" dB";
    $("cx-vocal-duration").textContent=result.duration.toFixed(2)+" s";
    $("cx-vocal-received-time").textContent="0–"+result.duration.toFixed(2)+" s";
    $("cx-vocal-high").textContent=(result.high*100).toFixed(3)+"%";
    $("cx-vocal-tail").textContent=result.tail?Math.round(result.tail*1000)+" ms":"Minimal";
    $("cx-vocal-arrival").textContent=Math.round(result.arrival*1000)+" ms";
    $("cx-vocal-interpretation").textContent=descriptions[selected].interpretation;
    root._cxReceived=result.data;
    root._cxImpulseResponse=result.impulseResponse;
  }
  function setEnvironment(env) {
    selected=env;
    root.querySelectorAll("[data-cx-world]").forEach(b=>{const active=b.dataset.cxWorld===env;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
    $("cx-vocal-scene-name").textContent=env==="cavern"?"THE RESONANT CAVERN":env==="forest"?"THE LIVING FOREST":"THE OPEN EXPANSE";
    $("cx-vocal-scene-condition").textContent=descriptions[env].condition;
    $("cx-vocal-world-title").textContent=descriptions[env].title;
    $("cx-vocal-world-copy").textContent=descriptions[env].copy;
    renderSignals();
  }
  function drawScene(dt) {
    const c=sceneCtx,w=scene.width,h=scene.height;
    c.clearRect(0,0,w,h);
    const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,selected==="plain"?"#203e4a":selected==="forest"?"#1b3b3a":"#263b49");bg.addColorStop(1,"#0b1b25");c.fillStyle=bg;c.fillRect(0,0,w,h);
    if(selected==="cavern"){
      c.fillStyle="#42535a";c.beginPath();c.moveTo(0,0);c.lineTo(0,92);c.lineTo(130,110);c.lineTo(235,72);c.lineTo(360,108);c.lineTo(510,68);c.lineTo(680,100);c.lineTo(830,65);c.lineTo(1100,92);c.lineTo(1100,0);c.fill();
      c.fillStyle="#334a53";c.beginPath();c.moveTo(0,390);c.lineTo(0,310);c.lineTo(150,290);c.lineTo(330,325);c.lineTo(520,295);c.lineTo(710,326);c.lineTo(920,288);c.lineTo(1100,315);c.lineTo(1100,390);c.fill();
    } else if(selected==="forest"){
      for(let i=0;i<13;i++){const x=70+i*82;const ht=125+(i*37%90);c.fillStyle=i%2?"#284c43":"#315b4b";c.fillRect(x-5,190-ht/2,10,ht+80);c.beginPath();c.arc(x,145-ht/2,42+(i%3)*9,0,Math.PI*2);c.fill();}
      for(let i=0;i<25;i++){const x=(i*137)%1100,y=230+(i*47)%135;c.fillStyle="#9cbf9860";c.beginPath();c.ellipse(x,y,14,4,i*.7,0,Math.PI*2);c.fill();}
    } else {
      c.fillStyle="#3c5b60";c.beginPath();c.moveTo(0,315);c.quadraticCurveTo(240,275,440,310);c.quadraticCurveTo(740,350,1100,292);c.lineTo(1100,390);c.lineTo(0,390);c.fill();
      for(let i=0;i<7;i++){c.fillStyle="#b6c6a022";c.beginPath();c.ellipse(100+i*165,310+(i%2)*13,65,7,0,0,Math.PI*2);c.fill();}
    }
    const sx=155,rx=selected==="cavern"?155+distance*7.5:930-(distance-5)*3.8,sy=220,ry=220;
    c.strokeStyle="#d4e5df30";c.setLineDash([5,9]);c.beginPath();c.moveTo(sx,sy);c.lineTo(rx,ry);c.stroke();c.setLineDash([]);
    for(let i=0;i<5;i++){const rad=((phase*55+i*90)%540);c.beginPath();c.ellipse(sx,sy,rad,rad*.32,0,0,Math.PI*2);c.strokeStyle="rgba(130,207,214,"+(1-rad/560)*.65+")";c.lineWidth=2;c.stroke();}
    if(selected==="cavern"){
      // The schematic now exposes the same rectangular chamber and four
      // first-order reflection routes used by the image-source calculation.
      const left=80,right=980,top=110,bottom=330,scale=7.5;
      const toX=metres=>left+metres*scale,sourceX=toX(10),receiverX=toX(10+distance);
      c.strokeStyle="#d4c3a0aa";c.lineWidth=2;c.setLineDash([]);
      c.strokeRect(left,top,right-left,bottom-top);
      c.fillStyle="#d7c6a6";c.font="10px system-ui";
      c.fillText("RECTANGULAR CHAMBER · 120 × 30 m",left+8,top-9);
      const routes=[
        {label:"W",x:left,y:sy},
        {label:"E",x:right,y:sy},
        {label:"S",x:(sourceX+receiverX)/2,y:bottom},
        {label:"N",x:(sourceX+receiverX)/2,y:top}
      ];
      c.save();c.strokeStyle="#83cbd2bb";c.fillStyle="#9bd6d9";c.lineWidth=1.8;c.setLineDash([7,6]);
      for(const route of routes){
        c.beginPath();c.moveTo(sourceX,sy);c.lineTo(route.x,route.y);c.lineTo(receiverX,ry);c.stroke();
        c.fillText(route.label,route.x+5,route.y+(route.y===top?-5:14));
      }
      c.restore();c.setLineDash([]);
    }
    c.fillStyle="#d89e7d";c.beginPath();c.ellipse(sx,sy-20,18,22,0,0,Math.PI*2);c.fill();c.strokeStyle="#f1d6c2";c.lineWidth=2;c.stroke();
    c.fillStyle="#d4e6dc";c.beginPath();c.arc(rx,ry-20,13,0,Math.PI*2);c.fill();c.strokeStyle="#82c9d1";c.stroke();
    c.fillStyle="#a9c3bd";c.font="700 15px system-ui";c.fillText("SOURCE",sx-31,sy+42);c.fillText("RECEIVER",rx-39,ry+42);
    c.fillStyle="#d59b7b";c.font="12px system-ui";c.fillText("EMITTED",sx-27,35);
    c.fillStyle="#a7cfd1";c.fillText("RECEIVED",rx-35,35);
    if(selected==="forest"){c.strokeStyle="#d7e2bd88";c.lineWidth=3;for(let i=0;i<7;i++){const x=330+i*74;c.beginPath();c.moveTo(x,175);c.lineTo(x+16,270);c.stroke();}}
    if(selected==="cavern"){c.strokeStyle="#d2b99b88";c.lineWidth=2;for(let i=0;i<4;i++){const x=440+i*110;c.beginPath();c.moveTo(x,80);c.lineTo(x-13,120);c.stroke();}}
    phase+=dt;
  }
  function frame(time){if(!root.isConnected)return;const dt=Math.min(.05,(time-lastFrame)/1000||0);lastFrame=time;drawScene(dt);animation=requestAnimationFrame(frame);}
  function stopPlayback(){if(playing){try{playing.stop();}catch(_){}playing=null;}}
  async function play(data,label){
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC){$("cx-vocal-status").textContent="Web Audio is unavailable in this browser.";return;}
      audioContext=audioContext||new AC();await audioContext.resume();stopPlayback();
      const buffer=audioContext.createBuffer(1,data.length,sampleRate);buffer.copyToChannel(data,0);
      const node=audioContext.createBufferSource();node.buffer=buffer;node.connect(audioContext.destination);node.onended=()=>{if(playing===node)playing=null;};playing=node;node.start();
      $("cx-vocal-status").textContent="Playing "+label+". The displayed signal is the same buffer sent to the audio output.";
    }catch(error){$("cx-vocal-status").textContent="Audio could not start: "+error.message;}
  }
  function regenerate(newSeed=false){if(newSeed)$("cx-lenia-seed").value=String(Math.floor(Math.random()*2147483646)+1);frequency=Number($("cx-vocal-frequency").value);source=makeSource(frequency);root._cxSource=source;root._cxSourceProfile=sourceProfile;drawWave(sourceCtx,source,sourceSpec.width,sourceSpec.height,"#8ac5cf");drawVocalIdentity(frequency);renderSignals();$("cx-vocal-status").textContent="Generated call "+sourceProfile.call+". A new Lenia-inspired field has evolved into this source; its activity and spatial distribution shape the audible contour and timbre. This same call is retained while you compare environments.";}
  root.querySelectorAll("[data-cx-world]").forEach(b=>b.addEventListener("click",()=>setEnvironment(b.dataset.cxWorld)));
  $("cx-vocal-frequency").addEventListener("input",e=>{$("cx-vocal-frequency-value").textContent=e.target.value+" Hz";frequency=Number(e.target.value);});
  $("cx-vocal-frequency").addEventListener("change",()=>regenerate());
  $("cx-vocal-distance").addEventListener("input",e=>{$("cx-vocal-distance-value").textContent=e.target.value+" m";distance=Number(e.target.value);renderSignals();});
  $("cx-vocal-reflectivity").addEventListener("input",e=>{
    reflectivity=Number(e.target.value);
    $("cx-vocal-reflectivity-value").textContent=reflectivity+"%";
    renderSignals();
  });
  $("cx-vocal-absorption").addEventListener("input",e=>{
    absorption=Number(e.target.value);
    $("cx-vocal-absorption-value").textContent=absorption+"%";
    renderSignals();
  });
  $("cx-vocal-play-source").addEventListener("click",()=>play(source,"the emitted source call"));
  $("cx-vocal-play-received").addEventListener("click",()=>play(root._cxReceived||source,"the received call in "+names[selected]));
  ["tempo","swing","rhyme","density"].forEach(key=>{
    const control=$("cx-groove-"+key);
    control.addEventListener("input",()=>{
      const value=Number(control.value);
      $("cx-groove-"+key+"-value").textContent=key==="tempo"?value+" BPM":value+"%";
    });
    control.addEventListener("change",()=>regenerate());
  });
  $("cx-groove-style").addEventListener("change",()=>regenerate());
  ["kernel","radius","centre","width","step"].forEach(key=>{
    const control=$("cx-lenia-"+key);
    control.addEventListener("input",()=>{
      const value=control.value;
      $("cx-lenia-"+key+"-value").textContent=key==="kernel"?value:
        key==="radius"?Number(value).toFixed(1):Number(value).toFixed(3);
    });
    control.addEventListener("change",()=>regenerate());
  });
  $("cx-lenia-seed").addEventListener("change",()=>regenerate());
  $("cx-lenia-new-seed").addEventListener("click",()=>{
    $("cx-lenia-seed").value=String(Math.floor(Math.random()*2147483646)+1);
    regenerate();
  });
  $("cx-vocal-regenerate").addEventListener("click",()=>regenerate(true));
  regenerate();setEnvironment("cavern");cancelAnimationFrame(animation);animation=requestAnimationFrame(frame);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(animation);else{lastFrame=0;animation=requestAnimationFrame(frame);}});
})();
