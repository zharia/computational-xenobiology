<div class="cx-vocal-lab" id="cx-vocal-lab">
  <header class="cx-vocal-hero">
    <div class="cx-vocal-hero-copy">
      <span class="cx-vocal-eyebrow">CX FIELD LABORATORY · ACOUSTIC ECOLOGY</span>
      <h1>Sound has a <em>world</em>.</h1>
      <p class="cx-vocal-standfirst">A creature calls. The world gets in the way. Discover how the same sound becomes something different as it travels through unfamiliar places.</p>
      <a href="#cx-vocal-experiment" class="cx-vocal-hero-link">Enter the experiment <span aria-hidden="true">↓</span></a>
    </div>
    <div class="cx-vocal-hero-art" aria-hidden="true">
      <div class="cx-vocal-orbit orbit-a"></div><div class="cx-vocal-orbit orbit-b"></div><div class="cx-vocal-orbit orbit-c"></div>
      <div class="cx-vocal-source-mark"></div>
      <div class="cx-vocal-wave wave-a"></div><div class="cx-vocal-wave wave-b"></div><div class="cx-vocal-wave wave-c"></div>
      <span class="cx-vocal-art-label label-source">SOURCE</span><span class="cx-vocal-art-label label-world">ENVIRONMENT</span><span class="cx-vocal-art-label label-listener">RECEIVER</span>
    </div>
    <div class="cx-vocal-hero-foot"><span>01 / PRODUCTION</span><span>02 / PROPAGATION</span><span>03 / RECEPTION</span></div>
  </header>

  <section class="cx-vocal-intro">
    <span class="cx-vocal-kicker">THE CENTRAL QUESTION</span>
    <p>What does an organism sound like <em>in this world</em>, to another organism listening from <em>over there</em>?</p>
    <div><p>Sound is not simply emitted and heard. It is shaped by the medium, filtered by distance, reflected by surfaces and interrupted by obstacles. Here, you can hold the call constant and change the world around it.</p><p class="cx-vocal-note">This experiment separates source dynamics from environmental transformation. The source is generated once; each environment receives the same digital signal.</p></div>
  </section>

  <section class="cx-vocal-experiment" id="cx-vocal-experiment">
    <div class="cx-vocal-section-head">
      <div><span class="cx-vocal-kicker">EXPERIMENT 01 · CONTROLLED COMPARISON</span><h2>One call.<br><em>Three worlds.</em></h2></div>
      <p>Listen to a single, procedurally generated call as it travels through a reflective cavern, a dense forest and an open plain. Select a world to inspect its acoustic character.</p>
    </div>

    <div class="cx-vocal-console">
      <div class="cx-vocal-console-top"><span>LIVE EXPERIMENT</span><span class="cx-vocal-model-tag">MODEL TIER 01 · INTERACTIVE APPROXIMATION</span></div>
      <div class="cx-vocal-environment-head"><div><span class="cx-vocal-kicker">SOUND ENVIRONMENT</span><h3>Choose the world the call must cross.</h3></div><p>The environment is an active part of the experiment: geometry, distance, reflection and absorption transform the same emitted signal before it reaches the receiver.</p></div>
      <div class="cx-vocal-world-tabs" role="group" aria-label="Choose propagation environment">
        <button type="button" class="is-active" data-cx-world="cavern" aria-pressed="true"><span>01</span> Resonant cavern</button>
        <button type="button" data-cx-world="forest" aria-pressed="false"><span>02</span> Living forest</button>
        <button type="button" data-cx-world="plain" aria-pressed="false"><span>03</span> Open expanse</button>
      </div>
      <div class="cx-vocal-scene-wrap">
        <canvas id="cx-vocal-scene" width="1100" height="390" role="img" aria-label="Animated schematic showing a sound source, environmental obstacles, travelling wavefronts and a receiver"></canvas>
        <div class="cx-vocal-scene-caption"><span id="cx-vocal-scene-name">THE RESONANT CAVERN</span><span id="cx-vocal-scene-condition">REFLECTIVE BOUNDARIES · MULTIPLE ECHOES</span></div>
      </div>
      <div class="cx-vocal-world-description">
        <div><span class="cx-vocal-kicker">WHAT THE WORLD DOES</span><h3 id="cx-vocal-world-title">A chamber that remembers.</h3></div>
        <p id="cx-vocal-world-copy">Hard enclosing surfaces return part of the sound to the chamber. Delayed reflections overlap the original call, extending its tail and creating a sense of space.</p>
      </div>
      <div class="cx-vocal-scene-note"><span>LIVE PROPAGATION SCHEMATIC</span><span>Source → environment → receiver</span></div>
      <section class="cx-vocal-environment-controls" aria-labelledby="cx-vocal-environment-controls-title">
        <div class="cx-vocal-table-heading"><div><span class="cx-vocal-kicker">PROPAGATION PARAMETERS</span><h3 id="cx-vocal-environment-controls-title">Tune the listening world.</h3></div><p>These parameters act on the environment after the source has been generated. Changing them never silently rewrites the emitted call.</p></div>
        <table class="cx-parameter-table cx-parameter-table-environment" aria-label="Sound environment parameters">
          <thead><tr><th scope="col">Parameter</th><th scope="col">Setting</th><th scope="col">What it changes</th></tr></thead>
          <tbody>
            <tr><th scope="row"><label for="cx-vocal-distance">Source–receiver distance</label></th><td><output id="cx-vocal-distance-value">35 m</output><input id="cx-vocal-distance" type="range" min="5" max="100" step="5" value="35"></td><td>Free-field level loss and direct-arrival delay at 343 m/s.</td></tr>
            <tr><th scope="row"><label for="cx-vocal-reflectivity">Boundary reflectivity</label></th><td><output id="cx-vocal-reflectivity-value">100%</output><input id="cx-vocal-reflectivity" type="range" min="0" max="100" step="5" value="100"></td><td>Scales energy returned by modelled reflecting paths. Zero removes those paths.</td></tr>
            <tr><th scope="row"><label for="cx-vocal-absorption">Medium absorption</label></th><td><output id="cx-vocal-absorption-value">100%</output><input id="cx-vocal-absorption" type="range" min="0" max="200" step="5" value="100"></td><td>Scales the environment's frequency-dependent attenuation heuristic.</td></tr>
          </tbody>
        </table>
      </section>
        <section class="cx-vocal-behaviour" aria-labelledby="cx-vocal-behaviour-title">
        <div class="cx-vocal-groove-head"><div><span class="cx-vocal-kicker">VOCAL BEHAVIOUR</span><h3 id="cx-vocal-behaviour-title">Give the organism a <em>voice.</em></h3></div><p>Choose how the call is produced and organised in time. These are acoustic behaviours—not musical patterns. The evolving Lenia field determines event activation, energy, spectral character and changing pitch.</p></div>
        <div class="cx-vocal-groove-console">
          <table class="cx-parameter-table" aria-label="Vocal behaviour parameters">
            <thead><tr><th scope="col">Parameter</th><th scope="col">Setting</th><th scope="col">What it controls</th></tr></thead>
            <tbody>
              <tr><th scope="row"><label for="cx-vocal-behaviour">Call behaviour</label></th><td><select id="cx-vocal-behaviour"><option value="isolated">Isolated call</option><option value="pulse-train" selected>Repeated pulse train</option><option value="trill">Rapid tremulation / trill</option><option value="click-train">Click sequence</option><option value="irregular-burst">Irregular burst call</option><option value="sustained">Sustained vocalisation</option></select></td><td>Temporal organisation of the emitted call.</td></tr>
              <tr><th scope="row"><label for="cx-vocal-mechanism">Source mechanism</label></th><td><select id="cx-vocal-mechanism"><option value="compound" selected>Compound source</option><option value="oscillatory">Oscillatory / harmonic</option><option value="turbulent">Turbulent airflow</option><option value="impulsive">Impulsive / click-like</option><option value="nonlinear">Nonlinear / rough oscillator</option></select></td><td>Abstract acoustic mechanism used to produce the source waveform.</td></tr>
              <tr><th scope="row"><label for="cx-vocal-pulse-rate">Pulse rate</label></th><td><output id="cx-vocal-pulse-rate-value">8 events/s</output><input id="cx-vocal-pulse-rate" type="range" min="1" max="32" step="1" value="8"></td><td>Nominal event rate; field dynamics and timing irregularity alter realised events.</td></tr>
              <tr><th scope="row"><label for="cx-vocal-irregularity">Timing irregularity</label></th><td><output id="cx-vocal-irregularity-value">28%</output><input id="cx-vocal-irregularity" type="range" min="0" max="100" step="1" value="28"></td><td>Variation in the intervals between successive events.</td></tr>
              <tr><th scope="row"><label for="cx-vocal-event-count">Event count</label></th><td><output id="cx-vocal-event-count-value">5</output><input id="cx-vocal-event-count" type="range" min="1" max="12" step="1" value="5"></td><td>Requested number of events in a call group.</td></tr>
              <tr><th scope="row"><label for="cx-vocal-frequency">Source fundamental</label></th><td><output id="cx-vocal-frequency-value">420 Hz</output><input id="cx-vocal-frequency" type="range" min="180" max="720" step="10" value="420"></td><td>Base frequency anchor for the source. Lenia-driven centroid movement modulates the realised pitch.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cx-vocal-groove-foot"><span>CALL MORPHOLOGY · EVENT TIMING · SOURCE MECHANISM</span><span>Regenerate to evolve a new field and call.</span></div>
      </section>
      <div class="cx-vocal-controls">
        <div class="cx-vocal-actions"><button type="button" class="cx-vocal-button primary" id="cx-vocal-play-source">▶ Hear the emitted call</button><button type="button" class="cx-vocal-button" id="cx-vocal-play-received">▶ Hear the received call</button><button type="button" class="cx-vocal-button quiet" id="cx-vocal-regenerate">Regenerate source ↻</button></div>
        <p class="cx-vocal-status" id="cx-vocal-status" role="status" aria-live="polite">The source is ready. Choose a world and listen.</p>
      </div>
    </div>

    <section class="cx-vocal-identity" aria-labelledby="cx-vocal-identity-title">
      <div class="cx-vocal-identity-head">
        <div><span class="cx-vocal-kicker">VOCALISATION IDENTITY · SOURCE TRANSCRIPTION</span><h2 id="cx-vocal-identity-title">What, precisely,<br><em>is being vocalised?</em></h2></div>
        <p>The spectrogram shows where energy occurs. This instrument goes one step further: it writes down the structure used to synthesise the call, so its pitch, harmonic body, modulation and envelope can be read as well as heard.</p>
      </div>
      <div class="cx-vocal-identity-grid">
        <div class="cx-vocal-identity-score">
          <span class="cx-vocal-kicker">SYMBOLIC SOURCE SCORE</span>
          <pre id="cx-vocal-notation" aria-live="polite">CALL{F0:420Hz; HARM:[1×, 2×, 3×, 4×]; VIB:5.1Hz ±1.2%; ENV:55ms attack / 420ms release; AIR:1.73kHz + 2.31kHz}</pre>
          <p id="cx-vocal-identity-summary" aria-live="polite">An abstract, field-coupled vocalisation assembled from source mechanisms and temporal behaviours. Its structure changes with the selected call morphology and Lenia field.</p>
          <p class="cx-vocal-identity-caveat">This is a transcription of the current procedural generator—not IPA, speech recognition, a decoded message or a claim about what a real organism intends.</p>
        </div>
        <div class="cx-vocal-identity-spectrum">
          <span class="cx-vocal-kicker">SOURCE COMPONENT PROFILE</span>
          <canvas id="cx-vocal-identity-canvas" width="640" height="210" role="img" aria-label="Relative strengths of four field-derived source components"></canvas>
          <div class="cx-vocal-identity-key"><span><i></i> Fundamental</span><span><i></i> Upper harmonics</span></div>
        </div>
      </div>
      <div class="cx-lenia-instrument" aria-labelledby="cx-lenia-instrument-title">
        <div class="cx-lenia-instrument-head"><div><span class="cx-vocal-kicker">THE GENERATIVE MECHANISM</span><h3 id="cx-lenia-instrument-title">Shape the field. Shape the call.</h3></div><p>These are live parameters of the cellular automaton—not post-processing effects. Change one, evolve the field again, and the new field drives the source waveform and spectrogram.</p></div>
        <div class="cx-lenia-controls">
          <table class="cx-parameter-table" aria-label="Lenia field parameters">
            <thead><tr><th scope="col">Parameter</th><th scope="col">Setting</th><th scope="col">What it controls</th></tr></thead>
            <tbody>
              <tr><th scope="row"><label for="cx-lenia-kernel">Kernel profile</label></th><td><select id="cx-lenia-kernel"><option value="ring" selected>Annular / ring</option><option value="gaussian">Gaussian / centre-weighted</option><option value="disk">Uniform / disk</option></select></td><td>How neighbouring cells contribute to local perception.</td></tr>
              <tr><th scope="row"><label for="cx-lenia-radius">Kernel radius</label></th><td><output id="cx-lenia-radius-value">3.2</output><input id="cx-lenia-radius" type="range" min="2" max="6" step="0.1" value="3.2"></td><td>Spatial reach of the neighbourhood kernel, in cells.</td></tr>
              <tr><th scope="row"><label for="cx-lenia-centre">Growth centre</label></th><td><output id="cx-lenia-centre-value">0.180</output><input id="cx-lenia-centre" type="range" min="0.05" max="0.35" step="0.005" value="0.18"></td><td>Local perception at which the growth response is maximal.</td></tr>
              <tr><th scope="row"><label for="cx-lenia-width">Growth width</label></th><td><output id="cx-lenia-width-value">0.065</output><input id="cx-lenia-width" type="range" min="0.02" max="0.15" step="0.005" value="0.065"></td><td>Width of the bell-shaped growth response; smaller values make it more selective.</td></tr>
              <tr><th scope="row"><label for="cx-lenia-step">Time step</label></th><td><output id="cx-lenia-step-value">0.120</output><input id="cx-lenia-step" type="range" min="0.02" max="0.2" step="0.005" value="0.12"></td><td>Update increment per simulated frame; larger steps change the field more aggressively.</td></tr>
              <tr><th scope="row"><label for="cx-lenia-seed">Reproducible seed</label></th><td><output id="cx-lenia-seed-value">20261215</output><input id="cx-lenia-seed" type="number" min="1" max="2147483646" step="1" value="20261215"></td><td>Same seed and parameters reproduce the same field and audio.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cx-lenia-actions"><button type="button" class="cx-vocal-button primary" id="cx-lenia-new-seed">New seed · evolve another field</button><span>Or retain the seed and adjust parameters to isolate their effects.</span></div>
      </div>
      <div class="cx-vocal-field-panel"><span class="cx-vocal-kicker">MORPHODYNAMIC SOURCE · SPACE–TIME FIELD</span><canvas id="cx-vocal-field" width="640" height="180" role="img" aria-label="Space-time visualisation of the evolving Lenia-inspired source field"></canvas><p>Horizontal: simulated time. Vertical: a sampled transect through the evolving field. Brighter regions indicate greater local activity. The field drives the emitted call: mean activity gates vocal energy; activity changes excite event onsets; centroid movement modulates frequency; spatial variance contributes roughness; and activity in four spatial sectors shapes relative source components. This is an exploratory sonification, not a validated vocal-organ model.</p></div>
      <div class="cx-vocal-gesture-line" aria-label="Vocal event sequence">
        <span><b>01</b> ONSET · 55 ms</span><span><b>02</b> EVENT BODY · variable</span><span><b>03</b> FIELD MODULATION · dynamic</span><span><b>04</b> CALL RELEASE · variable</span>
      </div>
    </section>

    <div class="cx-vocal-comparison">
      <div class="cx-vocal-comparison-head"><div><span class="cx-vocal-kicker">THE RECEIVED SIGNAL</span><h2>See what the world changed.</h2></div><p>The emitted signal stays fixed while the selected environment transforms it. Compare the two spectrograms: brighter regions indicate stronger energy at that frequency and time.</p></div>
      <div class="cx-vocal-signal-grid">
        <article class="cx-vocal-signal-card"><div class="cx-vocal-signal-title"><span>01 / SOURCE</span><strong>What was emitted</strong></div><canvas id="cx-vocal-source-spec" width="640" height="210" role="img" aria-label="Spectrogram of the emitted vocalisation"></canvas><div class="cx-vocal-signal-foot"><span>TIME · <span id="cx-vocal-received-time">—</span></span><span>FREQUENCY ↑</span></div></article>
        <article class="cx-vocal-signal-card received"><div class="cx-vocal-signal-title"><span>02 / RECEIVER</span><strong id="cx-vocal-received-label">After the cavern</strong></div><canvas id="cx-vocal-received-spec" width="640" height="210" role="img" aria-label="Spectrogram of the vocalisation after environmental propagation"></canvas><div class="cx-vocal-signal-foot"><span>TIME →</span><span>FREQUENCY ↑</span></div></article>
      </div>
      <section class="cx-vocal-ir-panel" aria-labelledby="cx-vocal-ir-title">
        <div><span class="cx-vocal-kicker">ENVIRONMENTAL RESPONSE</span><h3 id="cx-vocal-ir-title">The world’s acoustic fingerprint.</h3><p>This is the model’s response to a unit impulse. In the cavern, delayed arrivals are calculated from first-order reflections off four explicit chamber walls. The vertical scale is relative to the strongest response sample.</p></div>
        <canvas id="cx-vocal-ir" width="640" height="170" role="img" aria-label="Computed impulse response of the selected propagation model, shown in decibels relative to its strongest sample"></canvas>
        <p class="cx-vocal-path-summary" id="cx-vocal-path-summary" aria-live="polite">Calculating geometric reflection paths…</p>
      </section>
      <div class="cx-vocal-metrics" aria-live="polite">
        <div><span>Received energy</span><strong id="cx-vocal-level">—</strong><small>Integrated energy relative to source</small></div>
        <div><span>Signal duration</span><strong id="cx-vocal-duration">—</strong><small>Including travel time and reflections</small></div>
        <div><span>High-frequency energy</span><strong id="cx-vocal-high">—</strong><small>Energy above 1.5 kHz vs source</small></div>
        <div><span>Modelled echo tail</span><strong id="cx-vocal-tail">—</strong><small>Approximate delay span</small></div>
        <div><span>Travel time</span><strong id="cx-vocal-arrival">—</strong><small>Assumed sound speed: 343 m/s</small></div>
      </div>
      <p class="cx-vocal-interpretation" id="cx-vocal-interpretation">Select an environment to inspect its effect on the call.</p>
      <details class="cx-vocal-model-notes">
        <summary>How this propagation model works</summary>
        <p>In the cavern, the direct path and four first-order specular reflections are derived from a two-dimensional rectangular chamber using the image-source method. Mirrored source positions give the reflected path lengths; excess path length determines each arrival delay. Each reflected path is weighted by a boundary pressure-reflection coefficient and path-length spreading, then filtered according to its travel distance. The impulse-response display is generated from those same path delays, gains and one-pole low-pass filters. Its cutoff decreases with path length according to an environment-specific heuristic, making frequency loss depend on both distance and the selected world. The boundary-reflectivity control scales reflected-path gains independently of the medium-absorption control, which scales the frequency-loss heuristic.</p>
        <p>Amplitude spreading follows a free-field 1/r relationship relative to a one-metre reference. The cavern is a 120 m × 30 m two-dimensional rectangular chamber; the source sits 10 m from the west wall and on the centreline, while the receiver moves along that centreline. The four first-order image sources represent one reflection from each wall. The forest still uses short delayed paths as a scattering proxy; the open expanse has no added reflections. Travel time assumes air at approximately 20 °C (343 m/s).</p>
        <p><strong>Model boundary:</strong> the cavern’s first-order arrival geometry is analytically derived for this idealised 2-D rectangle, but the model omits higher-order reflections, diffraction, modal behaviour, frequency-dependent wall impedance and 3-D geometry. Its single reflection coefficient and absorption filter are illustrative, not measured material data. The forest remains heuristic. This is not a calibrated room impulse response, sound-pressure-level calculation or full acoustic wave simulation. The high-frequency figure is the received-to-emitted energy ratio above a 1.5 kHz high-pass boundary.</p>
      </details>
    </div>
  </section>

  <section class="cx-vocal-world-gallery">
    <div class="cx-vocal-section-head"><div><span class="cx-vocal-kicker">THREE ENVIRONMENTS · THREE ACOUSTIC STORIES</span><h2>The world is part<br><em>of the instrument.</em></h2></div><p>These simplified worlds isolate distinct propagation behaviours. They are experimental models, not complete reconstructions of real habitats.</p></div>
    <div class="cx-vocal-gallery-grid">
      <article><div class="cx-vocal-gallery-art cavern-art"><span>01</span><i></i></div><h3>The resonant cavern</h3><p>Hard boundaries return sound. Delayed copies overlap, adding echoes and a lingering reverberant tail.</p><small>REFLECTION · DELAY · REVERBERATION</small></article>
      <article><div class="cx-vocal-gallery-art forest-art"><span>02</span><i></i></div><h3>The living forest</h3><p>Absorptive foliage and irregular obstructions reduce energy, especially in the higher-frequency components of this model.</p><small>ABSORPTION · FILTERING · SCATTERING PROXY</small></article>
      <article><div class="cx-vocal-gallery-art plain-art"><span>03</span><i></i></div><h3>The open expanse</h3><p>With few nearby reflecting boundaries, the call travels without a strong reverberant tail. Distance still reduces its level.</p><small>SPREADING · DISTANCE · LOW REVERBERATION</small></article>
    </div>
  </section>

  <section class="cx-vocal-method">
    <div><span class="cx-vocal-kicker">HOW THIS MODEL WORKS</span><h2>A transparent<br><em>first approximation.</em></h2></div>
    <div class="cx-vocal-method-copy">
      <p>The emitted call is generated by a Lenia-inspired continuous cellular automaton. A ring-shaped convolution kernel measures local field activity; a nonlinear growth function updates the field over time. Field activity and spatial distribution modulate the synthetic source. The generated recording is then held fixed while environments are compared.</p>
      <p>Each environment applies a different sample-level transformation: distance-dependent gain, frequency-dependent filtering and delayed reflections. The received waveform and spectrogram are computed from that transformed signal—not painted onto the display.</p>
      <div class="cx-vocal-equation"><span>RECEIVED SIGNAL</span><strong>y(t) = x(t) * h(t)</strong><small>A useful linear, time-invariant model: source convolved with an environmental impulse response.</small></div>
      <p class="cx-vocal-caveat"><strong>Scientific boundary.</strong> This is an interactive approximation, not a full solution of the acoustic wave equation. The forest's absorption and the cavern's echoes are deliberately simplified. Travel time assumes air at approximately 20 °C (343 m/s), and distance loss uses a simplified amplitude law. The visual wavefronts are schematic; the audio transformations and displayed spectrograms are computed from the generated samples.</p>
    </div>
  </section>
  <footer class="cx-vocal-footer"><span>COMPUTATIONAL XENOBIOLOGY · CX-ENV / CX-LIF / CX-EXP / CX-MOD</span><a href="../../library/vocalisation-simulation/">Explore the research behind the laboratory ↗</a></footer>
</div>
