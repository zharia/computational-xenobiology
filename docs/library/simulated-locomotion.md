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

## 7. Algorithm guide by locomotion modality

This section is intended as an entry point into the principal computational methods. The algorithms below do different jobs: some generate a gait or movement policy; some plan a path; some calculate forces and material response; others approximate the collective behaviour of many entities. A credible simulation often combines methods from several groups.

There is no single best algorithm for a modality. Selection depends on the physical regime, the scientific question, the required resolution and the available evidence.

### 7.1 Terrestrial, legged and substrate-supported movement

**Movement generation and control**

- **Central pattern generators (CPGs):** coupled nonlinear oscillators generate rhythmic limb signals. Phase coupling can coordinate alternating, synchronised or travelling-wave gaits. Useful for exploratory gait families and decentralised control; the oscillator does not by itself guarantee dynamically stable contact.
- **Raibert-style control:** separates hopping or running into forward-speed regulation through foot placement, body-height regulation through energy or thrust modulation, and attitude regulation. A valuable minimal controller for legged locomotion.
- **Spring-loaded inverted pendulum (SLIP):** reduces a running body to a point mass supported by a spring-like leg. It is a compact template for studying stance/flight transitions, gait stability and energetic exchange, not a detailed anatomical model.
- **Linear inverted pendulum model (LIPM) and zero-moment-point (ZMP) planning:** approximate centre-of-mass motion and support constraints for walking-pattern generation, particularly in bipedal systems.
- **Model-predictive control (MPC):** repeatedly optimises a finite-horizon motion plan using the latest state estimate. It can coordinate footholds, body motion and contact forces while responding to disturbances.
- **Whole-body control (WBC) and inverse dynamics:** solve for joint accelerations or torques subject to contact, balance and task constraints. Quadratic-programming formulations are common.
- **Trajectory optimisation and direct collocation:** optimise body states, control inputs and sometimes contact schedules over time. Useful for discovering gaits rather than merely tracking hand-authored ones.
- **Contact-implicit optimisation:** allows contact events to emerge from complementarity or relaxed contact constraints instead of prescribing every touchdown in advance. Numerically demanding; contact regularisation and convergence require scrutiny.

**Terrain and contact algorithms**

- **Friction cones and complementarity contact:** represent unilateral contact, non-penetration and frictional force limits.
- **Sequential impulse / projected Gauss–Seidel solvers:** practical iterative methods for rigid-body contact in real-time engines.
- **Signed-distance fields and height fields:** represent terrain geometry for collision queries and foothold selection.
- **Sampling-based planning (RRT, RRT*, PRM):** explore configuration space around obstacles. These are path-planning methods, not locomotion controllers; a dynamically feasible trajectory still has to be produced.

**Useful introductions and references**

- [Next-generation legged robot locomotion: a review on control techniques](https://pmc.ncbi.nlm.nih.gov/articles/PMC11639468/) — SLIP, MPC, WBC, virtual model control, CPGs and reinforcement learning.
- [Mechanism, actuation, perception, and control of highly dynamic multilegged robots](https://link.springer.com/article/10.1186/s10033-020-00485-9) — a broad survey of dynamic gait control.
- [Model predictive control of legged and humanoid robots: models and algorithms](https://doi.org/10.1080/01691864.2023.2168134) — reduced-order models and MPC formulations.
- [Learning-based legged locomotion: state of the art and future perspectives](https://doi.org/10.1177/02783649241312698) — learning methods, simulation and transfer challenges.

**Representative software and demonstrations:** [MuJoCo](https://mujoco.org/) provides articulated rigid-body dynamics and contact simulation; [Drake](https://drake.mit.edu/) provides modelling, planning and optimisation tools; [Pinocchio](https://stack-of-tasks.github.io/pinocchio/) provides rigid-body algorithms useful in model-based control. These are tools, not validated biological locomotion models out of the box.

### 7.2 Aquatic and fluid-borne movement

**Analytical and reduced-order propulsion models**

- **Resistive-force theory (RFT):** approximates local drag along a slender filament or body using anisotropic resistance coefficients. Particularly useful for low-Reynolds-number flagella and slender swimmers; it is not a general replacement for full fluid dynamics.
- **Slender-body theory:** estimates the hydrodynamic forces on thin filaments and bodies in viscous flow. Useful for flagella, cilia and elongated swimmers.
- **Lighthill elongated-body theory:** relates body-wave kinematics and reactive fluid forces for elongated fish-like swimmers.
- **Squirmer models:** replace a densely ciliated surface with a prescribed tangential slip-velocity field. This makes collective hydrodynamic interactions tractable without resolving every cilium.
- **Potential-flow and vortex models:** approximate inviscid or vortex-dominated propulsion where their assumptions are appropriate.

**Resolved fluid–structure simulation**

- **Immersed-boundary method (IBM):** couples a moving or deforming body to a fluid grid through force spreading and velocity interpolation. Especially useful when body geometry changes substantially.
- **Arbitrary Lagrangian–Eulerian (ALE) methods:** move a body-fitted mesh with the deforming interface; useful for detailed interfaces, but mesh distortion and remeshing can become difficult.
- **Lattice Boltzmann method (LBM):** evolves particle-distribution functions on a lattice to recover fluid behaviour. Useful for complex boundaries and some mesoscale flow problems; its numerical and physical regime must be checked.
- **Vortex-particle methods:** represent vorticity with moving particles and can be effective for wakes and unsteady propulsion.
- **Boundary-element methods:** reduce some Stokes-flow problems to boundary integral equations, particularly useful at low Reynolds number.

**Useful introductions and references**

- [Immersed Boundary Methods for Simulations of Biological Flows in Swimming and Flying Bio-Locomotion: A Review](https://www.mdpi.com/2076-3417/13/7/4208) — IBM formulations and fluid–structure coupling.
- [Using Computational and Mechanical Models to Study Animal Locomotion](https://pmc.ncbi.nlm.nih.gov/articles/PMC3475976/) — fish swimming, deforming-body solvers, vortex particles and granular comparisons.
- [Methods and Measures for Investigating Microscale Motility](https://pmc.ncbi.nlm.nih.gov/articles/PMC10755196/) — including squirmer models and microswimmer measurement.
- [Hydrodynamics of biomicroswimmers: a comprehensive review](https://doi.org/10.1016/j.euromechflu.2026.204529) — Stokes flow, scallop theorem, squirmer and dipolar swimmer models.

**Representative software:** [OpenFOAM](https://www.openfoam.com/) for CFD; [Palabos](https://palabos.unige.ch/) for LBM; [IBAMR](https://ibamr.github.io/) for immersed-boundary fluid–structure interaction. Their suitability depends on the problem and coupling requirements.

### 7.3 Aerial and atmospheric movement

- **Blade-element momentum theory (BEMT):** divides a rotor or propeller into blade elements and couples their forces to a momentum balance on the induced flow. Useful for rotorcraft, propellers and first-pass performance estimates; classical forms do not capture every unsteady or strongly separated flow.
- **Lifting-line and vortex-lattice methods:** represent lifting surfaces through bound and trailing vortices. Useful for efficient wing and lifting-surface analysis under appropriate assumptions.
- **Unsteady vortex methods:** track shed vorticity and wake interactions, valuable for flapping wings and vortex-dominated flight.
- **Quasi-steady aerodynamic models:** estimate forces from instantaneous wing kinematics and empirical or semi-empirical coefficients. Computationally economical, but can miss history-dependent wake effects.
- **Navier–Stokes CFD with moving/deforming boundaries:** resolves unsteady flow around flapping wings and bodies. IBM, ALE, overset meshes and LBM are possible numerical approaches.
- **Gliding and soaring optimisation:** formulate lift, drag, wind and energy as trajectory-optimisation or optimal-control problems. Dynamic soaring requires a spatially and temporally varying wind field, not a constant-wind glide model.
- **Flight control:** nonlinear feedback, gain scheduling, MPC and attitude estimation can be used for stability and manoeuvring; learned policies are another option but require robustness tests under changed atmospheric conditions.

**Useful introductions and references**

- [Vortices and Forces in Biological Flight: Insects, Birds, and Bats](https://doi.org/10.1146/annurev-fluid-120821-032304) — unsteady flapping aerodynamics, leading-edge vortices, wake vortices, CFD and reduced-order models.
- [Bio-inspired Flapping Wing Aerodynamics: A Review](https://ris.utwente.nl/ws/portalfiles/portal/484545701/s41745-024-00420-0.pdf) — unsteady mechanisms and computational approaches including dynamic meshes, IBM and LBM.
- [Immersed Boundary Methods for Simulations of Biological Flows](https://www.mdpi.com/2076-3417/13/7/4208) — methods shared by swimming and flying systems.

**Representative software:** [OpenFOAM](https://www.openfoam.com/) and [SU2](https://su2code.github.io/) support computational flow analysis; [QBlade](https://qblade.org/) is a specialist open-source environment for wind-turbine aerodynamics and BEM-based analysis, useful as a methodological example rather than a biological-flight simulator.

### 7.4 Interfacial and surface-tension locomotion

- **Advection–diffusion–reaction models for surfactants:** evolve surface-active chemical concentration along an interface, including transport, diffusion and release or reaction.
- **Marangoni stress models:** couple surface-tension gradients to tangential interfacial stress and fluid motion. The equation of state linking concentration, temperature or composition to surface tension is a crucial model assumption.
- **Free-surface Navier–Stokes solvers:** calculate bulk flow and interface motion; volume-of-fluid (VOF), level-set and front-tracking methods are common interface-capturing or interface-tracking approaches.
- **Phase-field methods:** represent interfaces as diffuse transition layers and can handle changes in topology, wetting and multiphase interactions.
- **Contact-line and wetting models:** impose contact-angle or dynamic contact-line laws; numerical treatment is delicate because idealised continuum models can be singular at moving contact lines.
- **Capillary and elastocapillary models:** couple surface energy, geometry and deformation to investigate capillary walking, adhesion and movement on films.

**Useful introduction and reference**

- [Lauga and Davis (2012), “Viscous Marangoni propulsion”](https://doi.org/10.1017/jfm.2011.484) derives a low-Reynolds-number model coupling surfactant concentration, surface tension and propulsion speed. It is a particularly clear analytical starting point.

### 7.5 Granular, porous and deformable-medium locomotion

- **Discrete Element Method (DEM):** resolves individual grains and their contact, friction, restitution and collision dynamics. It is the most direct route to grain-scale mechanisms, but expensive at large particle counts and sensitive to contact-law calibration.
- **Granular Resistive Force Theory (RFT):** estimates local forces on an intruder from its orientation and motion through a granular bed. It provides fast reduced-order predictions and can guide gait optimisation; it is empirical or regime-dependent rather than universally exact.
- **Frictional continuum and plasticity models:** represent granular matter through stress, strain, yield and flow laws, including μ(I)-type rheology in suitable dense-flow regimes.
- **Material Point Method (MPM):** combines Lagrangian material points with a background grid, useful for large deformation, soil failure and coupled solid–fluid problems.
- **Peridynamics and fracture models:** can investigate movement that depends on breaking, opening or exploiting cracks in cohesive materials.
- **Pore-network and lattice models:** approximate transport through connected pore spaces when individual grains are unnecessary and pore geometry is the dominant constraint.

**Useful introductions and references**

- [Hosoi and Goldman (2015), “Beneath Our Feet: Strategies for Locomotion in Granular Media”](https://doi.org/10.1146/annurev-fluid-010313-141324) — biological strategies, reduced models and granular regimes.
- [Slonaker et al. (2017), “General scaling relations for locomotion in granular media”](https://doi.org/10.1103/PhysRevE.95.052901) — dimensionless scaling supported by experiments and DEM simulations.
- [Using Computational and Mechanical Models to Study Animal Locomotion](https://pmc.ncbi.nlm.nih.gov/articles/PMC3475976/) — comparison of DEM and granular RFT.

**Representative software:** [Project Chrono](https://projectchrono.org/) includes granular and multibody simulation capabilities; [LIGGGHTS](https://www.cfdem.com/liggghts-open-source-discrete-element-method-particle-simulation-code) is a DEM implementation; [Anura3D](https://www.anura3d.com/) is an MPM research and engineering code.

### 7.6 Microscale, cellular and microbial motility

- **Stokes-flow solvers:** at sufficiently low Reynolds number, inertial terms can be neglected and the Stokes equations used. Boundary-element and singularity methods can make these problems efficient.
- **Slender-body and regularised-Stokeslet methods:** approximate hydrodynamic interactions of filaments, flagella and cilia.
- **Squirmer models:** coarse-grain dense ciliary propulsion into an effective surface slip field.
- **Elastic-filament and elastohydrodynamic models:** couple filament bending, internal motor forcing and viscous drag to generate ciliary or flagellar waveforms.
- **Phase-field models:** represent a deforming cell boundary with a continuous order parameter; useful for cell shape change, protrusion and migration.
- **Cellular Potts models (CPM):** represent cells as collections of lattice sites whose rearrangements minimise an effective energy. Useful for adhesion, shape, migration and collective tissue behaviour; lattice artefacts and parameter interpretation matter.
- **Immersed-boundary cell models:** couple an explicit deformable cell boundary to surrounding fluid and internal mechanics.
- **Vertex models:** represent epithelial or tissue cells through polygonal or polyhedral boundaries, useful for collective rearrangement and tissue-scale migration.
- **Reaction–diffusion and mechanochemical coupling:** couple chemical signalling, actin dynamics, polarity and mechanical deformation; essential when the question concerns how motility is generated rather than only how a prescribed cell moves.

**Useful introductions and references**

- [A Comparison of Computational Models for Eukaryotic Cell Shape and Motility](https://pmc.ncbi.nlm.nih.gov/articles/PMC3531321/) — moving-boundary methods including Lagrangian markers, level sets, phase fields and CPM.
- [Methods and Measures for Investigating Microscale Motility](https://pmc.ncbi.nlm.nih.gov/articles/PMC10755196/) — experimental and modelling approaches, including squirmer formulations.
- [Twist and turn: elastohydrodynamics of microscale active fibres](https://doi.org/10.1140/epjs/s11734-024-01376-z) — accessible introduction to discrete and continuum models of cilia and flagella.
- [Mathematical Modeling of Mucociliary Clearance: A Mini-Review](https://pmc.ncbi.nlm.nih.gov/articles/PMC6678682/) — rod, slender-body, spring-network and fluid-coupling models.

### 7.7 Collective and distributed locomotion

- **Boids / Reynolds rules:** local separation, alignment and cohesion rules generate flock-like motion. Excellent for interactive demonstrations and qualitative exploration, but not a physical law or a complete animal model.
- **Vicsek model:** self-propelled particles align their direction with neighbours, with noise. A minimal model for collective order and transitions between disordered and ordered motion.
- **Cucker–Smale model:** agents adjust velocities through distance-weighted alignment; useful for mathematical analysis of consensus and flocking.
- **Olfati-Saber flocking control:** graph-based distributed control with attraction, repulsion and alignment terms, including obstacle and leader/follower structures.
- **Social-force models:** represent attraction, repulsion and obstacle avoidance as effective forces; useful for crowd-like or group motion but require careful calibration.
- **Graph-Laplacian consensus and distributed MPC:** coordinate agents through local communication and constrained optimisation.
- **Hydrodynamic and active-matter models:** couple self-propelled particles to fluid flow, orientational fields or density fields; appropriate when collective movement changes the medium or is mediated by it.
- **Metachronal-wave models:** couple oscillators representing cilia or appendages so that phase waves emerge across a surface.

**Useful introductions and references**

- [Collective motion](https://doi.org/10.1016/j.physrep.2012.03.004) — broad review of observations, mathematical methods and simulation models.
- [State-of-the-Art Flocking Strategies for the Collective Motion of Multi-Robots](https://www.mdpi.com/2075-1702/12/10/739) — Vicsek, Cucker–Smale, Olfati-Saber and distributed multi-robot control.
- [Flocking dynamics of agents moving with a constant speed and a randomly switching topology](https://www.cambridge.org/core/journals/european-journal-of-applied-mathematics/article/flocking-dynamics-of-agents-moving-with-a-constant-speed-and-a-randomly-switching-topology/5DA18B6EDAAEA5D629832698B794D305) — modern analysis of local-interaction flocking.

### 7.8 Exotic and non-terrestrial locomotion: derive before selecting

There is no established algorithm library for hypothetical organisms moving through every conceivable medium. CX should therefore compose models from the relevant physics rather than attach familiar animal controllers to unfamiliar worlds.

A defensible workflow is:

1. Identify the momentum-exchange mechanism: contact, fluid reaction, expelled mass, or coupling to a field.
2. Identify the medium's constitutive behaviour: Newtonian, non-Newtonian, granular, porous, viscoelastic, ionised or multiphase.
3. Determine dominant dimensionless regimes and characteristic timescales.
4. Select a solver for the medium and a mechanics model for the body.
5. Couple actuation, sensing and control to the physical state.
6. Test conservation laws, limiting cases and parameter sensitivity before interpreting emergent behaviour.

For example, a hypothetical swimmer in a highly viscous cryogenic liquid might begin with Stokes or non-Newtonian creeping-flow equations and a low-Reynolds-number propulsion model. A burrower in cohesive regolith might require DEM or a calibrated continuum/plasticity model. A plasma-coupled concept would need a defensible electromagnetic force and energy-transfer model; a conventional fluid locomotion algorithm alone would not suffice.

### 7.9 A practical algorithm-selection matrix

| Research question | First algorithmic candidate | Escalate to |
|---|---|---|
| Can a legged body find a stable gait? | CPG or SLIP template | MPC, WBC, trajectory optimisation |
| Can it traverse irregular terrain? | Rigid-body contact and foothold planning | Contact-implicit optimisation; deformable terrain |
| How does a fish-like body generate thrust? | Elongated-body or reduced hydrodynamic model | IBM/ALE fluid–structure interaction |
| How does a flapping wing generate lift? | Quasi-steady or vortex model | Unsteady CFD with moving boundaries |
| Can a body move across a liquid interface? | Surfactant transport plus Marangoni stress | Coupled free-surface multiphase solver |
| Can an entity burrow through sand? | Granular RFT | DEM or calibrated continuum/MPM |
| How does a cell change shape as it migrates? | Phase-field or CPM | Mechanochemical fluid–structure coupling |
| How do cilia propel a microswimmer? | Squirmer or slender-body model | Resolved elastohydrodynamic cilia |
| How does a swarm organise? | Vicsek or Boids | Cucker–Smale, graph control, active matter and hydrodynamics |

This matrix is a starting point, not an automatic model-selection rule. The simplest adequate model is preferable to the most elaborate available solver, provided it answers the question and its limitations are explicit.

## 8. Demonstrations and comparative research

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

## 9. A CX locomotion model: minimum scientific description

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

## 10. Validation: from animation to physical credibility

Validation should proceed in layers:

- **Kinematic checks:** trajectories, gait timing, body deformation and geometric constraints.
- **Dynamic checks:** forces, torques, momentum exchange, contact behaviour and stability.
- **Energetic checks:** power, work, dissipation and energy conservation or balance.
- **Numerical checks:** convergence, timestep sensitivity, mesh or particle resolution and solver stability.
- **Empirical checks:** comparison with measured organisms, robotic platforms or controlled experiments where appropriate.
- **Transfer checks:** whether behaviour persists under changed parameters, substrates, disturbances and model implementations.

A simulator reproducing a reference trajectory does not necessarily reproduce the underlying mechanism. Fitting motion capture can establish kinematic resemblance while concealing incorrect forces, energetics or contact. Likewise, a controller that succeeds under idealised simulation may fail when sensor noise, actuator delay, material variability or unmodelled environmental effects are introduced.

Claims should therefore be graded: visually demonstrated; kinematically reproduced; dynamically consistent; empirically calibrated; independently validated; or experimentally realised. These are different achievements.

## 11. Research questions for CX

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

## 12. Relationship to the CX research taxonomy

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
