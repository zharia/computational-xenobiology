# Locomotion model workbench: interactive prototypes

**Status:** Experimental research interface, v0.1. These demonstrations are deliberately small, inspectable models. They are not validated organism simulators.

The laboratory investigates a common question through different physical descriptions:

> How can an embodied system produce controlled displacement by exchanging momentum with its environment?

The answer depends on the medium. The laboratory therefore shares a description and comparison protocol, not a universal physics engine.

## First comparative experiments

<div class="cx-lab" id="cx-locomotion-lab">
  <p class="cx-lab-intro">Change the parameters, run each model, and compare what the model actually computes. Each panel states its abstraction and its omissions.</p>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-terrestrial-title">
    <div class="cx-lab-heading"><span>01 / SUBSTRATE</span><h2 id="cx-lab-terrestrial-title">Spring-loaded runner (SLIP)</h2></div>
    <p>Two controllers drive the same point-mass SLIP plant from identical initial conditions (the initial-speed slider takes effect on reset). The CPG-inspired controller varies touchdown angle periodically; the state-feedback controller adjusts touchdown angle from body-height error and vertical velocity. Both receive the same disturbance. Compare the trajectories, liftoffs and failure behaviour.</p>
    <canvas id="cx-lab-walk" width="720" height="260" role="img" aria-label="Side-by-side comparison of CPG-inspired and state-feedback controlled spring-loaded runners"></canvas>
    <div class="cx-lab-controls">
      <label>Leg stiffness <output id="cx-slip-stiffness-value">260</output><input id="cx-slip-stiffness" type="range" min="80" max="420" step="5" value="260"></label>
      <label>Initial forward speed <output id="cx-slip-speed-value">3.4</output><input id="cx-slip-speed" type="range" min="1.5" max="5" step="0.1" value="3.4"></label>
      <label>Gravity <output id="cx-slip-gravity-value">9.8</output><input id="cx-slip-gravity" type="range" min="3" max="15" step="0.1" value="9.8"></label>
      <label>Nominal touchdown angle <output id="cx-slip-angle-value">18°</output><input id="cx-slip-angle" type="range" min="10" max="35" step="1" value="18"></label>
      <label>CPG modulation <output id="cx-slip-control-amplitude-value">6°</output><input id="cx-slip-control-amplitude" type="range" min="0" max="15" step="1" value="6"></label>
      <label>CPG frequency <output id="cx-slip-cpg-frequency-value">1.5 Hz</output><input id="cx-slip-cpg-frequency" type="range" min="0.2" max="3" step="0.1" value="1.5"></label>
      <label>Feedback target height <output id="cx-slip-target-height-value">0.95</output><input id="cx-slip-target-height" type="range" min="0.75" max="1.25" step="0.01" value="0.95"></label>
      <label>Feedback gain <output id="cx-slip-feedback-gain-value">0.20</output><input id="cx-slip-feedback-gain" type="range" min="0.02" max="0.6" step="0.01" value="0.20"></label>
      <button type="button" data-cx-action="slip-kick">Disturb both runners</button>
      <button type="button" data-cx-action="walk-toggle">Pause</button>
      <button type="button" data-cx-action="walk-reset">Reset both</button>
    </div>
    <p class="cx-lab-readout" id="cx-walk-readout" aria-live="polite">Matched controller comparison · same SLIP plant.</p>
    <details><summary>Model and assumptions</summary><p>This is a two-dimensional point-mass SLIP template. During stance, a fixed-foot linear spring and radial damping generate the leg force; during flight, only gravity acts. A fixed-step semi-implicit Euler integrator advances the state, with event tests for spring liftoff and geometric touchdown. Two elementary touchdown-angle controllers are compared: a phase-oscillator CPG-inspired schedule and a state-feedback law using body height and vertical velocity. They are not optimised or biologically calibrated. Adjusting initial speed requires resetting both runners; gravity and stiffness act on the running simulation. The model omits body rotation, leg mass, actuator work, foot friction limits, terrain compliance, lateral dynamics and calibrated organism-specific parameters. Displayed values are illustrative model units, not measurements of a real organism.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-squirmer-title">
    <div class="cx-lab-heading"><span>02 / LOW-REYNOLDS-NUMBER FLUID</span><h2 id="cx-lab-squirmer-title">Squirmer propulsion</h2></div>
    <p>The classical axisymmetric squirmer prescribes tangential surface slip. In the two-mode model, the first mode sets swimming speed, while the second changes the leading stresslet character.</p>
    <canvas id="cx-lab-squirmer" width="720" height="260" role="img" aria-label="Schematic squirmer body with tangential surface slip vectors"></canvas>
    <div class="cx-lab-controls">
      <label>First slip mode B₁ <output id="cx-squirmer-b1-value">1.0</output><input id="cx-squirmer-b1" type="range" min="-2" max="2" step="0.1" value="1"></label>
      <label>Mode ratio β = B₂/B₁ <output id="cx-squirmer-beta-value">0.0</output><input id="cx-squirmer-beta" type="range" min="-5" max="5" step="0.1" value="0"></label>
      <button type="button" data-cx-action="squirmer-reset">Reset</button>
    </div>
    <p class="cx-lab-readout" id="cx-squirmer-readout" aria-live="polite">Swimming speed U = 0.667 (radius and viscosity normalised).</p>
    <details><summary>Model and assumptions</summary><p>For the classical two-mode spherical squirmer with the usual slip-velocity convention, U = 2B₁/3. β classifies the leading stresslet: pusher-like for β &lt; 0, neutral for β = 0, and puller-like for β &gt; 0. The graphic shows prescribed surface slip directions, not a numerically solved fluid velocity field. It assumes a spherical body in an unbounded Newtonian fluid at negligible Reynolds number; boundaries, non-Newtonian rheology, Brownian motion and fluid–structure coupling are absent.</p></details>
  </section>
  <section class="cx-lab-panel" aria-labelledby="cx-lab-granular-title">
    <div class="cx-lab-heading"><span>03 / GRANULAR MEDIUM</span><h2 id="cx-lab-granular-title">Undulatory granular propulsion</h2></div>
    <p>A slender body propagates a travelling wave through a medium with anisotropic resistance. The reduced-order resistive-force model illustrates why the relation between normal and tangential resistance matters.</p>
    <canvas id="cx-lab-granular" width="720" height="260" role="img" aria-label="Undulating body moving through a granular medium"></canvas>
    <div class="cx-lab-controls">
      <label>Wave amplitude <output id="cx-granular-amplitude-value">0.20</output><input id="cx-granular-amplitude" type="range" min="0.05" max="0.45" step="0.01" value="0.2"></label>
      <label>Normal/tangential resistance <output id="cx-granular-ratio-value">2.0</output><input id="cx-granular-ratio" type="range" min="1" max="6" step="0.1" value="2"></label>
      <button type="button" data-cx-action="granular-reset">Reset</button>
    </div>
    <p class="cx-lab-readout" id="cx-granular-readout" aria-live="polite">Illustrative propulsion proxy; not a calibrated granular speed prediction.</p>
    <details><summary>Model and assumptions</summary><p>The body centreline is a travelling sinusoid. Local resistive forces are estimated using distinct tangential and normal drag coefficients, then integrated along the body to estimate the translation that makes net longitudinal force vanish. This is a pedagogical anisotropic-resistance approximation, not a granular constitutive solver. It omits discrete grains, contact networks, frictional hysteresis, jamming, gravity, inertia and rate-dependent rheology. Quantitative predictions require calibration against experiments or DEM.</p></details>
  </section>
</div>

## A common scientific description

Every laboratory experiment must disclose the following. The record is independent of the software implementation.

| Required field | What must be stated |
|---|---|
| Research question | The bounded question the experiment can answer |
| Evidence class | Observed, reconstructed, plausible extrapolation, constrained hypothetical or speculative sandbox |
| Medium and environment | Composition, phase, density, viscosity/rheology, pressure, temperature, gravity and relevant fields |
| Geometry and body | Shape, dimensions, topology, deformability and reference frame |
| Governing formulation | Equations, approximations, constitutive laws and coupling terms |
| Actuation and energy | Propulsion mechanism, power source, work input and losses |
| Control and sensing | Controller, observations, noise, latency and information available |
| Initial/boundary conditions | Domain, boundaries, interfaces, initial state and forcing |
| Scales and units | Characteristic lengths/times, discretisation, quantity kinds, dimensions and units |
| Numerical method | Solver, time step, mesh/particles, tolerances and convergence evidence |
| Outputs and metrics | Defined observables, derived metrics and comparison basis |
| Verification and validation | Analytical limits, benchmarks, convergence, calibration and empirical targets |
| Provenance | Source revision, parameters, data, configuration, seed and run manifest |
| Limitations | Omitted mechanisms, validity domain and known failure conditions |

This extends the [Computational Model Specification](../../methods/computational-model-specification.md) and the [Locomotion experiment contract](../../laboratory/experimental-contract.md); it does not replace either. A reusable [locomotion experiment record](../../laboratory/locomotion-experiment.yaml) is provided for formalising individual models and recording their provenance.

## Comparison protocol

1. **Match the question before matching the algorithm.** Compare methods only when they address the same target behaviour and operating regime.
2. **Separate physical fidelity from computational convenience.** A fast reduced-order model and a high-resolution solver answer different questions.
3. **Compare observables, not appearances.** Use displacement, force, power, transport cost, stability, robustness and uncertainty where they are defined and relevant.
4. **Expose the constitutive model.** Contact law, fluid rheology and granular resistance are not implementation details; they are part of the scientific claim.
5. **Perform numerical checks.** Report time-step/mesh/particle convergence, conservation or force-balance residuals, sensitivity and stochastic variability.
6. **State the validity envelope.** A model calibrated for one medium, scale or regime must not silently migrate to another.

### Initial comparison matrix

| Experiment | Current model | Appropriate next competitor | Decisive comparison |
|---|---|---|---|
| Substrate gait | Phase-coupled kinematic gait | SLIP template, then rigid-body contact + MPC | Stability, speed, energy and disturbance recovery |
| Microscale swimming | Classical two-mode squirmer relation | Boundary-element or regularised-Stokeslet solver | Swimming speed, flow field and stresslet under identical slip |
| Granular undulation | Anisotropic resistive-force approximation | DEM coupled to body dynamics | Net thrust, speed and sensitivity to grain/contact parameters |

## Experiment specifications

The following records turn the prototype panels into bounded research experiments. They state the physical abstraction, governing formulation, comparison strategy, observables, verification and acceptance gates.

- [Programme design and implementation sequence](../../laboratory/index.md) — why these three experiments were selected and how the comparative programme is staged.
- [Shared locomotion experiment contract](../../laboratory/experimental-contract.md) — the full scientific disclosure standard.
- [L01 — Controlled SLIP runner](../../laboratory/l01-slip-runner.md) — compare CPG-inspired and feedback control on one common mechanical plant. SLIP is the plant, not a controller.
- [L02 — Spherical squirmer](../../laboratory/l02-squirmer.md) — compare the analytical low-Reynolds-number solution with an independently verified Stokes solver.
- [L03 — Granular burrower](../../laboratory/l03-granular-burrower.md) — compare calibrated granular resistive-force theory with a particle-resolved DEM model.

The current interactive panels remain conceptual prototypes. These specifications define the next fidelity increments; they do not imply that the corresponding dynamic solvers have already been implemented.

## Research questions

- At what combinations of gravity, viscosity, density and body scale do terrestrial gait templates cease to be useful?
- Which propulsion mechanisms remain effective in highly viscous, viscoelastic, yield-stress or granular media?
- How do environmental heterogeneity and uncertain constitutive laws alter locomotor robustness?
- When does collective motion emerge from local interactions, and when is apparent migration better described as growth or pattern propagation?
- Which observations would distinguish competing mechanisms in an unfamiliar environment?

## Scientific status

The interactive panels are **executable conceptual demonstrations**, not validated biological or geophysical models. Their parameters are illustrative and mostly dimensionless. In particular, the granular panel is a deliberately simplified resistive-force approximation; granular media often exhibit nonlocal, history-dependent and frictional behaviour that cannot be reduced to a Newtonian-fluid analogy. The terrestrial panel is a reduced-order hybrid SLIP template, not a validated organism model; it omits leg mass, body rotation and calibrated contact mechanics. The squirmer panel uses a standard analytical swimming-speed relation but does not solve the surrounding Stokes flow.

The terrestrial panel compares two elementary touchdown controllers on a shared reduced-order hybrid SLIP plant. The next fidelity increment is robust event handling, energy accounting and parameter sweeps, followed by a numerical Stokes-flow solver and a particle-resolved granular model.
