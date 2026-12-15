(() => {
  "use strict";
  const root = document.getElementById("cx-vocal-lab");
  if (!root || root.dataset.initialised) return;
  root.dataset.initialised = "true";
  const $ = id => root.querySelector("#" + id);
  const sampleRate = 48000;
  const duration = 2.4;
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
  function makeSource(f0) {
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
  function drawVocalIdentity(f0) {
    // Transcribe the actual parameter set used to synthesise this call.
    const p=sourceProfile;
    const canvas=$("cx-vocal-identity-canvas"),ctx=canvas.getContext("2d");
    const w=canvas.width,h=canvas.height;
    ctx.fillStyle="#10232d";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#9bbab5";ctx.font="10px system-ui";
    ctx.fillText("RELATIVE HARMONIC AMPLITUDE · CALL "+p.call,18,19);
    const amplitudes=p.harmonics,max=amplitudes[0];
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
    const relative=amplitudes.map(value=>(value/max).toFixed(3)).join(", ");
    const sweep=(p.sweepSemitones>=0?"+":"")+p.sweepSemitones.toFixed(1);
    $("cx-vocal-notation").textContent="CALL#"+p.call+"{F0:"+f0+"Hz; GLIDE:"+sweep+"st; HARM:[1×, 2×, 3×, 4×]; AMP:["+relative+"]; VIB:"+p.vibratoRate.toFixed(1)+"Hz ±"+(p.vibratoDepth*100).toFixed(2)+"%; ENV:"+(p.attack*1000).toFixed(0)+"ms attack / "+(p.release*1000).toFixed(0)+"ms release; AIR:"+p.air1+"Hz + "+p.air2+"Hz}";
    $("cx-vocal-identity-summary").textContent="Call "+p.call+" is a newly generated voiced-like synthetic gesture: nominal fundamental "+f0+" Hz, pitch glide "+sweep+" semitones, "+p.vibratoRate.toFixed(1)+" Hz vibrato, a newly drawn harmonic balance, "+(p.attack*1000).toFixed(0)+" ms onset and "+(p.release*1000).toFixed(0)+" ms release. Its two breath-like components are centred at "+p.air1+" Hz and "+p.air2+" Hz. Regenerate to hear a different call; this is not decoded language or a biological species model.";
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
  function regenerate(){frequency=Number($("cx-vocal-frequency").value);source=makeSource(frequency);root._cxSource=source;root._cxSourceProfile=sourceProfile;drawWave(sourceCtx,source,sourceSpec.width,sourceSpec.height,"#8ac5cf");drawVocalIdentity(frequency);renderSignals();$("cx-vocal-status").textContent="Generated call "+sourceProfile.call+". Its pitch contour, harmonic balance, vibrato, envelope and breath components have been newly varied. This same call is retained while you compare environments.";}
  root.querySelectorAll("[data-cx-world]").forEach(b=>b.addEventListener("click",()=>setEnvironment(b.dataset.cxWorld)));
  $("cx-vocal-frequency").addEventListener("input",e=>{$("cx-vocal-frequency-value").textContent=e.target.value+" Hz";frequency=Number(e.target.value);});
  $("cx-vocal-frequency").addEventListener("change",regenerate);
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
  $("cx-vocal-regenerate").addEventListener("click",regenerate);
  regenerate();setEnvironment("cavern");cancelAnimationFrame(animation);animation=requestAnimationFrame(frame);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(animation);else{lastFrame=0;animation=requestAnimationFrame(frame);}});
})();
