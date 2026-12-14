# Lenia and its variants

**Research area:** Artificial life, continuous cellular automata, morphogenesis and generative systems  
**CX mapping:** CX-LIF, CX-ENV, CX-EXP, CX-MOD and CX-WLD  
**Status:** Curated research introduction; living reference page

Lenia is one of the most productive computational laboratories for investigating unfamiliar forms of organised behaviour. It takes the cellular automaton beyond binary cells and rigid local rules, allowing smooth fields, extended interactions and nonlinear growth dynamics to generate persistent, mobile and morphologically diverse patterns.

For Computational Xenobiology, Lenia is valuable not because it proves that digital creatures are alive, but because it makes the space of possible forms experimentally accessible. It gives us a way to ask how unfamiliar morphologies arise, what sustains them, how they interact, and how changing the rules changes the kinds of worlds that can exist.

## Explore Lenia

<div class="grid cards" markdown>

-   **Run the original interactive simulation**

    Explore the field, load preset forms, change kernels and growth functions, perturb patterns, and inspect simulation statistics.

    [Launch Lenia in your browser](https://chakazul.github.io/Lenia/JavaScript/Lenia.html){ .md-button .md-button--primary }

-   **Follow the original tutorial**

    Work through the transition from Conway's Game of Life to continuous cellular automata, with executable notebook cells.

    [Open the From Conway to Lenia notebook](https://colab.research.google.com/github/OpenLenia/Lenia-Tutorial/blob/main/Tutorial_From_Conway_to_Lenia_%28w_o_results%29.ipynb){ .md-button }

-   **Explore the source code**

    Implementations and research materials in JavaScript, Python, MATLAB, R and Jupyter.

    [Open the Lenia repository](https://github.com/Chakazul/Lenia){ .md-button }

-   **Visit the Lenia portal**

    The creator's central index of papers, demonstrations, talks, collaborations and research directions.

    [Open the Lenia portal](https://chakazul.github.io/lenia.html){ .md-button }

</div>

The original browser simulation is an external application. It opens in its own page rather than being embedded here, so its controls and rendering remain available without being constrained by the CX documentation layout.

## 1. From Conway to Lenia

Conway's Game of Life uses a discrete lattice, binary cell states and a local transition rule. Each cell is either occupied or empty; at each update, it becomes occupied or empty according to the number of occupied neighbours.

Lenia relaxes these constraints:

- **State:** cell values are continuous rather than binary.
- **Neighbourhood:** interactions are mediated by spatial kernels, rather than only a small fixed neighbourhood.
- **Space:** the formalism is continuous-space in conception, while practical simulations evaluate it on finite grids.
- **Time:** the dynamics admit a continuous-time formulation, while numerical implementations advance in finite timesteps.
- **Update:** a smooth growth function converts the local neighbourhood field into a change in state.

The result is a continuous cellular automaton (CCA): a spatially extended dynamical system whose simple local update mechanics can produce surprisingly elaborate global behaviour.

Lenia emerged from a sequence of experiments with cellular automata and their continuous generalisations. Its characteristic moving pattern, **Orbium**, is often compared with Conway's glider: both are localised configurations that propagate while retaining an identifiable form. The analogy is useful, but the underlying rules and dynamics differ.

## 2. How the model works

At a high level, Lenia has three principal ingredients:

1. A state field describing the current configuration.
2. A kernel that aggregates information from a surrounding region.
3. A growth function that converts the aggregated neighbourhood value into local growth or decay.

For a single-channel formulation, a schematic update is:

\[
u(\mathbf{x},t) = (K * A)(\mathbf{x},t)
\]

\[
\frac{\partial A(\mathbf{x},t)}{\partial t}
= G\big(u(\mathbf{x},t)\big)
\]

Here:

- \(A(\mathbf{x},t)\) is the state field.
- \(K\) is a spatial interaction kernel.
- \(*\) denotes convolution.
- \(u\) is the neighbourhood field.
- \(G\) is a nonlinear growth function.

A numerical implementation approximates this evolution on a finite grid, with a chosen spatial resolution and timestep. The kernel is commonly radially structured, often with one or more annular bands. The growth function commonly favours a range of neighbourhood values: values near a preferred range encourage growth, while values outside it produce decay.

The balance between interaction geometry, growth response, resolution and timestep determines which structures persist, move, rotate, split, collide or disappear.

This is a schematic account, not a substitute for the exact equations and implementation details of a particular Lenia variant. Multi-kernel and multi-channel systems generalise the state and interaction structure.

### What to inspect in the original demo

When using the [interactive simulation](https://chakazul.github.io/Lenia/JavaScript/Lenia.html), do not merely watch the creatures. Change one factor at a time and observe the consequences:

- Load a known soliton such as Orbium.
- Alter the growth function's centre and width.
- Change the kernel profile or its radial bands.
- Change the interaction radius and spatial resolution.
- Perturb, move or rotate the initial configuration.
- Inspect the field and neighbourhood calculations, where available.
- Observe whether a pattern recovers, changes identity, fragments or disappears.

This turns the demonstration into a small experiment. Record the initial configuration, parameters, numerical settings and observed outcome if the result is to be compared or reproduced.

## 3. What Lenia demonstrates

The original Lenia work catalogued hundreds of life-like patterns across multiple families. Reported behaviours and morphologies include:

- persistent, spatially localised forms;
- self-organised structures with bilateral or radial symmetry;
- translation, rotation and other locomotor dynamics;
- interactions and collisions between patterns;
- recovery from some perturbations;
- complex and sometimes chaotic behaviour.

These behaviours are interesting because they arise from the model's generative rules rather than from a hand-authored animation of each organism.

However, terms such as *self-repair*, *individuality*, *species* and *life form* are descriptive or operational labels within an artificial-life research programme. Their use does not settle whether a pattern satisfies a general definition of life. Each proposed property requires an explicit test.

## 4. Principal variants and related extensions

SmoothLife, developed by Stephan Rafler, is an important precursor rather than a Lenia variant. It explored continuous-valued states and smooth spatial and temporal updates, helping establish the design space from which Lenia emerged. The original Lenia demo itself includes comparisons with SmoothLife and Conway's Game of Life.

- Rafler, S. (2011). [Generalization of Conway's Game of Life to a continuous domain — SmoothLife](https://arxiv.org/abs/1111.1567).

The Lenia family is not a single immutable algorithm. Several extensions alter its dimensionality, update dynamics, interaction channels, conservation properties or relationship to physical processes. Other projects use Lenia as a substrate for search, learning or analysis rather than changing the core automaton itself.

### Original Lenia

**Chan (2019)** introduced the system as a continuous cellular automaton for artificial life. The defining ingredients are continuous-valued states, spatial convolution kernels and nonlinear growth functions.

The original paper is the essential starting point for understanding the model, its parameterisation and its catalogue of emergent morphologies.

- Chan, B. W.-C. (2019). [Lenia: Biology of Artificial Life](https://doi.org/10.25088/ComplexSystems.28.3.251). *Complex Systems*, 28(3), 251–286.
- [arXiv preprint](https://arxiv.org/abs/1812.05433).

### Lenia and Expanded Universe

**Chan (2020)** extends the framework through higher-dimensional spaces, multiple kernels and multiple channels. These extensions widen the range of possible morphologies and interactions, including reported self-replicating patterns and more differentiated, cooperative structures.

The dimensional extension is especially relevant to CX. A simulation may have two, three, four or more spatial coordinates as a mathematical construction. This does not imply that the physical environment has the same dimensionality. The dimensionality of a model must be kept distinct from the dimensionality of the world it is intended to represent.

- Chan, B. W.-C. (2020). [Lenia and Expanded Universe](https://doi.org/10.1162/isal_a_00297). *Artificial Life Conference Proceedings*, 32, 221–229.
- [arXiv preprint](https://arxiv.org/abs/2005.03742).
- [Expanded Universe presentation](https://youtu.be/HT49wpyux-k).

### Asymptotic Lenia

**Kawaguchi, Suzuki, Arita and Chan (2021)** investigate an asymptotic approach to the state-update rule. Rather than relying only on the conventional finite-step update, the formulation studies smoother limiting dynamics and the patterns they support.

This is important both mathematically and numerically: the update rule is not a superficial implementation detail. It helps determine the dynamical system being studied, its stability properties and the interpretation of its trajectories.

- Kawaguchi, T., Suzuki, R., Arita, T. and Chan, B. W.-C. (2021). [Introducing Asymptotics to the State-Updating Rule in Lenia](https://doi.org/10.1162/isal_a_00425). *Artificial Life Conference Proceedings*.
- [Asymptotic Lenia presentation](https://www.youtube.com/watch?v=jwAqkMJzCJA).

### Flow-Lenia

**Plantec et al.** developed Flow-Lenia as a mass-conservative extension. It introduces a flow-based formulation and localises parameters of the update rules within the evolving system. This addresses an important limitation of conventional Lenia: patterns sharing a world generally operate under the same global rule set.

Localised rule parameters allow different regions or artificial species to carry distinct dynamical characteristics, creating a route towards multispecies systems and intrinsic evolutionary change.

The research developed from a 2023 conference paper into a 2025 journal article. The later work reports spatially localised patterns with complex behaviour and studies evolutionary dynamics. It is a significant step towards open-ended evolution, but it should not be described as proof that open-ended evolution has been solved.

- Plantec, E. et al. (2023). [Flow-Lenia: Towards Open-Ended Evolution in Cellular Automata through Mass Conservation and Parameter Localization](https://research.google/pubs/flow-lenia-towards-open-ended-evolution-in-cellular-automata-through-mass-conservation-and-parameter-localization/). ALIFE 2023.
- Plantec, E. et al. (2025). [Flow-Lenia: Emergent Evolutionary Dynamics in Mass Conservative Continuous Cellular Automata](https://doi.org/10.1162/artl_a_00471). *Artificial Life*, 31(2), 228–248.
- [2025 preprint](https://arxiv.org/abs/2506.08569).

### Particle Lenia and energy-based formulations

Particle Lenia explores a particle-based perspective and energy-based formulations of Lenia-like dynamics. It is useful as a comparison because it asks how organism-like patterns and interactions can be expressed when the computational representation is not simply a continuous density field on a grid.

The relationship between particle and field descriptions is a productive CX question: which behaviours depend on the representation, and which persist across different formulations?

- [Particle Lenia research article and interactive material](https://google-research.github.io/self-organising-systems/particle-lenia/).
- [Interactive Particle Lenia demonstration](https://znah.net/lenia/).

### Glaberish and generalised life-like cellular automata

**Glaberish** generalises the continuously valued cellular-automaton framework towards arbitrary life-like cellular automata. It is relevant as a boundary case: rather than treating Lenia's particular kernel and growth choices as definitive, it explores a broader design space of continuous-valued local rules.

- Davis, Q. T. and Bongard, J. (2022). [Glaberish: Generalizing the Continuously-Valued Lenia Framework to Arbitrary Life-Like Cellular Automata](https://doi.org/10.1162/isal_a_00530) and [arXiv preprint](https://arxiv.org/abs/2205.10463). The [YUCA research library](https://rivesunder.github.io/yuca/) collects Glaberish and related continuous-automaton work.

### Search, learning and sensorimotor extensions

A substantial body of research uses Lenia as a test environment for automated discovery. These works do not necessarily define new Lenia dynamics; they develop methods for finding, classifying or training behaviours within the system.

Relevant directions include:

- **Intrinsically motivated exploration:** automated discovery of diverse patterns without specifying every desired outcome in advance.
- **Hierarchical exploratory search:** latent modules and staged discovery in morphogenetic systems.
- **Quality-diversity search:** discovering repertoires of behaviours rather than optimising a single target.
- **Sensorimotor agency:** studying whether virtual creatures can acquire behaviours through interaction with their environment.
- **Differentiable Lenia:** using differentiable dynamics and optimisation to investigate sensorimotor capabilities.

Selected sources:

- Reinke, C., Etcheverry, M. and Oudeyer, P.-Y. (2020). [Intrinsically Motivated Discovery of Diverse Patterns in Self-Organizing Systems](https://openreview.net/forum?id=rkg6sJHYDr).
- Etcheverry, M., Moulin-Frier, C. and Oudeyer, P.-Y. (2020). [Hierarchically Organized Latent Modules for Exploratory Search in Morphogenetic Systems](https://arxiv.org/abs/2007.01195).
- Hamon, G. et al. (2022 onward). [Learning sensorimotor agency in cellular automata — research overview and materials](https://developmentalsystems.org/).
- [Lenia portal: papers, collaborations and demonstrations](https://chakazul.github.io/lenia.html).

## 5. Comparison at a glance

| Family or extension | Principal change | CX research value |
|---|---|---|
| Original Lenia | Continuous state, kernel interactions and nonlinear growth | Baseline study of artificial morphology and persistent patterns |
| Expanded Universe | Higher dimensions, multiple kernels and channels | Dimensionality, differentiated organisation and richer interactions |
| Asymptotic Lenia | Alternative limiting/update dynamics | Stability, continuous-time analysis and dynamical-systems theory |
| Flow-Lenia | Mass-conservative flow and localised rule parameters | Multispecies interaction, conservation and evolutionary dynamics |
| Particle Lenia | Particle-based and energy-oriented representation | Representation independence and links to physical modelling |
| Glaberish | Broader family of continuous-valued life-like rules | Generalisation and comparison across rule systems |
| Search and sensorimotor research | Automated discovery, behavioural search and learning | Exploration, agency tests and open-endedness research |

These are not all equivalent kinds of “variant”. Some alter the mathematical dynamics; others alter the representation; still others add methods for discovering or analysing patterns. CX should preserve that distinction when comparing results.

## 6. What Lenia does not establish

Lenia is a mathematical and computational artificial-life system. Its value should not be diminished by demanding that it already be a physical biosphere; equally, its results must not be promoted into claims it does not support.

In particular:

- A persistent pattern is not automatically alive.
- Self-repair after a perturbation is not necessarily biological regeneration.
- Self-replication in a formal automaton is not reproduction under terrestrial biological criteria.
- Multiple interacting patterns do not automatically constitute an ecosystem.
- Complexity, symmetry, locomotion or apparent goal-directed behaviour do not establish agency or consciousness.
- A continuous state variable is not automatically a physical concentration or density.
- A convolution kernel is not automatically a physical force, transport law or interaction potential.
- Numerical stability does not establish physical validity.

The original browser demonstration assigns illustrative units to some quantities. Such labels do not by themselves establish a physical calibration. Any CX model that makes a physical claim must define its quantities, dimensions, units, scales, mechanisms and conservation properties independently.

## 7. Why Lenia belongs in Computational Xenobiology

Lenia is directly relevant to the CX mandate because it lets us investigate the emergence of unfamiliar organisation across different representations and spatial dimensions.

Its greatest value is as an experimental bridge:

- from discrete automata to continuous fields;
- from isolated patterns to interacting populations;
- from globally fixed rules towards localised and evolving rule parameters;
- from visual morphology towards measurable dynamical properties;
- from abstract artificial life towards questions about physical substrates and environmental constraints.

Lenia does not itself construct a physically realistic xenomorphic environment. It provides a formal laboratory in which candidate forms of organisation can be discovered and characterised before asking what physical mechanisms, if any, could realise analogous behaviour.

### Research questions for CX

1. Which morphologies are robust attractors, metastable structures, propagating waves or transient configurations?
2. How do spatial dimension, topology, kernel geometry, interaction range and update semantics constrain the possible forms?
3. Which behaviours survive changes in numerical resolution, timestep and implementation?
4. Can localised rules and conserved flows support ecological interactions, niche formation and co-evolution?
5. What operational tests distinguish persistence, self-maintenance, self-repair, reproduction, adaptation and evolution?
6. Which features remain invariant when the same system is represented as a field, particles, graphs or another substrate?
7. Can Lenia-like dynamics be coupled to physically meaningful energy, matter and information flows?
8. What is required to move from a mathematically interesting artificial-life system to a physically plausible model of an unfamiliar environment?

## 8. Primary resources

- [Bert Chan's Lenia portal](https://chakazul.github.io/lenia.html) — primary project index, demonstrations, code and research history.
- [Original Lenia browser simulation](https://chakazul.github.io/Lenia/JavaScript/Lenia.html) — interactive exploration of the original model.
- [Lenia source repository](https://github.com/Chakazul/Lenia) — implementations and source material.
- [OpenLenia tutorial notebook](https://colab.research.google.com/github/OpenLenia/Lenia-Tutorial/blob/main/Tutorial_From_Conway_to_Lenia_%28w_o_results%29.ipynb) — guided introduction.
- [Encyclopedia of Artificial Life: Lenia](https://alife.org/encyclopedia/software-platforms/lenia/) — concise overview and selected references.
- [Flow-Lenia 2025 publication record](https://pubmed.ncbi.nlm.nih.gov/40298480/) — bibliographic record and abstract.

## 9. CX research position

Lenia and its variants should be treated as a major artificial-life research family within the computational cosmologies and generative ontologies strand. The original model provides a baseline; its variants expose different choices about dimension, dynamics, representation, conservation and rule localisation; discovery methods expose the space of possible behaviours.

The next scientific step is not simply to generate more visually striking creatures. It is to characterise their dynamics, test their robustness, identify what they conserve, establish how they interact, and determine which properties survive changes in representation or substrate.

That is where Lenia becomes especially valuable to CX: not as a digital imitation of terrestrial biology, but as a disciplined way to explore forms of organisation that terrestrial biology may never have produced.
