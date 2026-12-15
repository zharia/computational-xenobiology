"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync("docs/javascripts/cx-morphology.js", "utf8");
const window = {};
vm.runInNewContext(source, { window, Math, Path2D: class Path2D {}, TypeError, RangeError });
const { createSoftChain } = window.CXMorphology;

function simulate(frameDelta, frames) {
  const initial = [[0, 0], [10, 0], [20, 0], [30, 0]];
  const targets = [[0, 0], [10, 12], [20, 12], [30, 0]];
  const chain = createSoftChain(initial);
  for (let i = 0; i < frames; i++) chain.step(targets, frameDelta);
  return chain.particles.map(({ x, y }) => [x, y]);
}

const at30 = simulate(1 / 30, 30);
const at60 = simulate(1 / 60, 60);
for (let i = 0; i < at30.length; i++) {
  assert.ok(Math.hypot(at30[i][0] - at60[i][0], at30[i][1] - at60[i][1]) < 1e-8,
    "fixed-step integration should be independent of render frame rate");
}

const chain = createSoftChain([[0, 0], [10, 0], [20, 0]]);
const targets = [[0, 0], [10, 10], [20, 0]];
for (let i = 0; i < 120; i++) chain.step(targets, 1 / 60);
for (let i = 0; i < chain.particles.length - 1; i++) {
  const a = chain.particles[i], b = chain.particles[i + 1];
  assert.ok(Math.abs(Math.hypot(b.x - a.x, b.y - a.y) - 10) < 0.2,
    "distance constraints should preserve segment lengths");
}
assert.throws(() => createSoftChain([[0, 0]]), error => error.name === "TypeError");
assert.throws(() => chain.step([[0, 0]], 1 / 60), error => error.name === "TypeError");
assert.throws(() => chain.step(targets, -1), error => error.name === "RangeError");
assert.throws(() => chain.step([[0, 0], [NaN, 1], [20, 0]], 1 / 60), error => error.name === "TypeError");
console.log("Morphology solver checks passed.");
const response = window.CXMorphology.granularGrainResponse;
const grainArgs = { distance: 12, side: 1, tangentX: 1, tangentY: 0, along: 0.35, amplitude: 0.2, time: 0.4 };
const gentle = response(grainArgs);
const strong = response({ ...grainArgs, amplitude: 0.4 });
assert.ok(strong.pressure > gentle.pressure, "stronger body waves should displace nearby grains more strongly");
const forward = response(grainArgs);
const reversed = response({ ...grainArgs, time: grainArgs.time + Math.PI / 2.6 });
assert.ok(forward.shear * reversed.shear < 0, "opposite local wave velocities should reverse tangential grain shear");
assert.ok(Math.abs(gentle.x) > 0 && Number.isFinite(gentle.y), "grain response should produce finite displacement");
assert.throws(() => response({ ...grainArgs, distance: -1 }), error => error.name === "TypeError");
console.log("Granular interaction checks passed.");

const flow = window.CXMorphology.sampleFlowField;
const fieldArgs = { scale: 240, strength: 70, speed: 0.8, phase: 0.3 };
const point = { x: 123, y: 87, time: 1.4 };
const flowA = flow(point.x, point.y, point.time, fieldArgs);
const flowB = flow(point.x, point.y, point.time, fieldArgs);
assert.equal(flowA.x, flowB.x, "the environmental field x component should be deterministic at a given point and time");
assert.equal(flowA.y, flowB.y, "the environmental field y component should be deterministic at a given point and time");
assert.ok(Math.hypot(flowA.x, flowA.y) > 0, "the environmental field should produce movement");
const later = flow(point.x, point.y, point.time + 0.7, fieldArgs);
assert.ok(Math.hypot(flowA.x - later.x, flowA.y - later.y) > 1e-5, "the environmental field should evolve over time");
const epsilon = 1e-3;
const dUdx = (flow(point.x + epsilon, point.y, point.time, fieldArgs).x - flow(point.x - epsilon, point.y, point.time, fieldArgs).x) / (2 * epsilon);
const dVdy = (flow(point.x, point.y + epsilon, point.time, fieldArgs).y - flow(point.x, point.y - epsilon, point.time, fieldArgs).y) / (2 * epsilon);
assert.ok(Math.abs(dUdx + dVdy) < 1e-7, "the stream-function field should be approximately divergence-free");
assert.throws(() => flow(0, 0, 0, { scale: 0 }), error => error.name === "TypeError");
console.log("Environmental flow-field checks passed.");


const trace = window.CXMorphology.traceStreamline;
const streamline = trace(30, 140, 1.4, fieldArgs, 5, 60, { width: 720, height: 280 });
assert.ok(streamline.length > 2, "a streamline should integrate multiple connected points");
assert.ok(streamline.some(([x, y]) => Math.hypot(x - 30, y - 140) < 1e-9), "a bidirectional streamline should contain its seed");
for (let i = 1; i < streamline.length; i++) {
  const [x0, y0] = streamline[i - 1], [x1, y1] = streamline[i];
  assert.ok(Math.hypot(x1 - x0, y1 - y0) <= 5 + 1e-8, "streamline steps should remain bounded");
  assert.ok(x1 >= 0 && x1 <= 720 && y1 >= 0 && y1 <= 280, "streamlines should remain inside their domain");
}
assert.throws(() => trace(0, 0, 0, {}, 0, 10), error => error.name === "TypeError");
console.log("Environmental streamline checks passed.");

const advect = window.CXMorphology.advectFlowPoint;
const stationary = advect(12, 34, 1, 0, fieldArgs);
assert.deepEqual({ ...stationary }, { x: 12, y: 34 }, "zero-duration advection should preserve position");
const advected = advect(123, 87, 1.4, 0.08, fieldArgs);
assert.ok(Math.hypot(advected.x - 123, advected.y - 87) > 0, "flow should advect suspended tracers");
assert.ok(Number.isFinite(advected.x) && Number.isFinite(advected.y), "advected positions should remain finite");
assert.throws(() => advect(0, 0, 0, -1, fieldArgs), error => error.name === "TypeError");
console.log("Flow-advection checks passed.");

const createWakeField = window.CXMorphology.createWakeField;
const wake = createWakeField({maxVortices:4,diffusion:30,decay:1});
wake.deposit(100,100,30,50,14);
assert.equal(wake.snapshot().length,1,"wake deposition should persist a disturbance");
const wakeNear = wake.sample(112,100);
assert.ok(Math.hypot(wakeNear.x,wakeNear.y)>0,"a deposited wake should influence nearby flow");
wake.step(.04,1,(x,y,time)=>flow(x,y,time,fieldArgs));
const agedWake = wake.snapshot()[0];
assert.ok(agedWake.age>0&&agedWake.radius>14,"wake should age and diffuse");
assert.ok(Math.hypot(wake.sample(112,100).x,wake.sample(112,100).y)<Math.hypot(wakeNear.x,wakeNear.y),"wake influence should dissipate");
for(let i=0;i<8;i++)wake.deposit(100+i,100,20,20,10);
assert.ok(wake.snapshot().length<=4,"wake storage should remain bounded");
wake.clear();
assert.equal(wake.snapshot().length,0,"wake reset should clear all disturbances");
assert.throws(()=>wake.deposit(0,0,1,1,0),error=>error.name==="TypeError");
console.log("Two-way wake interaction checks passed.");

const createWake = window.CXMorphology.createWakeField;
const wake = createWake({columns:19,rows:9,diffusion:.3,decay:.8});
assert.deepEqual({...wake.sample(360,140)},{x:0,y:0},"a fresh wake field should be quiescent");
wake.deposit(360,140,12,-5,24);
const deposited=wake.sample(360,140);
assert.ok(deposited.x>0&&deposited.y<0,"an organism impulse should alter the local environment");
assert.ok(wake.sample(385,140).x>0,"a deposited wake should occupy neighbouring cells");
for(let i=0;i<20;i++)wake.step(1/60,()=>({x:3,y:0}));
const transported=wake.sample(360,140);
assert.ok(Number.isFinite(transported.x)&&Number.isFinite(transported.y),"wake transport and diffusion should remain finite");
assert.ok(Math.hypot(transported.x,transported.y)<Math.hypot(deposited.x,deposited.y),"wake energy should dissipate over time");
wake.clear();
assert.deepEqual({...wake.sample(360,140)},{x:0,y:0},"clearing should remove the complete wake state");
assert.throws(()=>wake.deposit(0,0,1,1,0),error=>error.name==="TypeError");
assert.throws(()=>wake.step(-1),error=>error.name==="TypeError");
console.log("Environmental wake-field checks passed.");
