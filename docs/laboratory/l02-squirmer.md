# L02 — Aquatic and microscale locomotion: spherical squirmer

**Experiment ID:** CX-LOCO-0002  
**Status:** Model specification; implementation pending  
**Evidence class:** Established idealised hydrodynamic model  
**Primary modality:** Aquatic / microscale

## Research question

How do swimming speed and surrounding flow structure depend on the prescribed surface-slip modes of an ideal spherical swimmer in a viscous-dominated fluid?

## Physical abstraction

The squirmer is a rigid sphere of radius (a) whose surface generates a prescribed tangential slip velocity. It is an idealised boundary-condition model, not a mechanistic representation of a particular microorganism.

For an axisymmetric two-mode squirmer, the tangential slip is conventionally written:

[
u_	heta(a,	heta)=B_1sin	heta+rac{B_2}{2}sin(2	heta)
]

where (B_1) sets the leading swimming mode and (B_2) controls the leading stresslet contribution. Under the classical unbounded-fluid, zero-inertia assumptions, the swimming speed is:

[
U=rac{2}{3}B_1
]

The ratio (eta=B_2/B_1) distinguishes the sign and relative strength of the stresslet mode in this convention. The sign convention must be fixed in the implementation and cross-checked against the cited formulation.

## Governing equations and regime

For an incompressible Newtonian fluid at negligible Reynolds number:

[
-
abla p+mu
abla^2mathbf{u}=0,qquad

ablacdotmathbf{u}=0
]

The fluid satisfies the prescribed tangential slip at the sphere surface and decays to the appropriate far-field condition. The sphere's translational velocity follows from force-free and torque-free conditions.

The Reynolds number is:

[
mathrm{Re}=rac{ho U a}{mu}
]

The Stokes approximation requires inertia to be negligible at the scales and speeds being represented. It is not enough to call a swimmer “microscopic”; the dimensionless regime must be calculated from declared values.

## Parameters and controlled variations

- sphere radius (a);
- first and second slip modes (B_1,B_2);
- fluid density (ho) and dynamic viscosity (mu);
- domain size and far-field boundary treatment;
- optional confinement ratio and nearby-wall geometry.

A useful first experiment varies (eta) at fixed (B_1), then varies viscosity and density while reporting the resulting Reynolds number. Under the ideal Stokes assumptions, prescribed slip sets the swimming speed independently of viscosity; changing viscosity changes the force scale, not the ideal force-free speed. This is a useful counterexample to intuition imported from inertial swimming.

## Numerical comparison

**Reference A — analytical solution:** use the classical two-mode solution in an unbounded domain.

**Reference B — numerical method:** implement a boundary-element formulation or another independently verified Stokes solver. An immersed-boundary or lattice-Boltzmann implementation may be considered later, but its resolution and low-Reynolds-number error must be quantified.

The analytical solution is the verification reference for the ideal geometry and boundary conditions. A numerical solver must reproduce swimming speed and selected flow-field observables as resolution and domain size are refined.

## Observables

- swimming speed (U);
- force and torque residuals;
- velocity field and streamlines;
- stresslet mode and flow classification;
- Reynolds number;
- sensitivity to confinement and boundary placement;
- numerical error, resolution and runtime.

Visual streamlines are not a substitute for quantitative field comparison. The implementation should expose numerical values and a reference-error measure.

## Verification and validation

**Verification**
- recover (U=2B_1/3) under the declared convention;
- check force-free and torque-free residuals;
- compare numerical and analytical velocity fields;
- vary mesh/boundary discretisation and domain size;
- test limiting cases such as (B_2=0).

**Validation**
- compare the idealised model with experimental microswimmer data only where the organism's geometry and surface actuation justify the squirmer approximation;
- otherwise describe the model as a theoretical benchmark, not a validated biological swimmer.

## Limits

The sphere, Newtonian fluid, prescribed slip and unbounded domain are strong idealisations. Real microorganisms may have non-spherical geometry, discrete cilia or flagella, elastic filaments, chemical interactions, Brownian effects, walls and non-Newtonian surroundings. Those mechanisms require separate models.

## Acceptance gates

- [ ] Analytical two-mode baseline and declared sign convention.
- [ ] Dimensionless regime calculator.
- [ ] Numerical or analytical flow-field visualisation with quantitative outputs.
- [ ] Force-free and torque-free checks.
- [ ] Resolution and domain-size sensitivity.
- [ ] Explicit separation of ideal squirmer theory from organism-specific biological claims.
