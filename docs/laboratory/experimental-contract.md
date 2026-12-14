# Locomotion experiment contract

**Status:** Proposed CX laboratory standard, v0.1.

This contract defines the minimum scientific description for a computational locomotion experiment. Its purpose is comparability without forcing different physical modalities into one solver or one ontology.

An experiment that omits a required field must mark it **not applicable**, **unknown** or **not yet characterised**. Silence must not be interpreted as a zero value, ideal condition or established fact.

## 1. Identity and research question

Every experiment records:

- stable experiment identifier and version;
- title, authorship/maintainer and date;
- research question and falsifiable or discriminating hypotheses;
- modality and locomotion mechanism;
- evidence class and intended domain of applicability;
- links to source literature, software and datasets.

The question must specify what is being explained or compared. “Make an organism move” is not a sufficient research question.

## 2. Environment and medium

Declare:

- medium or substrate composition and phase;
- density, viscosity, compressibility and relevant rheology;
- temperature, pressure, gravity and ambient fields;
- chemical, electrical or magnetic conditions where relevant;
- spatial extent, heterogeneity, stratification and environmental gradients;
- moving boundaries, obstacles, terrain or particle-bed structure;
- whether properties are measured, inferred, assumed or hypothetical.

Do not describe a medium merely as “water-like”, “earth-like” or “high viscosity” when quantitative parameters are available. State the values, units, provenance and uncertainty.

## 3. Geometry, body and morphology

Specify:

- coordinate frame, dimensionality and domain geometry;
- body geometry, mass distribution and relevant internal degrees of freedom;
- appendages, contact surfaces, interfaces and actuated structures;
- deformability and constitutive material properties;
- characteristic length scales and geometric simplifications;
- whether geometry is measured, reconstructed, procedural or idealised.

Model dimensionality must be distinguished from physical dimensionality. A two-dimensional computational domain is an approximation, not evidence that the physical environment is two-dimensional.

## 4. Governing equations and constitutive laws

List the governing equations and identify the assumptions under which they apply. Examples include rigid-body dynamics, elasticity, Navier–Stokes equations, Stokes equations, granular momentum balance, contact complementarity, reaction–diffusion systems and field-coupled equations.

For every constitutive law, declare:

- mathematical form and parameter definitions;
- parameter units and source;
- calibration range and known failure regimes;
- whether the law is empirical, theoretical, phenomenological or model-native.

A named equation is not a validation statement. State which terms are retained, neglected, approximated or coupled to other equations.

## 5. Actuation, sensing and control

Keep these layers distinct:

- **Actuation:** forces, torques, prescribed deformations, muscle/elastic elements, surface slip, chemical gradients or other energy-conversion mechanisms.
- **Sensing/observation:** what the simulated entity can measure, where, at what resolution, with what noise and latency.
- **Controller:** the rule or policy mapping observations and internal state to actuator commands.
- **Energy supply:** the source, storage, replenishment and efficiency of the energy used.

Record controller class, parameters, update rate, internal state, training data or optimisation objective, and any access to simulator state unavailable to a physical agent.

## 6. Initial and boundary conditions

Declare initial positions, velocities, orientations and internal states. Specify all boundary conditions for bodies, fluids, substrates, fields and particles, including:

- no-slip, slip, free-slip or prescribed-velocity boundaries;
- contact, friction, adhesion and restitution;
- periodic, reflecting, absorbing or open boundaries;
- inflow/outflow and pressure conditions;
- domain size and boundary-distance sensitivity.

A boundary condition is part of the model, not an implementation detail.

## 7. Scales, units and dimensionless groups

Record characteristic length, time, velocity, mass and energy scales, with explicit units. Identify relevant dimensionless groups and show how they are calculated from declared quantities.

Depending on the regime, these may include Reynolds, Froude, Strouhal, Mach, Weber, Bond, Cauchy and Stokes numbers; granular inertial number; packing fraction; or dimensionless stiffness and actuation ratios.

Do not report a dimensionless group without defining its characteristic scales. Do not treat equal physical dimensions as semantic equivalence between different quantities. Model-native parameters must be labelled as such and must not be presented as physical measurements.

## 8. Numerical method and computational implementation

Record:

- solver and algorithm name, version and source;
- discretisation, mesh/particle resolution and time integration scheme;
- time step, tolerances, convergence criteria and stabilisation methods;
- coupling and operator-splitting strategy;
- precision, hardware and relevant parallelisation;
- random seeds and stochastic sampling procedure;
- known numerical artefacts and computational cost.

Distinguish physical model from numerical method. For example, Stokes equations are a physical model; a boundary-element method is one way to solve a corresponding boundary-value problem.

## 9. Outputs and comparison metrics

Define observables before running the experiment. Candidate outputs include:

- displacement, velocity, acceleration and orientation;
- gait phase, stride frequency, contact duty factor and transition state;
- force, torque, stress and deformation;
- flow field, vorticity, pressure and wake structure;
- penetration depth, grain rearrangement and packing change;
- energy input, work, dissipation and transport cost;
- stability, recovery time, robustness and failure probability.

Every metric requires a definition, units, sampling procedure and uncertainty estimate. Efficiency claims must state the numerator, denominator and system boundary.

## 10. Verification, calibration and validation

Report three distinct activities:

**Verification — numerical and implementation correctness**
- unit tests and invariants;
- analytical limiting cases;
- grid, mesh, particle and time-step convergence;
- conservation and constraint residuals;
- reproducibility under fixed inputs and seeds.

**Calibration — parameter estimation**
- calibration data and provenance;
- fitted parameters and uncertainty;
- objective function and fitting procedure;
- separation of calibration and evaluation datasets.

**Validation — adequacy for the intended physical target**
- independent empirical comparison;
- observables and acceptance tolerances;
- operating regime and domain of validity;
- known discrepancies and unresolved mechanisms.

A model may be verified but unvalidated. A model calibrated to one dataset is not thereby validated across other regimes.

## 11. Uncertainty, sensitivity and failure envelope

Record parameter uncertainty, measurement uncertainty, numerical error and structural model uncertainty separately where possible.

At minimum, identify:
- parameters with greatest influence on the reported result;
- sensitivity method and tested ranges;
- plausible perturbations and environmental variation;
- conditions under which the model or controller fails;
- extrapolations beyond empirical calibration.

## 12. Provenance and reproducibility

Provide source revision, software dependencies, configuration, data references, licences, execution instructions and a reproducible run identifier. Preserve the exact model configuration used to generate every published result.

## 13. Cross-experiment comparison record

A cross-modality comparison should include:

| Field | Purpose |
|---|---|
| Research question | Prevents superficial comparison of unlike tasks |
| Evidence class | Separates empirical grounding from exploratory modelling |
| Physical regime | Identifies dominant mechanics |
| Model fidelity | Makes abstraction and omitted physics visible |
| Numerical resolution | Contextualises accuracy and cost |
| Energy/system boundary | Prevents misleading efficiency comparisons |
| Performance metric | Defines what counts as success |
| Verification status | Records implementation confidence |
| Validation status | Records empirical adequacy |
| Uncertainty | Qualifies the strength of conclusions |
| Applicability limits | States where comparison ceases to hold |

## Acceptance rule

A locomotion demonstration is ready for the public laboratory when a reader can determine what physical system is represented, what equations are solved, how motion is generated, what the numerical implementation does, what has been verified, what has been validated, and which conclusions the demonstration does **not** support.
