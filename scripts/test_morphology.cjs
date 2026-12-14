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

