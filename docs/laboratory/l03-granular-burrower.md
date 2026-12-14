# L03 — Granular locomotion: burrowing intruder

**Experiment ID:** CX-LOCO-0003  
**Status:** Model specification; implementation pending  
**Evidence class:** Physically grounded granular-mechanics model with calibrated approximation  
**Primary modality:** Granular / porous-medium locomotion

## Research question

Under which packing, grain and motion conditions does granular resistive-force theory predict the forces on a burrowing body adequately, and where do grain-scale rearrangements require discrete-element simulation?

## Physical system

A driven intruder advances through a dense granular bed. The bed is characterised by particle-size distribution, grain density, packing fraction, friction, restitution and any cohesive interaction. The intruder has a declared geometry, depth, orientation and motion profile.

The granular medium is not a Newtonian fluid. A continuum or resistive-force approximation may be useful in a calibrated regime, but it must not be assumed to hold across arbitrary grain sizes, speeds, cohesion or packing states.

## Model A — granular resistive-force approximation

Granular RFT estimates local force on a body segment from its orientation, velocity and depth, using empirically or numerically calibrated force laws. A body-level prediction is obtained by integrating local contributions along the body.

The experiment must specify the exact granular RFT formulation and coefficient provenance. Coefficients may depend on grain properties, packing, gravity, depth and motion direction. They are not universal constants.

## Model B — discrete-element method

DEM resolves individual grains and their contacts. A typical soft-sphere formulation integrates translational and rotational equations for each particle, with normal and tangential contact forces determined by a declared contact law. The model must state stiffness, damping, friction, restitution, cohesion, rolling resistance and particle-size distribution.

DEM is a particle-resolved reference, not ground truth. It must be calibrated against independent granular benchmarks and tested for particle-count, time-step and boundary effects.

## Dimensionless and control parameters

Record at minimum:

- grain diameter (d), intruder length (L), and ratio (L/d);
- packing fraction (phi);
- intruder speed and characteristic depth;
- gravity (g), grain density and contact parameters;
- inertial number or another justified regime indicator;
- cohesion relative to gravitational loading, where cohesion is present.

The inertial number is commonly expressed as:

[
I=rac{dot{gamma}d}{sqrt{P/ho_s}}
]

where (dot{gamma}) is shear rate, (d) grain diameter, (P) pressure and (ho_s) grain material density. The exact definition and applicability must be stated for the chosen flow regime.

## Experimental comparison

1. Establish a reproducible granular bed preparation protocol.
2. Calibrate DEM contact parameters against independent bulk tests such as angle of repose and a suitable shear or penetration benchmark.
3. Run a set of intruder geometries, orientations, depths and velocities.
4. Fit or select granular RFT coefficients on a training subset.
5. Freeze the coefficients and evaluate against held-out DEM conditions.
6. Compare force, torque, displacement, work and failure modes.
7. Vary particle resolution and domain boundaries to establish DEM numerical adequacy.

## Observables

- force and torque on the intruder;
- penetration depth and forward velocity;
- grain displacement and rearrangement field;
- packing-fraction change and local shear localisation;
- work per unit distance;
- RFT-to-DEM error by geometry, depth and speed;
- particle count, time step, memory and runtime.

Do not label an RFT–DEM discrepancy as an error in DEM until the DEM model itself has passed verification and calibration checks.

## Verification and validation

**Verification**
- contact-force and pairwise momentum checks;
- stable integration under the chosen contact stiffness and time step;
- particle-count and domain-size convergence;
- repeatability under fixed initial packing and random seed;
- benchmark simple collision and bulk granular cases.

**Calibration**
- use independent granular material measurements or controlled bulk tests;
- preserve fitted and held-out data separation;
- report parameter non-identifiability and uncertainty.

**Validation**
- compare held-out intruder force/displacement observables with physical experiments where available;
- state the material, geometry and rate range over which the comparison holds.

## Limits

Granular beds may exhibit history dependence, force chains, dilation, jamming, segregation, cohesion and nonlocal effects. A local RFT approximation can fail when the intruder geometry is comparable to grain size, boundaries are nearby, or the bed is far from the calibrated state. A continuum description must declare its coarse-graining scale.

## Acceptance gates

- [ ] Explicit granular RFT formulation and coefficient provenance.
- [ ] DEM contact law and particle preparation documented.
- [ ] DEM calibrated against independent bulk tests.
- [ ] Held-out RFT-versus-DEM comparison.
- [ ] Particle-count, time-step and boundary sensitivity.
- [ ] Force, work and locomotor performance metrics with uncertainty.
- [ ] Clear statement of the regime where RFT is and is not adequate.
