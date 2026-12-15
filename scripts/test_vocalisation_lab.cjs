"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const ids = [
  "cx-vocal-scene", "cx-vocal-source-spec", "cx-vocal-received-spec",
  "cx-vocal-frequency", "cx-vocal-frequency-value", "cx-vocal-distance",
  "cx-vocal-distance-value", "cx-vocal-reflectivity", "cx-vocal-reflectivity-value",
  "cx-vocal-absorption", "cx-vocal-absorption-value", "cx-vocal-play-source", "cx-vocal-play-received",
  "cx-vocal-regenerate", "cx-vocal-status", "cx-vocal-field", "cx-lenia-kernel", "cx-lenia-radius", "cx-lenia-centre", "cx-lenia-width", "cx-lenia-step", "cx-lenia-seed", "cx-lenia-seed-value", "cx-lenia-kernel-value", "cx-lenia-radius-value", "cx-lenia-centre-value", "cx-lenia-width-value", "cx-lenia-step-value", "cx-lenia-new-seed", "cx-vocal-identity-canvas", "cx-vocal-notation", "cx-vocal-identity-summary", "cx-vocal-scene-name",
  "cx-vocal-scene-condition", "cx-vocal-world-title", "cx-vocal-world-copy",
  "cx-vocal-received-label", "cx-vocal-level", "cx-vocal-duration",
  "cx-vocal-high", "cx-vocal-tail", "cx-vocal-arrival",
  "cx-vocal-interpretation", "cx-vocal-source-time", "cx-vocal-received-time", "cx-vocal-ir", "cx-vocal-path-summary"
];

function makeCanvasContext() {
  return {
    fillRect() {}, clearRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
    stroke() {}, fill() {}, arc() {}, ellipse() {}, quadraticCurveTo() {},
    setLineDash() {}, fillText() {}, strokeRect() {}, save() {}, restore() {},
    createLinearGradient() { return { addColorStop() {} }; },
    createImageData(w,h) { return {data:new Uint8ClampedArray(w*h*4),width:w,height:h}; }, putImageData() {}
  };
}

function makeElement(id) {
  const listeners = {};
  const element = {
    id, value: id.endsWith("frequency") ? "420" : id.endsWith("distance") ? "35" : id==="cx-lenia-kernel" ? "ring" : id==="cx-lenia-radius" ? "3.2" : id==="cx-lenia-centre" ? "0.18" : id==="cx-lenia-width" ? "0.065" : id==="cx-lenia-step" ? "0.12" : id==="cx-lenia-seed" ? "20261215" : "",
    textContent: "", dataset: {}, attributes: {}, classList: { toggle() {} },
    addEventListener(type, callback) { listeners[type] = callback; },
    setAttribute(name, value) { this.attributes[name] = value; },
    getContext() { return this.context || (this.context = makeCanvasContext()); },
    dispatch(type, event = {}) { if (listeners[type]) listeners[type]({ target: this, ...event }); },
    width: id.endsWith("scene") ? 1100 : 640,
    height: id.endsWith("scene") ? 390 : 210
  };
  return element;
}

const elements = Object.fromEntries(ids.map(id => [id, makeElement(id)]));
const worlds = ["cavern", "forest", "plain"].map(name => {
  const button = makeElement("world-" + name);
  button.dataset.cxWorld = name;
  return button;
});
const root = {
  dataset: {}, isConnected: true, _cxReceived: null,
  querySelector(selector) { return elements[selector.slice(1)]; },
  querySelectorAll(selector) { return selector === "[data-cx-world]" ? worlds : []; }
};
const document = {
  hidden: false,
  getElementById(id) { return id === "cx-vocal-lab" ? root : null; },
  addEventListener() {}
};
const context = {
  document, window: {}, Float32Array, Math, Number, String, Object, Array,
  requestAnimationFrame() { return 1; },
  cancelAnimationFrame() {}
};
vm.runInNewContext(fs.readFileSync("docs/javascripts/vocalisation-lab.js", "utf8"), context, {
  filename: "vocalisation-lab.js"
});

assert.match(elements["cx-vocal-notation"].textContent,/F0:420Hz/,"the source score must encode the selected fundamental");
assert.match(elements["cx-vocal-notation"].textContent,/MODEL:LENIA-INSPIRED/,"the score must identify the Lenia-inspired source");
assert.match(elements["cx-vocal-notation"].textContent,/KERNEL:/,"the score must encode the field kernel");
assert.ok(root._cxSource instanceof Float32Array || Object.prototype.toString.call(root._cxSource) === "[object Float32Array]");
assert.match(elements["cx-vocal-identity-summary"].textContent,/not a validated model/,"the summary must state the model boundary");
assert.ok(root._cxReceived instanceof Float32Array || Object.prototype.toString.call(root._cxReceived) === "[object Float32Array]");
assert.ok(root._cxImpulseResponse instanceof Float32Array || Object.prototype.toString.call(root._cxImpulseResponse) === "[object Float32Array]");
assert.match(elements["cx-vocal-arrival"].textContent, /^102 ms$/);
assert.match(elements["cx-vocal-received-time"].textContent, /^0–2\.94 s$/);
const cavern = root._cxReceived.slice();
const cavernIR = root._cxImpulseResponse.slice();
assert.ok(cavernIR.length >= 12000, "the model impulse response must include its delayed tail");
assert.ok(cavernIR[0] > 0, "the direct path must appear at zero relative delay");
assert.equal(root._cxAcousticGeometry.type, "2d-rectangular-image-source");
assert.deepEqual(
  Array.from(root._cxAcousticPaths, path => path.surface),
  [null, "west", "east", "south", "north"],
  "the cavern must contain the direct path and one first-order image path per wall"
);
const expectedSouthNorth = Math.hypot(35, 30);
assert.ok(Math.abs(root._cxAcousticPaths[3].pathLength-expectedSouthNorth)<1e-9,
  "south-wall image path must match the analytical 2-D distance");
assert.ok(Math.abs(root._cxAcousticPaths[4].pathLength-expectedSouthNorth)<1e-9,
  "north-wall image path must be symmetric with the south-wall path");
assert.ok(Math.abs(root._cxAcousticPaths[1].pathLength-55)<1e-9,
  "west-wall image path must have the analytically expected length");
assert.match(elements["cx-vocal-path-summary"].textContent,/West wall: 55\.0 m/);
assert.equal(elements["cx-vocal-tail"].textContent, "437 ms");
elements["cx-vocal-reflectivity"].dispatch("input", { target: { value: "0" } });
assert.equal(elements["cx-vocal-tail"].textContent, "Minimal", "zero reflectivity removes reflected paths");
assert.match(elements["cx-vocal-received-time"].textContent, /^0–2\.50 s$/);
elements["cx-vocal-reflectivity"].dispatch("input", { target: { value: "100" } });
assert.equal(elements["cx-vocal-tail"].textContent, "437 ms");

worlds.find(button => button.dataset.cxWorld === "forest").dispatch("click");
assert.equal(elements["cx-vocal-world-title"].textContent, "A world that softens the call.");
assert.notDeepEqual(Array.from(root._cxReceived), Array.from(cavern), "environment changes must transform the received samples");
assert.notDeepEqual(Array.from(root._cxImpulseResponse), Array.from(cavernIR), "environment changes must alter the model impulse response");
assert.ok(Number(elements["cx-vocal-high"].textContent.replace("%", "")) >= 0);

elements["cx-vocal-distance"].dispatch("input", { target: { value: "100" } });
assert.equal(elements["cx-vocal-arrival"].textContent, "292 ms");
assert.match(elements["cx-vocal-received-time"].textContent, /^0–2\.80 s$/);
const forestHigh = Number(elements["cx-vocal-high"].textContent.replace("%", ""));
elements["cx-vocal-absorption"].dispatch("input", { target: { value: "200" } });
const strongerAbsorptionHigh = Number(elements["cx-vocal-high"].textContent.replace("%", ""));
assert.ok(strongerAbsorptionHigh < forestHigh, "increased medium absorption must reduce received high-frequency energy");
elements["cx-vocal-absorption"].dispatch("input", { target: { value: "100" } });

worlds.find(button => button.dataset.cxWorld === "plain").dispatch("click");
assert.equal(elements["cx-vocal-world-title"].textContent, "A call without a chamber.");
assert.equal(elements["cx-vocal-tail"].textContent, "Minimal");
assert.ok(elements["cx-vocal-level"].textContent.endsWith(" dB"));
assert.ok(elements["cx-vocal-high"].textContent.endsWith("%"));
elements["cx-vocal-frequency"].value = "600";
elements["cx-vocal-frequency"].dispatch("input", { target: { value: "600" } });
elements["cx-vocal-frequency"].dispatch("change", { target: { value: "600" } });
assert.match(elements["cx-vocal-notation"].textContent,/F0:600Hz/,"changing the source fundamental must update its symbolic score");
const baselineSeed=Array.from(root._cxSource);
assert.equal(root._cxSourceProfile.seed,20261215,"the configured seed must drive field initialisation");
assert.equal(root._cxSourceProfile.kernelProfile,"ring");
elements["cx-lenia-kernel"].value="gaussian";
elements["cx-lenia-kernel"].dispatch("change");
assert.equal(root._cxSourceProfile.kernelProfile,"gaussian","kernel profile must reach the simulation");
assert.notDeepEqual(Array.from(root._cxSource),baselineSeed,"kernel profile must change the generated call");
const gaussianCall=Array.from(root._cxSource);
elements["cx-lenia-radius"].value="5.5";
elements["cx-lenia-radius"].dispatch("change");
assert.equal(root._cxSourceProfile.kernelRadius,5.5,"kernel radius must reach the solver");
assert.notDeepEqual(Array.from(root._cxSource),gaussianCall,"kernel radius must affect the call");
elements["cx-lenia-centre"].value="0.28";
elements["cx-lenia-centre"].dispatch("change");
assert.equal(root._cxSourceProfile.growthCentre,0.28);
elements["cx-lenia-width"].value="0.11";
elements["cx-lenia-width"].dispatch("change");
assert.equal(root._cxSourceProfile.growthWidth,0.11);
elements["cx-lenia-step"].value="0.18";
elements["cx-lenia-step"].dispatch("change");
assert.equal(root._cxSourceProfile.timeStep,0.18);
const reproducible=Array.from(root._cxSource);
elements["cx-vocal-regenerate"].dispatch("click");
assert.deepEqual(Array.from(root._cxSource),reproducible,"same seed and parameters must reproduce the same source");
elements["cx-lenia-seed"].value="123456";
elements["cx-lenia-seed"].dispatch("change");
assert.equal(root._cxSourceProfile.seed,123456);
assert.notDeepEqual(Array.from(root._cxSource),reproducible,"a different seed must change the source");
const firstCall=Array.from(root._cxSource);
const firstProfile=elements["cx-vocal-notation"].textContent;
elements["cx-vocal-regenerate"].dispatch("click");
assert.notDeepEqual(Array.from(root._cxSource),firstCall,"regeneration must produce a genuinely different source waveform");
assert.notEqual(elements["cx-vocal-notation"].textContent,firstProfile,"regeneration must produce a different symbolic vocalisation score");
assert.match(elements["cx-vocal-status"].textContent,/new Lenia-inspired field/,"regeneration status must describe the changed source");
assert.ok(Number(elements["cx-vocal-high"].textContent.replace("%", "")) > forestHigh, "the open plain should retain more high-frequency energy than the forest model");

console.log("Vocalisation laboratory smoke tests passed: variable regenerated source, environment transformation, distance delay and metrics.");
