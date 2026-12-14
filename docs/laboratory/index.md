# CX Locomotion Laboratory

The CX Locomotion Laboratory is a comparative computational research programme for investigating controlled displacement across unfamiliar media, scales and environmental regimes.

It is not a single simulator and does not prescribe one universal physics engine. Each experiment owns the physical model, numerical method and control architecture appropriate to its question. A shared experimental contract makes assumptions, outputs and evidential status inspectable across the collection.

**Current phase:** experimental design, model specification and exploratory prototypes. The first three reference experiments are defined below. An [interactive prototype workbench](../labs/locomotion/index.md) is available for examining deliberately reduced models; these prototypes do not yet satisfy the acceptance gates for validated reference experiments.

## Research sequence

1. **Establish a common scientific description.** Every experiment declares its medium, geometry, governing equations, constitutive laws, actuation, control, boundary and initial conditions, scales, units, numerical method, verification and validation status.
2. **Implement contrasting reference experiments.** Begin with substrate-supported locomotion, low-Reynolds-number swimming and granular penetration. These span contact mechanics, viscous fluid mechanics and dense particulate mechanics.
3. **Compare methods without category errors.** Separate physical model, numerical solver, actuation model and controller. A reduced-order mechanical model is not a controller; a numerical solver is not a physical theory.
4. **Extend the modality set.** Add aerial, interfacial, cellular and collective locomotion after the first three experiments establish a reproducible comparison practice.
5. **Investigate environmental novelty.** Vary medium properties and environmental conditions systematically, then identify where familiar terrestrial biological assumptions cease to be adequate.

## Reference experiments

### L01 — Substrate locomotion: a controlled SLIP runner

**Question:** How do different control strategies regulate gait and recover from perturbations when the underlying body–ground mechanics are held constant?

- **Physical abstraction:** a spring-loaded inverted pendulum (SLIP), with a point mass, massless compliant leg, gravity and unilateral ground contact.
- **Comparison:** a phase-driven central-pattern-generator controller and a feedback/receding-horizon controller acting on the same plant.
- **Important distinction:** SLIP is the reduced-order mechanical model, not a third controller. The comparison is between control strategies on a common SLIP plant.
- **Primary observations:** speed regulation, stance timing, apex-state error, perturbation recovery, contact feasibility and mechanical work.
- **Limits:** this is not a full musculoskeletal animal, a validated muscle model or a general-purpose legged-robot simulator.

### L02 — Aquatic and microscale locomotion: the spherical squirmer

**Question:** How does propulsion and surrounding flow change in a viscous-dominated regime, and which features are controlled by swimming speed versus the flow-mode parameter?

- **Physical abstraction:** an ideal spherical squirmer with prescribed tangential surface slip in a Newtonian fluid at negligible Reynolds number.
- **Reference theory:** Stokes flow and the classical two-mode squirmer representation.
- **Comparison:** analytical reduced-order solution first; boundary-element or immersed-boundary numerical treatment as a later verification/escalation path.
- **Primary observations:** swimming speed, flow topology, stresslet character, Reynolds number and sensitivity to slip-mode parameters.
- **Limits:** the ideal sphere and prescribed slip are not a mechanistic model of a particular microorganism. The Stokes approximation is invalid once inertia is no longer negligible.

### L03 — Granular locomotion: a burrowing intruder

**Question:** When does a calibrated granular resistive-force approximation capture locomotor forces, and where do grain-scale effects require particle-resolved simulation?

- **Physical abstraction:** a driven intruder or undulatory body advancing through a dense granular bed.
- **Comparison:** granular resistive-force theory (RFT) against a discrete-element method (DEM) reference where computationally feasible.
- **Primary observations:** force and torque, penetration speed, work per distance, sensitivity to packing and grain properties, and disagreement between continuum-like and particle-resolved predictions.
- **Limits:** granular RFT is a calibrated reduced-order approximation, not a universal constitutive law. DEM is only as credible as its contact model, particle properties, boundary treatment and calibration.

## Comparison principles

- Hold the physical question and environmental conditions fixed when comparing algorithms.
- Identify whether a candidate is a **physical abstraction**, **constitutive model**, **numerical solver**, **actuation model** or **controller** before comparing it with another candidate.
- Compare methods at equivalent levels of fidelity, or explicitly describe the difference in fidelity.
- Report numerical cost and resolution alongside physical outputs.
- Include a baseline and at least one perturbation or sensitivity test.
- Distinguish verification (is the model implemented and solved correctly?) from validation (does it adequately represent the target physical system?).
- Do not compare unlike efficiency metrics without a declared conversion and interpretation.

## Shared experimental description

See the [Locomotion experiment contract](experimental-contract.md) and [reusable experiment record](locomotion-experiment.yaml) for the required scientific description, and [the locomotion research map](../library/simulated-locomotion.md) for the modality taxonomy and algorithm guide.

## Evidential status

A working demonstration establishes behaviour within its declared model and implementation. It does not establish that a proposed organism exists, that its environment is physically realisable, or that a numerical result is empirically validated. Each experiment must state whether its evidence is analytical, numerically verified, calibrated against measurements, independently validated, or exploratory.

## Next implementation gates

- [ ] L01: implement SLIP plant, phase-driven controller and feedback/receding-horizon controller.
- [ ] L01: add reproducible perturbation cases and numerical convergence checks.
- [ ] L02: implement the analytical squirmer baseline and dimensionless regime display.
- [ ] L02: verify limiting cases and compare against an independent numerical method.
- [ ] L03: implement a calibrated granular RFT baseline.
- [ ] L03: add a small DEM reference case and contact-law sensitivity study.
- [ ] Add a common results record and exportable run metadata.
- [ ] Integrate interactive demonstrations into this section only after the above acceptance gates are met.
