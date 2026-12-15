(() => {
"use strict";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function randomFrom(seed){let s=(Number(seed)>>>0)||1;return()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296;};}
function cellHazard(age,damage,stress,lifespan,postmortem=0){const ratio=age/lifespan;return .0008+.018*Math.exp(clamp((ratio-.64)*3,-5,2))+damage*.018+stress*.008+postmortem;}
function organismHazard(age,condition,energy,stress,lifespan){return .00025+.022*Math.exp(clamp((age/lifespan-.70)*3,-5,2))+condition*.012+stress*.006+Math.max(0,.35-energy)*.035;}
function damageIncrement(stress,repair,noise=0){return stress*.0018+noise*.0007-repair*.0022;}
function simulate(options={}){
 const p={seed:(Math.abs(Math.trunc(Number(options.seed)||20261215))>>>0),days:Math.round(clamp(Number(options.days)||540,30,2000)),initialPopulation:Math.round(clamp(Number(options.initialPopulation)||36,4,120)),cellLifespan:clamp(Number(options.cellLifespan)||100,20,500),organismLifespan:clamp(Number(options.organismLifespan)||360,60,1800),stress:clamp(Number(options.stress??.3),0,1),repair:clamp(Number(options.repair??.55),0,1),fertility:clamp(Number(options.fertility??.55),0,1),nutrient:clamp(Number(options.nutrient??.72),.05,1),maxPopulation:160,maxCells:64};
 const rng=randomFrom(p.seed);let id=0,resource=p.nutrient;
 const make=age=>({id:id++,age,condition:.78+rng()*.22,energy:.7+rng()*.3,alive:true,corpseAge:0,cells:Array.from({length:28},()=>({age:rng()*p.cellLifespan*.45,damage:rng()*.12,state:"viable",post:0}))});
 const population=Array.from({length:p.initialPopulation},()=>make(rng()*p.organismLifespan*.62)),focal=population[0].id,organismLifespans=[],cellLifespans=[];
 const h={day:[],living:[],corpses:[],births:[],deaths:[],liveCells:[],senescent:[],deadCells:[],resource:[],focal:[]};
 let birthsTotal=0,deathsTotal=0,apoptosis=0,necrosis=0,lysis=0,decomposed=0;
 function record(day,births,deaths){let living=0,corpses=0,live=0,sen=0,dead=0,focus=null;
  for(const o of population){if(o.alive)living++;else if(o.corpseAge<65)corpses++;
   for(const c of o.cells){if(c.state==="viable")live++;else if(c.state==="senescent")sen++;else if(["apoptotic","necrotic","decomposing"].includes(c.state))dead++;}
   if(o.id===focal)focus={age:o.age,condition:o.condition,alive:o.alive,corpseAge:o.corpseAge,cells:o.cells.map(c=>c.state)};
  }
  h.day.push(day);h.living.push(living);h.corpses.push(corpses);h.births.push(births);h.deaths.push(deaths);h.liveCells.push(live);h.senescent.push(sen);h.deadCells.push(dead);h.resource.push(resource);h.focal.push(focus);
 }
 record(0,0,0);
 for(let day=1;day<=p.days;day++){let born=0,died=0,lysed=0,decayed=0;
  const cohort=population.slice();
  for(const o of cohort){
   if(o.alive){o.age++;o.energy=clamp(o.energy+resource*.0032-(.0021+p.stress*.0028),0,1);o.condition=clamp(o.condition+p.stress*.0014+rng()*.0005-p.repair*.0017,0,1);
    const hazard=organismHazard(o.age,o.condition,o.energy,p.stress,p.organismLifespan);
    if(o.condition<.045||rng()<1-Math.exp(-hazard)){o.alive=false;o.corpseAge=0;died++;deathsTotal++;organismLifespans.push(o.age);}
    else if(o.age>p.organismLifespan*.2&&o.condition>.28&&population.length<p.maxPopulation&&rng()<.006*p.fertility*resource){population.push(make(0));born++;birthsTotal++;}
   }else{o.corpseAge++;if(o.corpseAge===65)decayed++;}
   const cellCount=o.cells.length;
   for(let ci=0;ci<cellCount;ci++){const c=o.cells[ci];
    if(c.state==="apoptotic"||c.state==="necrotic"){if(++c.post>=2)c.state="decomposing";continue;}
    if(c.state==="decomposing"){if(++c.post>=20){c.state="lysed";lysed++;lysis++;}continue;}
    if(c.state==="lysed")continue;
    c.age++;c.damage=clamp(c.damage+(o.alive?damageIncrement(p.stress,p.repair,rng()):.025+rng()*.0007),0,1);
    if(c.age>p.cellLifespan*.62||c.damage>.48)c.state="senescent";
    const hazard=cellHazard(c.age,c.damage,p.stress,p.cellLifespan,o.alive?0:.14);
    if(rng()<1-Math.exp(-hazard)){c.state=c.damage>.7?"necrotic":"apoptotic";c.post=0;if(c.state==="necrotic")necrosis++;else apoptosis++;cellLifespans.push(c.age);}
    else if(o.alive&&o.cells.length<p.maxCells&&c.state==="viable"&&rng()<.0025*resource)o.cells.push({age:0,damage:0,state:"viable",post:0});
   }
  }
  resource=clamp(resource+lysed*.00065+decayed*.012-population.filter(o=>o.alive).length*.000035-born*.0008,.05,1);decomposed+=decayed;record(day,born,died);
 }
 const last=h.day.length-1,median=values=>{if(!values.length)return null;const sorted=values.slice().sort((a,b)=>a-b),mid=Math.floor(sorted.length/2);return sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;};return Object.freeze({parameters:Object.freeze(p),history:h,summary:Object.freeze({initialPopulation:p.initialPopulation,finalLiving:h.living[last],finalCorpses:h.corpses[last],births:birthsTotal,deaths:deathsTotal,apoptosis,necrosis,lysedCells:lysis,decomposedOrganisms:decomposed,medianObservedOrganismAgeAtDeath:median(organismLifespans),medianObservedCellAgeAtDeath:median(cellLifespans),finalResource:resource})});
}
const api=Object.freeze({simulate,randomFrom,cellHazard,organismHazard,damageIncrement});if(typeof window!=="undefined")window.CXLifeHistoryModel=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
const root=typeof document!=="undefined"?document.getElementById("cx-life-history-lab"):null;if(!root||root.dataset.initialised)return;root.dataset.initialised="true";
const $=id=>root.querySelector("#"+id),ids=["cx-life-cells","cx-life-organism","cx-life-population"],els=Object.fromEntries(ids.map(id=>[id,$(id)]));if(ids.some(id=>!els[id]?.getContext))return;
const ctx=Object.fromEntries(ids.map(id=>[id,els[id].getContext("2d")])),C={bg:"#102632",grid:"#294652",text:"#dce8e3",muted:"#8ea6a4",live:"#8fc8b0",sen:"#d7bd79",apop:"#c58e9e",nec:"#cf795f",decay:"#9d8b78",lysed:"#526b70"};
const val=id=>Number($(id).value);let result=null;
function options(){return{seed:val("cx-life-seed"),days:540,cellLifespan:val("cx-life-cell-life"),organismLifespan:val("cx-life-organism-life"),stress:val("cx-life-stress")/100,repair:val("cx-life-repair")/100,fertility:val("cx-life-fertility")/100};}
function clear(c,w,h){c.clearRect(0,0,w,h);c.fillStyle=C.bg;c.fillRect(0,0,w,h);}
function text(c,s,x,y,color=C.muted){c.fillStyle=color;c.font="11px system-ui";c.fillText(s,x,y);}
function frame(c,w,h,title){clear(c,w,h);c.strokeStyle=C.grid;for(let i=0;i<5;i++){let y=42+i*(h-82)/4;c.beginPath();c.moveTo(44,y);c.lineTo(w-18,y);c.stroke();}text(c,title,20,22,C.text);}
function draw(){const h=result.history,last=h.focal.length-1,focus=h.focal[last],cell=ctx[ids[0]],w=els[ids[0]].width,hh=els[ids[0]].height;clear(cell,w,hh);text(cell,"FOCAL ORGANISM · CELL FATES",20,22,C.text);const colors={viable:C.live,senescent:C.sen,apoptotic:C.apop,necrotic:C.nec,decomposing:C.decay,lysed:C.lysed};(focus?.cells||[]).forEach((s,i)=>{let x=34+(i%10)*67,y=54+Math.floor(i/10)*48;cell.beginPath();cell.arc(x,y,13,0,Math.PI*2);cell.fillStyle=colors[s]||C.lysed;cell.fill();});text(cell,"LIVE",20,hh-15,C.live);text(cell,"SENESCENT",92,hh-15,C.sen);text(cell,"POST-MORTEM",205,hh-15,C.apop);
 const c=ctx[ids[1]],cw=els[ids[1]].width,ch=els[ids[1]].height;frame(c,cw,ch,"FOCAL ORGANISM · CONDITION THROUGH TIME");const x=i=>44+i/(last||1)*(cw-66),y=v=>ch-34-Math.max(0,Math.min(1,v))*(ch-82);c.strokeStyle=C.live;c.lineWidth=2;c.beginPath();h.focal.forEach((f,i)=>i?c.lineTo(x(i),y(f?.condition||0)):c.moveTo(x(i),y(f?.condition||0)));c.stroke();const d=h.focal.findIndex(f=>f&&!f.alive);if(d>=0){c.strokeStyle=C.apop;c.setLineDash([5,4]);c.beginPath();c.moveTo(x(d),36);c.lineTo(x(d),ch-34);c.stroke();c.setLineDash([]);text(c,"DEATH",Math.min(cw-80,x(d)+5),55,C.apop);}text(c,"DAY 0",44,ch-12);text(c,"DAY "+h.day[last],cw-82,ch-12);
 const p=ctx[ids[2]],pw=els[ids[2]].width,ph=els[ids[2]].height;frame(p,pw,ph,"POPULATION · LIVING ORGANISMS AND CORPSES");const max=Math.max(10,...h.living,...h.corpses),px=i=>44+i/(last||1)*(pw-66),py=v=>ph-34-v/max*(ph-82);for(const [series,color] of [[h.living,C.live],[h.corpses,C.apop]]){p.strokeStyle=color;p.lineWidth=2;p.beginPath();series.forEach((v,i)=>i?p.lineTo(px(i),py(v)):p.moveTo(px(i),py(v)));p.stroke();}text(p,"LIVING",48,39,C.live);text(p,"CORPSES",112,39,C.apop);text(p,"DAY 0",44,ph-12);text(p,"DAY "+h.day[last],pw-82,ph-12);
 const s=result.summary;$("cx-life-living").textContent=s.finalLiving;$("cx-life-deaths").textContent=s.deaths;$("cx-life-births").textContent=s.births;$("cx-life-cell-deaths").textContent=s.apoptosis+s.necrosis;$("cx-life-organism-median").textContent=s.medianObservedOrganismAgeAtDeath===null?"—":Math.round(s.medianObservedOrganismAgeAtDeath)+" d";$("cx-life-cell-median").textContent=s.medianObservedCellAgeAtDeath===null?"—":Math.round(s.medianObservedCellAgeAtDeath)+" d";$("cx-life-resource").textContent=Math.round(s.finalResource*100)+"%";$("cx-life-focal-state").textContent=focus?(focus.alive?"Living · day "+Math.round(focus.age):"Dead · post-mortem day "+Math.round(focus.corpseAge)):"No focal organism";$("cx-life-model-note").textContent="Cell events: "+s.apoptosis+" apoptotic · "+s.necrosis+" necrotic · "+s.lysedCells+" lysed. Organism events: "+s.births+" births · "+s.deaths+" deaths · "+s.decomposedOrganisms+" decomposed.";$("cx-life-status").textContent="Complete · 540 days · seed "+result.parameters.seed;
}
function run(){result=simulate(options());draw();}
for(const id of ["cx-life-cell-life","cx-life-organism-life","cx-life-stress","cx-life-repair","cx-life-fertility"]){$(id).addEventListener("input",()=>{$(id+"-value").textContent=$(id).value+(id.includes("life")?" days":"%");});}
$("cx-life-run").addEventListener("click",run);$("cx-life-seed").addEventListener("change",run);run();
})();