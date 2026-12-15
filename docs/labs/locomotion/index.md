# Six strange ways to move

**What if getting somewhere meant bouncing, rippling, burrowing, gliding, jetting—or moving together?**

Life has found astonishing ways to travel through its surroundings. Some creatures spring from the ground. Others slip through water, disappear beneath sand, or ride invisible currents in the air.

Here are six small worlds to explore. Change one thing, watch what happens, and follow your curiosity. No equations or specialist knowledge required.

<div class="cx-lab cx-motion-garden" id="cx-locomotion-lab">
  <p class="cx-lab-intro">Six little experiments in the art of getting somewhere.</p>
  <section class="cx-lab-investigation" aria-labelledby="cx-investigation-title">
    <div><span class="cx-investigation-kicker">A LITTLE SCIENCE, TOO</span><h2 id="cx-investigation-title">Make a prediction. Then take a look.</h2>
      <p>Choose a creature, change just one thing, and watch what follows. Before revealing the clue, see whether you can predict the result.</p></div>
    <div class="cx-investigation-action">
      <label for="cx-investigation-subject">I want to investigate</label>
      <select id="cx-investigation-subject">
        <option value="walk">Springing across solid ground</option>
        <option value="squirmer">Swimming through water</option>
        <option value="granular">Burrowing through grains</option>
        <option value="glide">Gliding through air</option>
        <option value="jet">Jetting through water</option>
        <option value="swarm">Moving together as a group</option>
      </select>
      <button type="button" data-cx-action="investigation-clue" aria-controls="cx-investigation-clue">Reveal a clue</button>
    </div>
    <p class="cx-investigation-clue" id="cx-investigation-clue" role="status" aria-live="polite">A good experiment changes one thing at a time. The sliders above are your starting point.</p>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-terrestrial-title">
    <div class="cx-lab-heading"><span>01 · SOLID GROUND</span><h2 id="cx-lab-terrestrial-title">A spring in its step</h2></div>
    <p>Imagine a creature whose legs behave like springs. It compresses, pushes against the ground, then sails through the air. How lively can its leap become?</p>
    <canvas id="cx-lab-walk" width="720" height="280" role="img" aria-label="A spring-legged creature bouncing across a softly illustrated landscape"></canvas>
    <div class="cx-lab-controls">
      <label>Make the legs springier <output id="cx-slip-stiffness-value">260</output><input id="cx-slip-stiffness" type="range" min="100" max="420" step="5" value="260"></label>
      <button type="button" data-cx-action="slip-kick">Give it a nudge</button><button type="button" data-cx-action="walk-toggle">Pause</button><button type="button" data-cx-action="walk-reset">Start again</button>
    </div>
    <p class="cx-lab-readout" id="cx-walk-readout" aria-live="polite">A little bounce goes a long way.</p>
    <details><summary>What's happening?</summary><p>This playful creature is inspired by spring-loaded models of running. Its leg stores energy as it bends and releases it at take-off. Real animals use muscles, tendons, balance and many other refinements.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-squirmer-title">
    <div class="cx-lab-heading"><span>02 · OPEN WATER</span><h2 id="cx-lab-squirmer-title">Swimming without fins</h2></div>
    <p>A microscopic swimmer need not have a tail. It can travel by sending tiny waves across its surface, nudging the water as it goes.</p>
    <canvas id="cx-lab-squirmer" width="720" height="280" role="img" aria-label="A tiny round swimmer sending flowing ripples through blue water"></canvas>
    <div class="cx-lab-controls"><label>Turn up the ripples <output id="cx-squirmer-b1-value">1.0</output><input id="cx-squirmer-b1" type="range" min="0.2" max="2" step="0.1" value="1"></label><button type="button" data-cx-action="squirmer-reset">Start over</button></div>
    <p class="cx-lab-readout" id="cx-squirmer-readout" aria-live="polite">A tiny swimmer makes its own way through water.</p>
    <details><summary>What's happening?</summary><p>Some very small swimmers move by creating waves along their surfaces. At this scale, water behaves in ways that feel quite different from swimming in a pool: viscosity matters enormously, while momentum fades quickly.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-granular-title">
    <div class="cx-lab-heading"><span>03 · UNDER THE SURFACE</span><h2 id="cx-lab-granular-title">Wriggling through grains</h2></div>
    <p>Sand is a strange place to travel: each grain can shift, slide and press back. A flexible body can send a travelling wave through this shifting world.</p>
    <canvas id="cx-lab-granular" width="720" height="280" role="img" aria-label="A long flexible creature wriggling between softly coloured grains"></canvas>
    <div class="cx-lab-controls"><label>Make the wiggle bigger <output id="cx-granular-amplitude-value">0.20</output><input id="cx-granular-amplitude" type="range" min="0.05" max="0.45" step="0.01" value="0.2"></label><button type="button" data-cx-action="granular-reset">Start over</button></div>
    <p class="cx-lab-readout" id="cx-granular-readout" aria-live="polite">A travelling wave carries the body through the grains.</p>
    <details><summary>What's happening?</summary><p>Loose grains can resist a push differently depending on its direction. A travelling body wave can use that difference to move forward. The grains here are animated scenery, not a full sand simulation.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-glide-title">
    <div class="cx-lab-heading"><span>04 · THROUGH THE AIR</span><h2 id="cx-lab-glide-title">Riding the invisible river</h2></div>
    <p>Some creatures do not flap their way forward. They spread broad surfaces and let moving air carry them. Change the breeze and watch the journey change.</p>
    <canvas id="cx-lab-glide" width="720" height="280" role="img" aria-label="A graceful gliding creature riding curved air currents above a landscape"></canvas>
    <div class="cx-lab-controls"><label>Strength of the breeze <output id="cx-glide-breeze-value">1.0</output><input id="cx-glide-breeze" type="range" min="0.2" max="2" step="0.1" value="1"></label><button type="button" data-cx-action="glide-reset">Catch the breeze again</button></div>
    <p class="cx-lab-readout" id="cx-glide-readout" aria-live="polite">A little lift can carry a long way.</p>
    <details><summary>What's happening?</summary><p>Gliding creatures exchange height for distance, while air flowing around their surfaces can provide lift. Real gliders continually adjust their shape and posture to stay aloft and steer.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-jet-title">
    <div class="cx-lab-heading"><span>05 · THE BLUE DEEP</span><h2 id="cx-lab-jet-title">A pulse, then a leap</h2></div>
    <p>A soft-bodied swimmer can draw water in, then squeeze it out in a sudden pulse. The water rushes one way; the creature darts the other.</p>
    <canvas id="cx-lab-jet" width="720" height="280" role="img" aria-label="A soft bell-shaped swimmer pulsing water behind it"></canvas>
    <div class="cx-lab-controls"><label>Make the pulse stronger <output id="cx-jet-pulse-value">1.0</output><input id="cx-jet-pulse" type="range" min="0.3" max="2" step="0.1" value="1"></label><button type="button" data-cx-action="jet-reset">Start swimming again</button></div>
    <p class="cx-lab-readout" id="cx-jet-readout" aria-live="polite">Squeeze, stream, glide. Then do it again.</p>
    <details><summary>What's happening?</summary><p>Jet propulsion works by pushing a stream of water backwards to move forwards. Jellyfish and squid use different versions of this idea, with very different body shapes and swimming styles.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-swarm-title">
    <div class="cx-lab-heading"><span>06 · MANY BODIES, ONE MOTION</span><h2 id="cx-lab-swarm-title">The wisdom of the crowd</h2></div>
    <p>No leader. No master plan. A group can still turn, gather and flow when each member pays attention to its neighbours.</p>
    <canvas id="cx-lab-swarm" width="720" height="280" role="img" aria-label="A flock of small luminous creatures turning together across a dark blue field"></canvas>
    <div class="cx-lab-controls"><label>How closely they follow <output id="cx-swarm-follow-value">1.0</output><input id="cx-swarm-follow" type="range" min="0.1" max="2" step="0.1" value="1"></label><button type="button" data-cx-action="swarm-reset">Gather the group</button></div>
    <p class="cx-lab-readout" id="cx-swarm-readout" aria-live="polite">Each follows nearby companions. Together, they flow.</p>
    <details><summary>What's happening?</summary><p>This little flock uses simple neighbourhood rules: keep a comfortable distance, turn roughly with nearby companions, and stay near the group. Similar local interactions can produce striking collective patterns.</p></details>
  </section>
</div>

## One world, many ways to move

A creature's surroundings shape the way it travels. A strategy that works beautifully on solid ground may be useless in water, air or a sea of loose grains.

That is one of the central curiosities of computational xenobiology: **if the world changes, what new forms of life and movement become possible?**

If you'd like to wander further, explore the [research behind locomotion](../../library/simulated-locomotion.md), the [methods of adaptive control and learning](../../methods/adaptive-control-learning-feedback.md), or visit the [research laboratory notes](../../laboratory/index.md).

For a related research implementation, see [CerebRL](../../software/cerebrl.md), which explores cerebellar-inspired reinforcement learning and predictive action refinement. It is a separate research prototype, not the controller behind these demonstrations.

<small>These are playful, simplified illustrations inspired by real scientific ideas. They are designed to make unfamiliar forms of movement intuitive, not to reproduce complete physical environments.</small>
