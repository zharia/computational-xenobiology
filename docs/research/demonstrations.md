# Computational demonstrations

## CX Locomotion Laboratory

The [CX Locomotion Laboratory](../labs/locomotion/index.md) provides interactive, scientifically annotated comparisons of substrate gait kinematics, low-Reynolds-number squirmer propulsion and granular undulation. The experiments use independent model formulations and a shared scientific description; they are exploratory demonstrations, not validated organism simulators.


Computational demonstrations make the methods and possibilities of CX tangible. They provide interactive systems to inspect, question and learn from—but their scientific status must be assessed independently of their visual or computational sophistication.

## Chronos Aquarium: a hyperdimensional aquatic ecosystem

<figure markdown>
  [![Chronos Aquarium simulation](https://raw.githubusercontent.com/zharia/UEWS_experiments_hyperdimensional_boids/main/public/assets/images/chronos-aquarium-2026-12-11T23-35-07.png)](https://zharia.github.io/UEWS_experiments_hyperdimensional_boids/)
  <figcaption>Chronos Aquarium — an interactive procedural aquatic ecosystem with a four-dimensional world model.</figcaption>
</figure>

[**Explore the live Chronos Aquarium →**](https://zharia.github.io/UEWS_experiments_hyperdimensional_boids/)

[Source repository and technical documentation](https://github.com/zharia/UEWS_experiments_hyperdimensional_boids)

Chronos Aquarium is an interactive computational ecosystem built with TypeScript, React, Three.js and custom GLSL shaders. Its systems include:

- A continuous fourth spatial coordinate used to organise changing biomes, terrain and temporal slices.
- Procedural marine organism morphology and locomotion.
- Reef, benthic and pelagic ecological assemblages.
- Internal-wave dynamics, underwater weather and volumetric biogeochemical fields.
- Evolving geological features and a GPU-based lava model.
- Interactive inspection of organisms, ecological relationships and simulation state.

### Why it is relevant to CX

The project is a useful technical and conceptual example of treating an environment as an interconnected computational system rather than as a decorative scene. It brings together environmental fields, geological structure, organisms, ecological relationships and interactive exploration.

It can inform CX work on:

- Coupling environmental processes with ecological organisation.
- Procedural construction of organisms and environmental structures.
- Interactive exploration and inspection of simulated worlds.
- Multi-scale computational representations and visualisation.
- The architecture of complex, evolving virtual environments.

### Scientific status and limitations

This demonstration should be read as a computational and exploratory artefact, not as a validated physical model of an actual ocean or a demonstrated four-dimensional physical ecosystem. Its own technical documentation describes a mixture of established modelling ideas, implementation-specific constructions and speculative extensions.

In particular, a fourth coordinate used as a continuous simulation dimension is a modelling choice; it does not, by itself, establish an additional physical spatial dimension. Likewise, the presence of named physical processes or literature-inspired equations does not establish that every coupling, parameterisation or emergent behaviour has been independently validated.

For CX research, the project is therefore best treated as a **computational demonstration and constrained speculative sandbox**, with individual components assessed separately according to their equations, assumptions, parameter provenance, verification and empirical validation.

The governing standard remains: inspect the model, identify what it actually computes, distinguish implemented behaviour from physical evidence, and reproduce claims before relying on them.
