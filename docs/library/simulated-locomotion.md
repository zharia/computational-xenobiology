# Simulated locomotion across modalities

**Research strand:** Environmental systems and dynamics; possible life and ecological organisation; computational exploration and discovery; model science and validation.

**Status:** Foundational research map, v0.1. This page defines a field of investigation and its modelling questions. It is not a claim that all listed mechanisms are equally understood, biologically realised, or already implemented in CX.

## 1. Why locomotion belongs in CX

Locomotion is the self-directed displacement of an entity relative to its surroundings through the interaction of its body, propulsion mechanism, control system and environment. It is not synonymous with animation, pose change or movement of a camera. A credible locomotion model must account for the mechanism by which motion is generated and for the medium or substrate through which it occurs.

For Computational Xenobiology, locomotion is especially important because unfamiliar environments may favour unfamiliar body plans and propulsion strategies. An organism in a dense methane-rich atmosphere, a high-viscosity ocean, a granular subsurface, a low-gravity cavern or a porous chemical matrix need not move like a terrestrial animal. Nor must a moving entity be an animal: cells, colonies, swarms, soft-bodied systems, autonomous machines and hypothetical non-terrestrial life may all provide relevant comparative or exploratory models.

The objective is not to produce plausible-looking creatures. It is to investigate the mechanics, energetics, control, sensory coupling and ecological consequences of movement under declared environmental conditions.

## 2. A multidimensional taxonomy

Locomotion should not be classified along a single axis. A useful description separates at least five dimensions:

1. **Medium or substrate:** what the entity moves through or against.
2. **Propulsion mechanism:** how momentum is exchanged with the surroundings.
3. **Body plan and actuation:** what moves, deforms, rotates, extends or contracts.
4. **Control and sensing:** how movement is coordinated and adjusted.
5. **Scale and dynamical regime:** which physical effects dominate.

The same organism may combine several modes. A flying animal lands and walks; a swimming organism crawls across a surface; a burrowing organism may swim through a fluidised granular bed. A taxonomy should describe these transitions rather than force each entity into one exclusive category.

## 3. Locomotion modalities

### 3.1 Terrestrial and substrate-supported locomotion

Movement over a solid or deformable surface, usually through contact forces and friction.

- **Bipedal and quadrupedal gait:** walking, running, trotting, pacing, bounding, galloping and hopping.
- **Multilegged locomotion:** hexapod, octopod and other many-limbed gaits; alternating, wave and metachronal coordination.
- **Crawling and peristalsis:** extension, anchoring and contraction along a body axis.
- **Undulatory locomotion:** lateral waves propagated through a body in contact with a surface.
- **Climbing and adhesion:** claws, hooks, suction, electrostatic forces, capillary adhesion, dry adhesion and distributed contact.
- **Jumping and ballistic displacement:** impulsive take-off, flight phase and landing dynamics.
- **Rolling and tumbling:** whole-body rotation, including forms with no discrete limbs.
- **Skating and sliding:** locomotion where reduced friction or specialised interfaces dominate.

The ground is not a passive plane. Compliance, roughness, slope, cohesion, friction, obstacles and deformation alter gait stability and energetic cost. A model that treats all terrain as a rigid flat collision surface cannot support meaningful claims about locomotion across heterogeneous worlds.

### 3.2 Aquatic and fluid-borne locomotion

Movement through liquids, dense fluids, supercritical fluids or other continuous media.

- **Body and fin undulation:** anguilliform, subcarangiform, carangiform and thunniform propulsion; fin-driven and whole-body waves.
- **Oscillatory appendages:** paddling, rowing and flapping fins.
- **Jet propulsion:** expulsion of fluid to generate thrust, as in cephalopod-like or hypothetical organisms.
- **Ciliary and flagellar propulsion:** coordinated beating or rotation at cellular and microscopic scales.
- **Helical and screw-like propulsion:** rotating filaments or body structures.
- **Buoyancy-assisted movement:** controlled ascent, descent and neutral-buoyancy strategies.
- **Surface locomotion:** exploiting surface tension, capillary effects, waves or interfacial forces.

Fluid locomotion depends on density, viscosity, compressibility, pressure, turbulence, stratification and the entity's characteristic length and velocity. Swimming at microscopic scales is not simply miniature fish swimming: viscous effects and low Reynolds number can make reciprocal strokes ineffective, requiring non-reciprocal cycles or other propulsion strategies.

### 3.3 Aerial and atmospheric locomotion

Movement through gases or atmospheres of differing density, composition, temperature and pressure.

- **Powered flapping flight:** oscillating wings or membranes.
- **Fixed-wing gliding and soaring:** converting altitude, thermal energy and atmospheric motion into displacement.
- **Rotary and hovering flight:** lift generated by rotating or rapidly oscillating surfaces.
- **Parachuting and autorotation:** controlled descent and passive or semi-passive aerodynamic stability.
- **Ballooning and buoyant flight:** displacement through density contrast and buoyancy.
- **Dynamic soaring and wave riding:** extracting energy from atmospheric gradients and moving air.
- **Electrohydrodynamic or other field-coupled concepts:** exploratory mechanisms requiring explicit physical models and careful feasibility assessment.

Atmospheric locomotion is inseparable from the atmosphere. Gas density, viscosity, sound speed, gravity, wind fields and available energy can change the viability of familiar flight modes. Aerial locomotion in a dense atmosphere or a low-gravity world may permit body plans that are implausible under terrestrial conditions.

### 3.4 Interfacial and surface-tension locomotion

Movement at boundaries between phases can be governed by forces that are negligible at larger scales but decisive at small ones.

Examples include capillary walking, surface-tension-driven motion, contact-line manipulation, wetting/dewetting cycles, Marangoni propulsion and locomotion along liquid films. The relevant interface may be liquid–gas, liquid–liquid, solid–liquid or a chemically active boundary.

These modes deserve separate treatment from ordinary terrestrial walking and bulk-fluid swimming because the interface itself supplies constraints and opportunities for propulsion.

### 3.5 Granular, porous and deformable-medium locomotion

Movement through sand, regolith, sediment, packed particles, snow, mud, gels, foams, fibrous matrices or porous substrates.

- **Burrowing and digging:** displacing, compacting or fluidising surrounding material.
- **Granular swimming:** propagating body waves through a yielding particulate medium.
- **Peristaltic penetration:** cyclic anchoring and extension through confined material.
- **Legged traversal:** exploiting discrete contacts and substrate yielding.
- **Pore-scale migration:** navigating interconnected channels and constrictions.
- **Fracture-assisted movement:** advancing by opening or exploiting cracks in a solid or semi-solid matrix.

These systems cannot generally be represented by ordinary rigid-ground contact or Newtonian fluid equations alone. Grain size, packing fraction, cohesion, pore geometry, yield stress, compaction, fracture and rate-dependent rheology may dominate.

### 3.6 Microscale and cellular motility

At cellular and subcellular scales, locomotion may be driven by molecular motors, polymerisation, surface adhesins, cilia, flagella, membrane deformation or collective interactions.

Relevant mechanisms include:

- bacterial swimming using rotating or otherwise actuated flagella;
- twitching through extension and retraction of pili;
- gliding over surfaces through distributed adhesion and motor systems;
- ciliary propulsion and metachronal waves;
- amoeboid movement through cytoskeletal remodelling and membrane deformation;
- actin-driven crawling and polymerisation-based propulsion;
- collective swarming and surface spreading.

The physics is scale-dependent. Brownian motion, viscous drag, thermal fluctuations, chemical gradients and near-field hydrodynamic interactions can be central. A continuum approximation may be useful at one scale and invalid at another.

### 3.7 Collective and distributed locomotion

A group may move through coordinated local interactions without a single central controller. Relevant systems include schooling, flocking, swarming, synchronised ciliary carpets, bacterial colonies, modular robots and distributed collectives.

The model must distinguish:
- movement of individual members;
- movement of the group as a pattern;
- migration of a density or activity wave;
- transport of material by a collective;
- apparent displacement caused by growth, division or rearrangement.

A migrating wave or expanding colony is not necessarily locomotion of a persistent individual. That distinction matters when investigating the boundary between motility, growth, morphogenesis and collective organisation.

### 3.8 Exotic and non-terrestrial possibilities

CX should not restrict its hypothesis space to familiar animal morphologies. Candidate investigations may include organisms that propel themselves through dense cryogenic liquids, ionic or conductive fluids, reactive chemical films, plasma environments, highly viscous media, porous mineral networks or low-gravity atmospheres.

Such proposals must begin with a physical mechanism, not an evocative description. For each proposed mode, specify what momentum is exchanged with what medium or field, what energy source drives the process, what structures or materials are required, and which environmental conditions make it possible. Movement in a vacuum, for example, still requires momentum exchange through expelled reaction mass, interaction with an external field or contact with an external body; an entity cannot accelerate itself merely by moving internal parts.

## 4. The mechanics beneath the animation

A locomotion model should identify the physical interactions responsible for displacement. Depending on modality, these may include:

- rigid-body and multibody dynamics;
- joint, tendon, muscle and actuator mechanics;
- compliant and viscoelastic deformation;
- contact, friction, adhesion and collision;
- fluid–structure interaction and hydrodynamics;
- aerodynamics and compressible flow;
- granular mechanics and porous-media flow;
- electrostatic, magnetic, capillary or other field-mediated forces;
- chemical reaction, osmotic pressure and active-matter processes.

The model's governing equations should be selected from the relevant physical regime. There is no universal locomotion equation. Newtonian mechanics may describe a body, but its forces may depend on a fluid solver, a granular constitutive law, a compliant-body model or a molecular-scale process.

### 4.1 Scale and dimensionless regimes

The appropriate model changes with characteristic length, speed, density, viscosity, stiffness and other parameters. Dimensionless quantities help identify which effects dominate.

For fluid motion, the Reynolds number is:

\[
\mathrm{Re} = \frac{\rho U L}{\mu} = \frac{U L}{\nu}
\]

where \(\rho\) is fluid density, \(U\) characteristic speed, \(L\) characteristic length, \(\mu\) dynamic viscosity and \(\nu\) kinematic viscosity.

A small Reynolds number indicates a regime dominated by viscous effects; a large value indicates stronger inertial effects. This is a guide to regime selection, not a complete description of a locomotor system. Other relevant quantities may include the Froude number, Strouhal number, Mach number, Cauchy number, Weber number, Bond number and dimensionless stiffness or actuation ratios.

CX should preserve the semantic identity of each quantity. Equal dimensions do not make quantities interchangeable, and a dimensionless number is not automatically physically meaningful unless its defining quantities and interpretation are declared.

### 4.2 Energetics and efficiency

Locomotion consumes or redirects energy. A useful analysis considers:

- metabolic or chemical power;
- actuator and motor efficiency;
- mechanical work and energy recovery;
- drag, friction and impact losses;
- elastic storage and return;
- buoyancy and gravitational potential energy;
- thermal dissipation;
- transport cost per unit distance or mass;
- endurance, range and replenishment constraints.

No single efficiency metric suits every modality. A swimmer, burrower, flyer and microscopic cell face different constraints. Report the metric and denominator explicitly; do not compare unlike systems by a single unqualified “efficiency” score.

## 5. Control, sensing and embodied behaviour

Locomotion is not only a mechanical output. It is a closed interaction between body and environment.

Models may represent:
- central pattern generators and coupled oscillators;
- reflexive and feedback control;
- proprioception and distributed strain sensing;
- vision, flow sensing, pressure sensing, chemical sensing and tactile perception;
- predictive control and model-predictive control;
- reinforcement learning and imitation learning;
- morphology-driven or embodied control;
- decentralised and collective coordination.

A controller that receives the correct answer from hidden simulator state is not equivalent to an organism sensing its environment. The observation model, sensor placement, noise, latency, field of view and information constraints must be explicit. Likewise, a learned policy's success in one simulator is not evidence that the policy will transfer to a physically different environment.

## 6. Computational approaches

Different modalities call for different numerical methods. A useful simulation may couple several of them.

| Method | Principal use | Important limitations |
|---|---|---|
| Rigid-body and multibody dynamics | Articulated bodies, joints, gait and contact | Contact approximations and actuator models can dominate results |
| Finite-element methods (FEM) | Deformable bodies, tissue, shells and compliant structures | Computational cost; constitutive assumptions |
| Computational fluid dynamics (CFD) | Swimming, flight, jets and flow-mediated propulsion | Mesh resolution, turbulence closure and boundary conditions |
| Lattice Boltzmann methods (LBM) | Mesoscale fluid flows and complex boundaries | Validity depends on regime and discretisation |
| Immersed-boundary methods | Coupled flexible bodies and surrounding fluids | Resolution and coupling errors |
| Discrete-element methods (DEM) | Granular media, regolith and particulate substrates | Large particle counts and contact-law sensitivity |
| Material point methods (MPM) | Large deformation, granular and continuum materials | Numerical dissipation and constitutive calibration |
| Agent-based models | Collective movement and local interaction rules | Emergence can be sensitive to rules and scale |
| Cellular and continuum models | Cell migration, tissue movement and active matter | Coarse-graining can hide individual mechanisms |
| Neural and learned controllers | Adaptive policies and high-dimensional control | Distribution shift, interpretability and sim-to-real gap |

These methods are not interchangeable. A visually convincing animation can be produced without solving the mechanics that would make the movement possible. Conversely, a simplified model may be scientifically useful when its abstraction is explicit and the question is appropriately bounded.

### 6.1 Hybrid simulation

Many interesting locomotion problems require coupled solvers: a deforming organism interacting with fluid, sediment, terrain, chemical fields or other organisms. Hybrid models should document:

- which solver owns each state variable;
- how forces and fluxes cross solver boundaries;
- coupling frequency and time-step compatibility;
- conservation properties at interfaces;
- numerical stability and convergence tests;
- which interactions are omitted or approximated.

A coupling diagram and a conservation audit are often more informative than an elaborate rendering.

## 7. Demonstrations and comparative research

The following are useful starting points for a CX locomotion library. They are examples of research platforms and literature, not endorsements of any single simulator as a universal physical engine.

- **Legged locomotion and robotics:** [Learning-based legged locomotion: state of the art and future perspectives (2025)](https://doi.org/10.1177/02783649241312698) surveys model-based and learning-based approaches, simulation and deployment challenges.
- **Imitation learning for legged robots:** [Mirza and Singh (2025)](https://doi.org/10.3389/frobt.2025.1678567) reviews behaviour cloning, adversarial motion priors, diffusion approaches and sim-to-real concerns.
- **Soft robotics:** [Fundamentals of soft robot locomotion](https://pmc.ncbi.nlm.nih.gov/articles/PMC5454300/) reviews compliant structures and locomotion principles across soft robotic designs.
- **Animal locomotion:** R. McNeill Alexander, [*Principles of Animal Locomotion* (2003)](https://doi.org/10.2307/j.ctt4cg9j1), provides a broad treatment of walking, running, climbing, burrowing, gliding, flight and swimming.
- **Swimming control:** [Gordleeva et al. (2023), “Control of movement of underwater swimmers: Animals, simulated animates and swimming robots”](https://doi.org/10.1016/j.plrev.2023.10.037) connects biological control, central pattern generators, simulation and robotics.
- **Anguilliform swimming:** [“Form and function of anguilliform swimming” (2024)](https://pubmed.ncbi.nlm.nih.gov/39004428/) examines the relationship between body form, kinematics and hydrodynamics.
- **Bacterial motility:** [Wadhwa and Berg (2022), “Bacterial motility: machinery and mechanisms”](https://doi.org/10.1038/s41579-021-00626-4) surveys swimming and surface-associated motility mechanisms.
- **Flagellar behaviour:** [Grognot and Taute (2021)](https://doi.org/10.1016/j.mib.2021.02.005) discusses how flagellar architectures shape bacterial movement strategies.
- **Microbial locomotion physics:** [Henshaw et al. (2026), “Biophysics of Microbial Locomotion”](https://doi.org/10.1146/annurev-micro-042424-062430) reviews propulsion in fluids and along surfaces, including heterogeneous environments. This recent review is especially relevant to scale-dependent intuition.

## 8. A CX locomotion model: minimum scientific description

A model intended for scientific exploration should disclose, at minimum:

1. **Entity:** body plan, geometry, mass distribution, material properties and internal degrees of freedom.
2. **Environment:** medium composition, density, viscosity, pressure, temperature, gravity, terrain or substrate properties, and relevant fields.
3. **Mechanism:** how thrust, lift, traction, adhesion or other propulsive forces arise.
4. **Actuation and energy:** energy source, actuator limits, power budget and losses.
5. **Control:** state variables, sensors, observations, controller and feedback delays.
6. **Scale:** characteristic lengths, speeds, timescales and dimensionless regimes.
7. **Numerics:** governing equations, solver, discretisation, timestep, boundary conditions and coupling strategy.
8. **Validation:** analytical checks, benchmark cases, empirical comparison, convergence and sensitivity studies.
9. **Uncertainty:** parameter ranges, unmodelled effects and confidence in each claim.
10. **Provenance:** source data, software version, parameter origin and reproducible configuration.

A model may be useful without satisfying every item, but missing elements must be acknowledged and the claims narrowed accordingly.

## 9. Validation: from animation to physical credibility

Validation should proceed in layers:

- **Kinematic checks:** trajectories, gait timing, body deformation and geometric constraints.
- **Dynamic checks:** forces, torques, momentum exchange, contact behaviour and stability.
- **Energetic checks:** power, work, dissipation and energy conservation or balance.
- **Numerical checks:** convergence, timestep sensitivity, mesh or particle resolution and solver stability.
- **Empirical checks:** comparison with measured organisms, robotic platforms or controlled experiments where appropriate.
- **Transfer checks:** whether behaviour persists under changed parameters, substrates, disturbances and model implementations.

A simulator reproducing a reference trajectory does not necessarily reproduce the underlying mechanism. Fitting motion capture can establish kinematic resemblance while concealing incorrect forces, energetics or contact. Likewise, a controller that succeeds under idealised simulation may fail when sensor noise, actuator delay, material variability or unmodelled environmental effects are introduced.

Claims should therefore be graded: visually demonstrated; kinematically reproduced; dynamically consistent; empirically calibrated; independently validated; or experimentally realised. These are different achievements.

## 10. Research questions for CX

1. Which locomotion strategies become viable under atmospheric densities, fluid viscosities and gravitational fields unlike Earth's?
2. What body plans emerge when propulsion is optimised for granular, porous, elastic or chemically active substrates?
3. How do locomotion strategies change across Reynolds, Froude, Weber and other dimensionless regimes?
4. Can a single entity transition between walking, swimming, burrowing, gliding and other modes as environmental conditions change?
5. How do distributed sensing and local control produce robust movement in environments with poor visibility or unreliable gradients?
6. What energetic and ecological trade-offs arise between active propulsion, passive transport, buoyancy, environmental flow and collective movement?
7. Which forms of movement are possible for entities whose bodies are soft, modular, colonial, filamentous or otherwise unlike familiar animals?
8. How can a model distinguish locomotion from growth, deformation, migration of a pattern and transport by an external flow?
9. What is the simplest physically adequate model for each proposed locomotion regime?
10. Which simulated behaviours survive changes of solver, resolution, parameterisation and environmental conditions?

## 11. Relationship to the CX research taxonomy

Locomotion is a cross-domain research strand, not a new top-level domain.

| CX domain | Locomotion contribution |
|---|---|
| Xenomorphic world construction | Defines environmental conditions and substrates that constrain movement |
| Environmental systems and dynamics | Couples organisms, media, terrain, flows and fields |
| Possible life and ecological organisation | Investigates motility, dispersal, foraging, migration and collective behaviour |
| Computational exploration and discovery | Provides simulation, optimisation, control and comparative experiments |
| Model science and validation | Requires physical, numerical and empirical validation |
| Data and scientific infrastructure | Supports reusable body plans, material properties, environmental parameters, trajectories and benchmark datasets |

The central CX question is not simply, “Can this creature move?” It is: **given this environment, what forms of locomotion are physically possible, energetically sustainable, controllable and ecologically consequential—and what evidence would distinguish a genuine mechanism from a convincing animation?**

## Further reading

- Alexander, R. McN. (2003). [*Principles of Animal Locomotion*](https://doi.org/10.2307/j.ctt4cg9j1). Princeton University Press.
- Wadhwa, N. and Berg, H. C. (2022). [Bacterial motility: machinery and mechanisms](https://doi.org/10.1038/s41579-021-00626-4). *Nature Reviews Microbiology*, 20, 161–173.
- Ha, S. et al. (2025). [Learning-based legged locomotion: State of the art and future perspectives](https://doi.org/10.1177/02783649241312698). *The International Journal of Robotics Research*.
- Gordleeva, S. Yu. et al. (2023). [Control of movement of underwater swimmers: Animals, simulated animates and swimming robots](https://doi.org/10.1016/j.plrev.2023.10.037). *Physics of Life Reviews*, 47, 211–244.
- Henshaw, R. J. et al. (2026). [Biophysics of Microbial Locomotion](https://doi.org/10.1146/annurev-micro-042424-062430). *Annual Review of Microbiology*.
