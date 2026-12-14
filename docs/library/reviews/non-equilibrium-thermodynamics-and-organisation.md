# CX-LIT-0002 — Non-equilibrium thermodynamics and the emergence of organisation

**Review status:** First-pass critical synthesis  
**Review date:** 14 December 2026  
**Review confidence:** Moderate for the physical foundations; low-to-moderate for extrapolations to abiogenesis and unfamiliar environments  
**CX mapping:** CX-ENV, CX-LIF, CX-MOD; supporting relevance to CX-WLD and CX-EXP  
**Evidence class:** The underlying thermodynamic principles are empirically anchored; particular origin-of-life pathways remain reconstructed, physically plausible extrapolations or constrained hypotheses.

## Research question

Under what physical and chemical conditions can matter form, maintain and transform persistent organised states while continuously exchanging energy and matter with an environment?

The question has two parts that must not be conflated:

1. **Physical possibility:** what kinds of structures and dynamics are compatible with conservation laws, thermodynamics, kinetics and transport?
2. **Biological significance:** what additional properties—such as bounded self-maintenance, reproduction, heredity, adaptation and evolvability—distinguish living organisation from other dissipative phenomena?

Non-equilibrium thermodynamics is indispensable to the first question. It does not, by itself, settle the second.

## 1. Conceptual foundation: open systems and entropy balance

An open system exchanges energy and/or matter with its surroundings. Its internal entropy need not increase monotonically: it can maintain or create local organisation while exporting entropy and consuming free energy. The second law applies to the total system and environment, not as a prohibition on local structure.

A useful bookkeeping form is:

\[
\frac{dS_{\mathrm{sys}}}{dt}
= \dot S_{\mathrm{in}}-\dot S_{\mathrm{out}}+\dot S_{\mathrm{prod}},
\qquad \dot S_{\mathrm{prod}}\geq 0.
\]

The precise definitions of entropy flow and production depend on the chosen system boundary and thermodynamic description. In a local continuum formulation, the corresponding balance is commonly written:

\[
\frac{\partial s}{\partial t}+\nabla\cdot\mathbf J_s=\sigma,
\qquad \sigma\geq 0,
\]

where \(s\) is entropy density, \(\mathbf J_s\) is entropy flux and \(\sigma\) is local entropy production.

These equations are not decorative metaphors. They force a model to specify what crosses its boundary, what is generated internally, and which reservoirs sustain the process. A simulation that creates persistent order without accounting for its energy source, waste products, heat transfer or material throughput is thermodynamically incomplete.

For chemical reactions near local thermodynamic equilibrium, entropy production can often be expressed as a sum of reaction fluxes multiplied by their thermodynamic affinities, divided by temperature. The exact form and validity conditions matter: a kinetic rate is not automatically an entropy-production rate, and a reaction network cannot be assessed from topology alone.

## 2. Dissipative structures: order sustained by throughput

Prigogine and collaborators developed the theory of dissipative structures to describe organised states arising in systems driven away from equilibrium. Such structures are maintained by irreversible processes and generally disappear, relax or change when the sustaining gradients and fluxes are removed.

Examples occur across very different physical settings:

- Rayleigh–Bénard convection under an imposed thermal gradient.
- Chemical oscillations and travelling waves in suitable reaction systems.
- Reaction–diffusion instabilities capable of generating spatial patterns.
- Atmospheric and oceanic circulation maintained by uneven heating and planetary rotation.
- Biological rhythms, metabolic cycles and molecular machines operating through chemical free-energy conversion.

The commonality is not that these systems are all alive. It is that their macroscopic behaviour depends on sustained flows, nonlinear dynamics, boundary conditions and instabilities. Prigogine's Nobel lecture stresses that system size, geometry and boundary conditions can decisively affect which instabilities and structures arise. The environmental setting is therefore part of the mechanism, not merely a backdrop.

**Important qualification:** the term *dissipative structure* covers a broad family of phenomena. It does not name a universal route to increasing complexity, nor does it imply that systems generally evolve to maximise entropy production.

Prigogine's minimum-entropy-production result belongs to a restricted linear regime near equilibrium and depends on its assumptions. It must not be promoted into a universal extremum principle for far-from-equilibrium systems. Later work explicitly recognised that no general trend governs how all natural systems evolve farther from equilibrium.

Sources: Prigogine, “Time, Structure, and Fluctuations” (1978), [Science](https://doi.org/10.1126/science.201.4358.777); Prigogine, “Dissipative structures, dynamics and entropy” (1975), [DOI](https://doi.org/10.1002/qua.560090854); Nicolis and Prigogine, *Self-Organization in Nonequilibrium Systems* (1977).

## 3. Energetic gradients and environmental coupling

A gradient is a potential difference that can drive a flux: temperature, chemical potential, electrochemical potential, pressure, radiation intensity or another appropriate thermodynamic variable. A gradient is useful only where a physical pathway couples it to a process.

For CX, the important unit of analysis is therefore not simply an energy source, but a coupled arrangement:

1. a reservoir or environmental process establishes a gradient;
2. a transport mechanism makes the gradient accessible;
3. a conversion mechanism couples the flux to chemical or mechanical work;
4. products and waste are transported away or accumulate;
5. the resulting changes feed back on the system and its environment.

A hydrothermal setting, for example, cannot be reduced to “chemical energy is available”. A credible model must specify the relevant fluids, redox couples, pH and temperature gradients, mineral surfaces, transport, reaction kinetics, mixing and dilution. Likewise, a photochemical environment requires a radiation spectrum and flux, absorption cross-sections, reaction pathways, shielding and heat-transfer assumptions.

The energy budget constrains what can happen, but it does not uniquely determine what will happen. Kinetics, catalysts, transport, material availability, geometry and stochastic events can prevent a thermodynamically favourable process from occurring on relevant timescales.

**CX implication:** environmental models should expose energy and matter reservoirs, fluxes, conversion efficiencies, reaction affinities, transport limitations and waste pathways as inspectable state variables.

## 4. Autocatalysis and chemical organisation

Autocatalysis occurs when a reaction product, directly or through a network, promotes production of itself or of components needed for its continued production. A network can be collectively autocatalytic even where no single molecule catalyses its own formation.

RAF theory formalises one important class of such networks. A set is *reflexively autocatalytic* when each reaction is catalysed by a molecule produced within the set or available from the environment; it is *food-generated* when the reactants can be built from an externally specified food set using reactions in the set. The definition makes environmental supply explicit.

This is useful because it shifts attention from a privileged “first replicator” to the organisation of a reaction network. It also offers computationally tractable questions: does a RAF subset exist, what is its composition, which food molecules does it require, how does it change when reactions or catalysts are added, and can it be coupled to a boundary-forming process?

However, a RAF result is a structural property of a specified reaction system. It does not prove that the reactions are kinetically fast enough, thermodynamically feasible under the proposed conditions, spatially co-located, robust to dilution, or experimentally accessible. Nor does catalytic closure alone establish heredity, Darwinian evolution or life.

Hordijk, Steel and collaborators provide formal treatments and comparisons with chemical organisation theory. Their work is a valuable bridge between network mathematics and origins-of-life questions, but the authors themselves distinguish necessary organisational features from a complete account of life.

Sources: Hordijk and Steel, “Chasing the tail: The emergence of autocatalytic networks” (2017), [DOI](https://doi.org/10.1016/j.biosystems.2016.12.002); Hordijk, Steel and Dittrich, “Autocatalytic sets and chemical organizations” (2018), [DOI](https://doi.org/10.1088/1367-2630/aa9fcd); Hordijk and Steel, “Autocatalytic Networks at the Basis of Life’s Origin and Organization” (2018), [DOI](https://doi.org/10.3390/life8040062).

A significant recent contribution is Despons (2025), which analyses nonequilibrium properties of autocatalytic networks and derives a thermodynamic cost associated with autocatalyst production. It highlights that external fuel and waste species are not optional bookkeeping details: they participate in the thermodynamics of open autocatalytic networks. [Physical Review E, 111, 014414](https://doi.org/10.1103/PhysRevE.111.014414).

## 5. Chemical cycles, compartments and the difficult integration problem

Chemically fuelled systems can exhibit transient self-assembly, oscillation, self-sorting, autocatalysis and self-replication-like behaviour. Such demonstrations are important because they show that some life-like behaviours can be engineered in non-equilibrium chemical systems.

The harder problem is integration. A plausible evolving chemical system would need mutually compatible processes for:

- energy capture and transduction;
- sustained reaction cycles;
- production and turnover of catalysts;
- compartment formation, maintenance and growth;
- retention and transfer of heritable differences;
- coupling between compartment reproduction and internal chemistry;
- adaptation and selection across generations.

A system can exhibit one of these properties without possessing the others. A self-assembling aggregate is not necessarily a compartment; a compartment is not necessarily autonomous; an autocatalytic cycle is not necessarily evolvable; and replication without heritable variation is not open-ended evolution.

The 2024 review by Singh and colleagues is particularly relevant because it treats the integration of reaction networks, self-reproduction and compartmentalisation under non-equilibrium conditions as an unfinished synthetic challenge. It explicitly identifies information transfer, adaptation and selection as substantial remaining obstacles. [Nature Reviews Chemistry 8, 723–740](https://doi.org/10.1038/s41570-024-00640-z).

A complementary 2024 review of chemically fuelled systems describes autonomous cycles, oscillators, autocatalysis, self-sorting and dynamic assemblies. These are valuable experimental platforms, but “life-like property” should not be read as “living system”. [Systems Chemistry](https://doi.org/10.1002/syst.202400028).

## 6. Reaction–diffusion, morphogenesis and environmental form

Non-equilibrium chemical organisation is not restricted to reaction networks considered as abstract graphs. Spatial transport can fundamentally change their behaviour.

Reaction–diffusion systems couple local reaction kinetics to the transport of chemical species. Under suitable conditions, a homogeneous state can become unstable to spatial perturbations, producing stationary patterns, waves or other spatiotemporal structures. Turing's 1952 analysis established a mathematical route to such pattern formation; subsequent work has applied these ideas to chemical and biological systems.

The CX lesson is twofold:

1. spatial pattern is a possible consequence of local mechanisms and transport, not evidence of a hidden designer or a universal morphogenetic law;
2. environmental geometry, boundaries, diffusion coefficients, flow and scale can determine whether a pattern exists at all.

A model that uses a reaction–diffusion equation should disclose the species, reaction terms, transport coefficients, initial conditions, boundary conditions, domain geometry and stability analysis. A visually compelling pattern is not validation of the proposed chemistry.

## 7. Dissipation, adaptation and the limits of thermodynamic storytelling

The suggestion that systems may organise in ways that enhance dissipation is intellectually fertile, particularly in the context of driven self-assembly and statistical physics. But several stronger claims are often smuggled into the same narrative:

- that systems generally evolve to maximise entropy production;
- that greater dissipation implies greater complexity;
- that dissipative adaptation necessarily produces life;
- that replication, growth and decay rates obey a universal dissipation law.

None of these is a general consequence of the second law.

Jeremy England's work on the statistical physics of self-replication and dissipation-driven adaptation is an important theoretical proposal, but its scope and assumptions must be examined at the level of the specific model. Kolchinsky (2024) directly challenges a common interpretation of England's bound, arguing that thermodynamic dissipation does not provide a universal relation connecting replicator per-capita growth and decay rates. This is a useful corrective against turning a specialised result into a universal slogan. [Journal of Chemical Physics 161, 124101](https://doi.org/10.1063/5.0213466).

Similarly, the “thermodynamic dissipation theory” of life's origin proposes a particular pathway involving the dissipative structuring of molecules under early-Earth ultraviolet radiation. It is a hypothesis with identifiable chemical claims and possible tests, not an established general theory of abiogenesis. It should be evaluated against photochemical evidence, alternative reaction pathways, geochemical context and kinetic feasibility rather than treated as a direct implication of Prigogine's work.

**Editorial judgement:** dissipation is a physical constraint and a mechanism of maintenance and transformation. It is not a synonym for life, evolution, intelligence, agency or progress.

## 8. What this contributes to computational xenobiology

The review supports an environment-first modelling architecture. A CX world should not be assembled from isolated “life-supporting” variables. It should represent coupled reservoirs, gradients, transport, reaction networks and boundary conditions, then investigate which structures persist under those conditions.

A useful hierarchy is:

| Level | Model object | Questions |
|---|---|---|
| 1 | Reservoirs and gradients | What free-energy sources and sinks exist? |
| 2 | Transport and interfaces | Which fluxes can reach which materials, and at what rates? |
| 3 | Reaction kinetics | Which pathways are thermodynamically allowed and kinetically accessible? |
| 4 | Nonlinear organisation | Do oscillations, waves, patterns or multistable states emerge? |
| 5 | Autocatalytic networks | Can reaction subsets sustain their own catalytic organisation from environmental feedstocks? |
| 6 | Compartments and boundaries | Can local organisation retain components while exchanging matter and energy? |
| 7 | Evolutionary organisation | Are there heritable differences, differential persistence and open-ended adaptive capacity? |

These levels are not a ladder that every world must climb. They are separable questions whose answers depend on the environment. A world may support elaborate convection, mineral patterning or chemical oscillation without any life. Conversely, an unfamiliar living system might rely on mechanisms unlike terrestrial metabolism.

### Minimum model specification

Any CX non-equilibrium model should report:

- system boundary and environmental reservoirs;
- conserved quantities and balance equations;
- temperature, pressure, composition and relevant potentials;
- energy and matter fluxes, including sources and sinks;
- reaction network, stoichiometry, catalysts and kinetic laws;
- thermodynamic feasibility and the assumptions used to calculate it;
- transport coefficients, spatial geometry and boundary conditions;
- timescales, stability, sensitivity and numerical resolution;
- waste accumulation, dilution and environmental feedback;
- uncertainty, parameter provenance and empirical grounding.

For autocatalytic or life-like models, additionally report food-set assumptions, catalytic assignments, network closure, compartment/boundary mechanisms, replication fidelity, heredity and the criteria used to identify adaptation or evolution.

## 9. A CX test programme

The following tests translate the literature into falsifiable computational work.

1. **Gradient removal:** gradually remove the imposed energy or chemical-potential gradient. Determine which structures relax, persist transiently or remain stable through stored free energy.
2. **Flux limitation:** vary supply and removal rates independently. Identify thresholds for collapse, oscillation, bistability and sustained organisation.
3. **Boundary perturbation:** change domain geometry, permeability and surface chemistry. Test whether the structure is an artefact of an assumed boundary.
4. **Kinetic versus thermodynamic control:** compare systems with favourable reaction free energies but slow kinetics against less favourable pathways with catalytic acceleration.
5. **Network ablation:** remove catalysts or reactions from candidate autocatalytic sets. Measure robustness, redundancy and recovery.
6. **Compartment coupling:** couple autocatalytic networks to dynamic compartments. Test whether internal chemistry contributes to boundary maintenance and whether compartments reproduce with heritable differences.
7. **Scale transfer:** vary spatial and temporal scale while preserving dimensionless control parameters where appropriate. Determine which behaviours are scale-dependent.
8. **Null-model comparison:** compare emergent patterns with equilibrium aggregation, externally imposed templates, passive transport and simpler reaction networks.
9. **Environmental feedback:** allow the system to alter its local gradients and feedstock availability. Test whether feedback stabilises, destabilises or extinguishes the organisation.

The objective is not to manufacture life-like animations. It is to discover which organisations are permitted, robust, transient, impossible or underdetermined in a specified environment.

## 10. Synthesis

### Established

- The second law permits local organisation in open systems when entropy is exported and total entropy production remains non-negative.
- Driven systems can exhibit dissipative structures, oscillations, waves, patterns and multiple stable states.
- Reaction kinetics, transport, geometry and boundary conditions can determine the onset and form of these structures.
- Chemical free-energy conversion and non-equilibrium operation are central to known living systems.

### Supported but conditional

- Autocatalytic networks can be formally identified and studied as candidate forms of self-sustaining chemical organisation.
- Chemically fuelled synthetic systems can demonstrate selected life-like behaviours such as oscillation, dynamic assembly and self-replication.
- Non-equilibrium thermodynamics provides a necessary physical framework for evaluating possible prebiotic and unfamiliar chemical systems.

### Contested or incomplete

- The exact role of autocatalytic networks in the emergence of terrestrial life.
- The relative importance and sequence of metabolism, replication, compartmentalisation and heredity.
- How far dissipation-driven adaptation principles generalise beyond their model assumptions.
- Which environmental settings provide robust pathways from geochemistry to evolving chemical systems.

### Speculative

- Universal claims that matter evolves to maximise entropy production.
- Claims that dissipation alone explains life, complexity, agency or consciousness.
- Particular dissipative pathways to abiogenesis where the proposed chemistry and environmental conditions remain insufficiently established.

### CX implications

Non-equilibrium thermodynamics should be treated as a foundational constraint and modelling language across CX, not as a standalone theory of life. The decisive shift is to model the environment and its fluxes first, then ask what forms of organisation those conditions permit. This makes room for unfamiliar substrates and scales without confusing physical possibility with demonstrated existence.

### Next review

**CX-LIT-0003 — Alternative biochemical pathways and life as we do not know it.** This should build on the present review by examining solvent and substrate constraints, non-biomolecular chemistry, agnostic biosignatures and the distinction between chemical possibility and environmental plausibility.

## References

1. Prigogine, I. (1978). Time, structure, and fluctuations. *Science*, 201(4358), 777–785. [https://doi.org/10.1126/science.201.4358.777](https://doi.org/10.1126/science.201.4358.777)
2. Prigogine, I. (1975). Dissipative structures, dynamics and entropy. *International Journal of Quantum Chemistry*, 9(S9), 443–456. [https://doi.org/10.1002/qua.560090854](https://doi.org/10.1002/qua.560090854)
3. Nicolis, G., & Prigogine, I. (1977). *Self-Organization in Nonequilibrium Systems: From Dissipative Structures to Order through Fluctuations*. Wiley.
4. Hordijk, W., & Steel, M. (2017). Chasing the tail: The emergence of autocatalytic networks. *BioSystems*, 152, 1–10. [https://doi.org/10.1016/j.biosystems.2016.12.002](https://doi.org/10.1016/j.biosystems.2016.12.002)
5. Hordijk, W., Steel, M., & Dittrich, P. (2018). Autocatalytic sets and chemical organizations: Modeling self-sustaining reaction networks at the origin of life. *New Journal of Physics*, 20, 015011. [https://doi.org/10.1088/1367-2630/aa9fcd](https://doi.org/10.1088/1367-2630/aa9fcd)
6. Hordijk, W., & Steel, M. (2018). Autocatalytic networks at the basis of life’s origin and organization. *Life*, 8(4), 62. [https://doi.org/10.3390/life8040062](https://doi.org/10.3390/life8040062)
7. Singh, A., Parvin, P., Saha, B., et al. (2024). Non-equilibrium self-assembly for living matter-like properties. *Nature Reviews Chemistry*, 8, 723–740. [https://doi.org/10.1038/s41570-024-00640-z](https://doi.org/10.1038/s41570-024-00640-z)
8. Despons, A. (2025). Nonequilibrium properties of autocatalytic networks. *Physical Review E*, 111, 014414. [https://doi.org/10.1103/PhysRevE.111.014414](https://doi.org/10.1103/PhysRevE.111.014414)
9. Kolchinsky, A. (2024). Thermodynamic dissipation does not bound replicator growth and decay rates. *The Journal of Chemical Physics*, 161(12), 124101. [https://doi.org/10.1063/5.0213466](https://doi.org/10.1063/5.0213466)
10. Hordijk, W., & Steel, M. (2015). Autocatalytic sets and boundaries. *Journal of Systems Chemistry*, 6, 1. [https://doi.org/10.1186/s13322-014-0006-2](https://doi.org/10.1186/s13322-014-0006-2)
11. Prigogine, I. (1977). Nobel lecture: Time, structure and fluctuations. [Nobel Prize](https://www.nobelprize.org/prizes/chemistry/1977/prigogine/lecture/)
