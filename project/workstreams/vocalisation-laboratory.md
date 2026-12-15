---
id: WS-VOC
title: Vocalisation laboratory
status: in-progress
lead: unassigned
---

# Vocalisation laboratory

## Purpose

Develop a substantial, interactive CX laboratory for investigating how biological sound is produced, transformed by an environment and received by another organism.

The laboratory's central question is:

> What does an organism sound like in a particular world, to a receiver listening from a particular place?

The environment must be a causal part of the experiment, not a decorative backdrop or a preset audio effect. Visitors must be able to hold the source constant while changing the environment, then hold the environment constant while changing the source. The resulting audio and scientific displays must make those interventions legible.

## Research rationale

Vocalisation connects several CX research domains:

- organism morphology and sound-producing mechanisms;
- control, actuation and biological energy expenditure;
- environmental composition, geometry and material properties;
- wave propagation, reflection, absorption and scattering;
- sensory physiology, signal detection and communication;
- adaptation and evolutionary trade-offs.

This workstream should build upon the literature synthesis in [Simulating Animal Vocalisation](../../docs/library/vocalisation-simulation.md), while treating the laboratory as an experimental system rather than a visual summary of that literature.

## Experience and design principles

1. **Causal legibility:** every audible transformation should be traceable to a source parameter, environmental property or receiver condition.
2. **Controlled comparison:** support repeatable A/B experiments in which one factor changes at a time.
3. **Source–environment–receiver separation:** biological production, propagation and reception are distinct model layers with explicit interfaces.
4. **Scientific honesty:** distinguish measured, analytically derived, physically informed and heuristic effects. Never imply that a visually persuasive effect is a validated physical simulation.
5. **Progressive disclosure:** offer immediate, approachable experiments first; expose advanced parameters and model assumptions on demand.
6. **Accessible exploration:** provide clear controls, keyboard access, explanatory text and visual representations that do not depend on hearing alone.
7. **Reproducibility:** record experiment parameters, model versions, assumptions and relevant outputs so configurations can be repeated and compared.

## Visitor experience

The page should be a large, visually rich, dedicated laboratory rather than a small embedded demonstration. It should combine an immersive acoustic world with scientific instruments and guided experiments.

### Four linked stages

1. **Organism — source production**
   - Select a sound-producing mechanism and organism morphology.
   - Expose meaningful parameters such as geometry, tension, airflow, pressure, actuation and control gestures.
2. **Vocalisation — signal characteristics**
   - Control pitch, timbre, duration, modulation, rhythm, harmonic structure and complexity.
   - Display the emitted waveform and spectrogram.
3. **Environment — propagation**
   - Select or construct an environment with configurable atmosphere, medium, geometry, obstacles and surface materials.
   - Visualise propagation, reflections, occlusion and energy loss where supported by the active model.
4. **Receiver — reception**
   - Move the receiver and vary its sensitivity and relevant sensory characteristics.
   - Display the received waveform and spectrogram, signal level, frequency response and detection outcomes.

The same source must be replayable in different environments without silently changing its generated signal. Conversely, the same environment must be used to compare different source mechanisms.

### Environment gallery

Provide visually distinct starting environments:

- **Resonant cavern:** reflective boundaries, echoes and room modes.
- **Living forest:** foliage obstruction, scattering and frequency-dependent absorption.
- **Open expanse:** distance propagation with limited geometric reverberation.
- **Pelagic world:** underwater propagation with appropriate medium properties.
- **Echoing ravine:** reflections, occlusion and directional paths.
- **Custom atmosphere:** user-defined pressure, temperature, humidity and gas composition.

Presets are controlled experimental starting points, not claims of complete ecological realism. Each preset must disclose which properties are modelled and which are simplified.

### Guided experiments

1. **The architecture of an echo:** compare chamber geometries and investigate reflection delay, resonance and reverberation.
2. **The disappearing frequencies:** propagate a broadband signal through increasingly absorptive or obstructive environments.
3. **A different medium:** compare air and water, including propagation speed and absorption.
4. **Calling across a world:** vary source–receiver distance and investigate energy, frequency and detectability trade-offs.
5. **Evolutionary acoustics:** compare alternative vocal organs in the same environment.
6. **Can the receiver understand?:** add background noise and receiver limitations to distinguish signal generation, detection and discrimination.

Each experiment should state its question, baseline, manipulated variables, observable outputs, limitations and interpretation.

## Scientific and computational architecture

Use a modular browser implementation that separates source generation, world description, propagation, reception, audio rendering and scientific visualisation.

### Biological source models

Implement a small number of interpretable production mechanisms first:

- oscillating membrane or vocal-fold-like source;
- whistle or resonant-cavity source;
- pulsed airflow source.

Design extension points for paired sources, percussive structures, broadband turbulent sources and other mechanisms. Avoid a mammal-centric assumption that all organisms use a larynx. Source controls should correspond to meaningful model parameters rather than arbitrary 'alienness' sliders.

### Environmental propagation

The propagation layer transforms the emitted signal according to the environment and source–receiver relationship. Candidate effects include:

- geometric spreading and distance attenuation;
- frequency-dependent atmospheric or medium absorption;
- boundary reflection and reverberation;
- scattering from irregular surfaces;
- diffraction or diffraction approximations around obstacles;
- occlusion;
- resonances associated with environmental geometry;
- Doppler effects for moving sources or receivers;
- environmental background noise.

For a linear, time-invariant path, the conceptual relation is:

\[
y(t) = x(t) * h(t)
\]

where \(x(t)\) is the emitted signal, \(h(t)\) is the environment's impulse response and \(y(t)\) is the received signal. Moving sources, receivers or changing environments require time-varying propagation rather than an assumed fixed response.

The implementation should expose model boundaries. A convolution-based reverberation model, a ray approximation and a full wave-equation solver are not interchangeable levels of fidelity.

### Receiver models

Begin with signal-level and frequency-dependent sensitivity models. Add detection thresholds, masking by noise and discrimination tasks. More detailed auditory physiology should be introduced only when its assumptions and evidence base are specified.

### Recommended implementation stack

- **Three.js:** 3D environment, organism placement, receiver placement and acoustic visualisation.
- **Web Audio API:** audio graph, filtering, convolution and spatial audio.
- **AudioWorklet:** custom source generation and processing without tying real-time audio to the main UI thread.
- **Custom procedural source models:** interpretable biological generators owned by CX.
- **Tone.js:** optional scheduling and prototyping aid, not the core physical model.
- **WaveSongs and soundgen:** scientific references for motor-gesture and parametric vocalisation synthesis, not assumed browser runtime dependencies.
- **CHIMERA:** an implementation reference for physical-model synthesis and browser audio architecture, with its human-airway focus treated as a limitation rather than a general solution.

External libraries must be reviewed for licence, maintenance, browser compatibility, performance and suitability before adoption. Keep the simulation core modular so that a dependency can be replaced without redesigning the scientific model.

## Scientific visualisation

The visual scene must be driven by the same experiment state as the audio engine. It should show:

- organism and source location;
- source-to-receiver geometry;
- wavefront or propagation representation appropriate to the active model;
- obstacles and reflecting/absorbing surfaces;
- receiver position;
- source and received waveforms;
- source and received spectrograms side by side;
- frequency response and impulse response where available;
- sound level, attenuation and reverberation metrics where valid.

The source-versus-received spectrogram comparison is a primary instrument: visitors should be able to see which components are attenuated, reinforced, delayed or dispersed.

Visual wavefronts must not imply a solved acoustic field when they are only schematic or ray-based. Label visual and physical fidelity accordingly.

## Fidelity tiers and validation

The laboratory should explicitly distinguish:

1. **Interactive approximation:** responsive models for exploratory learning.
2. **Physically informed simulation:** frequency-dependent propagation, material responses, reflections and more detailed geometry.
3. **Research-grade modelling:** documented and validated models, convergence or sensitivity tests where applicable, and comparison with analytical solutions or measured impulse responses.

Validation should be designed per effect and model. Candidate tests include:

- free-field distance attenuation against the selected analytical assumptions;
- propagation delay against known path length and medium sound speed;
- filter response against known frequency-dependent attenuation;
- reverberation against reference impulse responses or analytical room cases;
- reflection timing against controlled geometries;
- energy behaviour and numerical stability under parameter changes;
- browser/device performance and audio continuity under representative workloads.

Every reported metric must state its definition, units, assumptions and validity range. Do not report reverberation time or sound pressure level unless the model supports a defensible calculation.

## Delivery plan

### Phase 1 — Laboratory experience and visual foundation

- Create a dedicated, full-page laboratory entry in the CX site.
- Establish the visual language, responsive layout and accessible control patterns.
- Build the environment gallery and four-stage source–signal–environment–receiver narrative.
- Define a shared, serialisable experiment state.

**Exit criteria:** the page is cohesive and usable on desktop and mobile; controls and model state are clearly separated; the visitor understands the causal experiment.

### Phase 2 — Procedural vocalisation sources

- Implement oscillating, whistle/resonator and pulsed source generators.
- Expose interpretable source parameters.
- Generate audio procedurally, without relying on prerecorded calls.
- Add waveform and spectrogram inspection for the emitted signal.

**Exit criteria:** repeatable source configurations produce repeatable signals; source parameters have documented meanings and ranges.

### Phase 3 — Environmental audio engine

- Implement a baseline propagation path and distance attenuation.
- Add frequency-dependent filtering and convolution-based reverberation.
- Add environment-specific parameter sets for at least three contrasting environments.
- Preserve the emitted source while changing only environmental parameters.

**Exit criteria:** the same emitted signal yields measurably different received signals across environments; controlled comparisons and automated tests verify the differences.

### Phase 4 — Coupled acoustic visualisation

- Render source, receiver, obstacles and environment geometry.
- Visualise propagation using a method consistent with the active model.
- Couple scene state, audio state and measurements.
- Display source and received spectrograms together.

**Exit criteria:** every visible experimental change is synchronised with the audio and measurement outputs; no purely decorative effect is presented as a computed result.

### Phase 5 — Environment editor and guided experiments

- Add editable geometry, materials and atmospheric parameters.
- Implement the six guided experiments.
- Provide baseline reset, repeat, A/B comparison and experiment notes.
- Explain assumptions and simplifications in context.

**Exit criteria:** a visitor can complete each experiment without external instructions and can identify which variable caused the observed change.

### Phase 6 — Receiver and communication

- Add receiver sensitivity and detection thresholds.
- Introduce background noise and masking.
- Implement detection and discrimination experiments.
- Extend to two organisms and a closed communication loop.

**Exit criteria:** the laboratory distinguishes signal production, propagation, detection and discrimination, and can demonstrate cases where a produced signal fails to reach or be recognised by a receiver.

### Phase 7 — Reproducibility and research-grade extensions

- Save, export and restore experiment configurations.
- Record model versions, parameters and fidelity tier.
- Add reference cases and validation reports.
- Evaluate higher-fidelity propagation methods and optional offline computation.

**Exit criteria:** experiments can be independently repeated, compared and audited; model limitations and validation evidence are documented.

## First milestone: one complete causal experiment

The first implementation milestone should be deliberately narrow:

> Generate one procedural vocalisation and play that exact source in three contrasting environments, with the propagation scene and source-versus-received spectrograms updating together.

The initial environments should be a reflective cavern, an absorptive/obstructed forest and an open environment. The experiment must make it possible to hold the source constant, switch environments, compare the received audio and inspect the measured differences.

This is the acceptance anchor for the entire workstream. Do not expand into a large catalogue of source models or elaborate world editing before this end-to-end causal experiment works convincingly.

## Risks and controls

| Risk | Control |
|---|---|
| Attractive visuals imply unsupported physical accuracy | Label fidelity and distinguish schematic visualisation from computed results. |
| Browser performance limits high-fidelity simulation | Use progressive fidelity tiers, bounded scene complexity and optional offline computation. |
| Audio and visual state diverge | Use one canonical experiment state and test synchronisation. |
| Source models become biologically superficial | Keep parameters interpretable and document the mechanism each generator represents. |
| Environment presets become arbitrary effects | Tie each effect to an explicit environmental property and model. |
| Scope expands before the core works | Make the three-environment causal experiment the first milestone gate. |
| External dependencies constrain the project | Review licences and maintenance; isolate dependencies behind replaceable interfaces. |

## Expected outputs

- A public-facing CX Vocalisation Laboratory.
- A modular procedural vocalisation and propagation engine.
- Reproducible experiment configurations.
- Guided investigations and explanatory material.
- Validation cases, model documentation and limitations.
- Research datasets and potential publications arising from validated experiments.

## Relationship to CX programmes

This workstream contributes primarily to:

- **CX-ENV:** environmental dynamics and propagation.
- **CX-LIF:** organism morphology, physiology and communication.
- **CX-EXP:** interactive scientific exploration.
- **CX-MOD:** source, propagation and receiver models.
- **CX-DAT:** reproducible experiment configurations and outputs.

It is an integrated research demonstration, not a claim that all hypothetical organisms or environments can already be modelled with validated physical fidelity.

## Milestone 2 — impulse-response instrument

Implemented and deployed as an instrument for the existing propagation network. The laboratory now computes and displays the discrete impulse response implied by the exact same path delays, gains and one-pole filters used to transform the source call. The plot uses a decibel scale relative to its strongest sample and updates with environment, distance, reflectivity and absorption. Automated smoke tests verify a non-zero direct arrival and that changing the environment changes the impulse response.

**Interpretation boundary:** this is an impulse response of the current simplified digital path network. It is not yet derived from explicit reflecting-surface geometry, nor validated against measured room responses. It makes the current model inspectable; it does not upgrade the physical fidelity of its heuristic path definitions.

## Milestone 3 — geometry-derived first-order cavern reflections

Implemented in the current increment. The cavern now uses a 120 m × 30 m two-dimensional rectangular chamber. The source is fixed 10 m from the west wall on the centreline; the receiver moves along that centreline according to the source–receiver distance control. Four mirrored source positions generate the first-order west, east, south and north wall reflection paths. Their Euclidean path lengths determine excess delays; a documented illustrative pressure-reflection coefficient and path-length spreading determine gains. The same paths drive the received audio, impulse response, on-page path summary and the chamber schematic, which now draws the four computed reflection routes.

Automated checks cover the expected west-wall path length, the symmetry of north/south paths, the four wall identities and the presence of the direct path. Zero reflectivity removes the reflected paths. The forest's short delayed paths remain an explicitly labelled scattering approximation; the open expanse remains reflection-free.

**Interpretation boundary:** this is analytical first-order image-source geometry for an idealised 2-D rectangle, not a complete room-acoustics solver. It omits higher-order reflections, diffraction, modal behaviour, 3-D geometry and frequency-dependent surface impedance. The single wall coefficient and absorption filter remain illustrative.

## Next milestone — material and frequency-dependent boundaries

- Replace the single illustrative wall coefficient with per-surface material parameters.
- Define frequency-dependent absorption and reflection consistently, avoiding double-counting energy loss.
- Add user-selectable chamber dimensions and source/receiver positions while enforcing valid in-room coordinates.
- Validate energy partition and reflection gains against simple analytical limiting cases.
- Consider second-order image sources only after first-order behaviour and material semantics are stable.

## Status

In progress. **Milestone 1 — the controlled three-world experiment — is implemented and deployed.** A deterministic procedural harmonic call is held constant while the same source is propagated through a reflective cavern, absorptive forest and open expanse. The page couples an animated schematic scene with computed source/received spectrograms, travel-time and signal-duration measurements, integrated-energy comparison and a high-frequency energy ratio. The propagation model sums a direct path and discrete reflected paths; each path has its own delay, reflection gain, path-length spreading and one-pole low-pass filter. Its cutoff decays with path length according to an environment-specific heuristic. Free-field amplitude spreading follows 1/r relative to a one-metre reference, and travel time uses 343 m/s for air near 20 °C. Visitors can independently vary boundary reflectivity and medium absorption. The page exposes these assumptions and disclaims calibrated absorption coefficients, sound-pressure levels and full wave simulation. A Node-based browser-DOM smoke test covers environment changes, received-buffer differences, travel-time updates, reflected-tail removal, absorption scaling and the high-frequency energy comparison. The strict Pages workflow passed build, scientific validation, the smoke test and deployment (run 49456670696). Subsequent work should improve the physical model and expand the organism/source and receiver systems.


## Milestone — vocalisation identity and symbolic source score

The laboratory now exposes a source-identity instrument alongside its waveform and spectrogram. It renders the generator's four-part harmonic fingerprint and emits a compact symbolic score containing the selected fundamental, relative harmonic amplitudes, vibrato rate/depth, onset/release timing and the two high-frequency components mixed into the source. The score and explanatory text update when the source is regenerated or its fundamental changes; environmental selection leaves the source transcription unchanged.

**Interpretation boundary:** this is a transparent transcription of the procedural synthesis recipe, not inferred phonetic content, IPA, speech recognition or semantic decoding. The current source is a synthetic voiced-like tonal call, not a model of a particular animal vocal organ. A later source-model milestone can add gesture-level and phonetic-like encodings when those structures are actually represented by the generator.


## Corrective milestone — non-identical regenerated calls

The original source generator was entirely deterministic: every press of Regenerate reconstructed the same waveform. It now draws a fresh vocal-gesture profile on each regeneration while retaining the frequency slider as the nominal fundamental. Varied dimensions include pitch glide, vibrato rate/depth, upper-harmonic amplitudes, onset/release timing and the two breath-like spectral components. The symbolic score and harmonic fingerprint are transcribed from that exact profile. The selected source buffer remains fixed when switching propagation environments, preserving controlled comparisons. Tests now assert that regeneration changes both the sample buffer and symbolic score.


## Milestone — Lenia-inspired morphodynamic vocal source

The source generator now includes a two-dimensional continuous cellular-automaton field inspired by Lenia. A normalised ring-shaped neighbourhood kernel computes local perception; a bell-shaped growth function updates a toroidal 28 × 28 field over 288 time slices. The evolving field's activity and spatial distribution modulate the generated call's amplitude, pitch contour and harmonic balance. A space–time transect visualisation and symbolic score expose the model's parameters. Regeneration uses a new seed; environmental comparisons continue to hold the generated source buffer fixed.

**Interpretation boundary:** this is a Lenia-inspired generative sound model, not a validated simulation of vocal tissue, a specific animal organ or a complete Lenia organism. Its field-to-acoustics mapping is an exploratory coupling chosen for audible, inspectable variation. The next step is to expose growth/kernel parameters and compare distinct dynamical regimes, then evaluate richer field-to-sound mappings.


## Milestone — direct Lenia parameter instrument

The laboratory now exposes the parameters that drive the field solver: kernel profile (annular, Gaussian or uniform disk), kernel radius, growth-function centre and width, update time step, and deterministic seed. Parameter changes re-evolve the cellular automaton and regenerate the source waveform; the same source is then held fixed across environmental comparisons. A seed can be retained while changing one parameter to isolate its effect, or changed to explore a different initial condition. The source score reports the active values and the explanatory text describes the current field-to-sound mapping. The kernel profiles are alternative neighbourhood weightings, not claims that each produces a named or biologically meaningful dynamical regime. Mean activity shapes amplitude, field centroid shapes pitch contour, and spatial-sector activity plus field variance shape harmonic balance and roughness. Same seed plus same parameters is deterministic and tested.


## Milestone — rhythmic Lenia musical instrument

The Lenia-inspired source now feeds a two-bar musical phrase rather than a continuously sustained tonal bed. The evolving field supplies melodic material and timbral movement; a procedural groove layer adds four selectable rhythmic grammars (heartbeat, broken beat, shuffle and glitch), tempo, swing, beat density and a motif-repetition control. The motif is derived from field activity and spatial centroid; the second bar can echo or diverge from the first according to the rhyme/repetition control. Percussive kick, snare and hat events are synthesised procedurally and mixed with field-derived pitched notes. The musical controls are deliberately prominent and use plain musical language, while the lower-level kernel and growth controls remain available for deeper experiments. The generated phrase is held fixed across environmental comparisons.

**Interpretation boundary:** rhythm and melodic phrasing are an artistic sonification layer, not properties of Lenia itself and not a biological vocalisation model. The field determines melodic and timbral material; the sequencer imposes metre and groove. This distinction is explicit in the interface.
