# Three strange ways to move

**What if moving through the world meant bouncing, gliding, or wriggling?**

Life does not have to walk on legs. In water, at microscopic scales, or beneath loose grains, movement can take wonderfully unfamiliar forms.

This little laboratory is a place to play with three of them. Press a button, move a slider, watch what happens. No equations or specialist knowledge required.

<div class="cx-lab" id="cx-locomotion-lab">
  <p class="cx-lab-intro">Three tiny worlds. Three very different ways of getting somewhere.</p>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-terrestrial-title">
    <div class="cx-lab-heading"><span>ON SOLID GROUND</span><h2 id="cx-lab-terrestrial-title">A spring in its step</h2></div>
    <p>Imagine a creature whose legs behave like springs. It compresses, pushes against the ground, then sails through the air. Give it a little nudge and watch its rhythm.</p>
    <canvas id="cx-lab-walk" width="720" height="260" role="img" aria-label="An animated spring-legged creature bouncing across the ground"></canvas>
    <div class="cx-lab-controls">
      <label>How springy are its legs? <output id="cx-slip-stiffness-value">260</output><input id="cx-slip-stiffness" type="range" min="100" max="420" step="5" value="260"></label>
      <button type="button" data-cx-action="slip-kick">Give it a nudge</button>
      <button type="button" data-cx-action="walk-toggle">Pause</button>
      <button type="button" data-cx-action="walk-reset">Start again</button>
    </div>
    <p class="cx-lab-readout" id="cx-walk-readout" aria-live="polite">Watch the little creature find its bounce.</p>
    <details><summary>What's happening?</summary><p>This is inspired by a spring-loaded model of running. The creature stores and releases energy as its leg compresses and extends. Real animals are much more complicated, but this simple picture helps explain why bouncing can be an efficient way to travel.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-squirmer-title">
    <div class="cx-lab-heading"><span>IN A WORLD OF WATER</span><h2 id="cx-lab-squirmer-title">Swimming without fins</h2></div>
    <p>Some microscopic swimmers move by creating tiny waves across their surfaces. No tail, no flippers: just a body that sends motion into the surrounding fluid.</p>
    <canvas id="cx-lab-squirmer" width="720" height="260" role="img" aria-label="A microscopic spherical swimmer sending ripples through surrounding water"></canvas>
    <div class="cx-lab-controls">
      <label>Turn up the surface motion <output id="cx-squirmer-b1-value">1.0</output><input id="cx-squirmer-b1" type="range" min="0.2" max="2" step="0.1" value="1"></label>
      <button type="button" data-cx-action="squirmer-reset">Start over</button>
    </div>
    <p class="cx-lab-readout" id="cx-squirmer-readout" aria-live="polite">A tiny swimmer makes its own way through water.</p>
    <details><summary>What's happening?</summary><p>This is inspired by the squirmer model, a way scientists think about tiny organisms that move by creating patterns of motion along their surfaces. At very small scales, water feels much more resistant and inertia matters far less than it does to a human swimmer.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-granular-title">
    <div class="cx-lab-heading"><span>BENEATH THE SURFACE</span><h2 id="cx-lab-granular-title">Wriggling through grains</h2></div>
    <p>Sand is not quite a solid and not quite a fluid. A creature moving through it might send a travelling wave along its body, slipping between grains as the world shifts around it.</p>
    <canvas id="cx-lab-granular" width="720" height="260" role="img" aria-label="A long flexible creature wriggling through a bed of sand-like grains"></canvas>
    <div class="cx-lab-controls">
      <label>Make the wiggle bigger <output id="cx-granular-amplitude-value">0.20</output><input id="cx-granular-amplitude" type="range" min="0.05" max="0.45" step="0.01" value="0.2"></label>
      <button type="button" data-cx-action="granular-reset">Start over</button>
    </div>
    <p class="cx-lab-readout" id="cx-granular-readout" aria-live="polite">A travelling wave carries the body through the grains.</p>
    <details><summary>What's happening?</summary><p>Loose grains can push back differently depending on the direction in which they are disturbed. A travelling body wave can take advantage of that difference. Real granular movement is wonderfully complicated; this picture is an invitation to the idea, not a detailed sand simulation.</p></details>
  </section>
</div>

## Three environments, endless possibilities

A creature's surroundings shape the way it moves. The same strategy that works beautifully on solid ground may be useless in water, mud, ice, or a sea of loose grains.

That is one of the central curiosities of computational xenobiology: **if the world changes, what new forms of life and movement become possible?**

If you'd like to wander further, explore the [research behind locomotion](../../library/simulated-locomotion.md), or visit the [research laboratory notes](../../laboratory/index.md).

<small>These are playful, simplified illustrations inspired by real scientific ideas. They are designed to make unfamiliar forms of movement intuitive, not to reproduce a complete physical environment.</small>
