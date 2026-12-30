# Biological-to-computational transfer

**Status:** Proposed foundational framework v0.1.

## 1. Governing idea

Computational Xenobiology investigates what can be learned by transferring biologically grounded concepts, organisational patterns and constraints into computationally realised worlds.

The transfer is not a demand that computation imitate terrestrial organisms. It is a disciplined abstraction of what biology demonstrates to be possible, what its mechanisms require, and what follows from more general principles of organisation. Computational systems may realise analogous functions through different substrates, architectures, state spaces, timescales, geometries and rules.

**Transfer the possibility and explanatory structure; do not automatically transfer the implementation.**

Biology is an existence proof for certain kinds of organisation in at least one physical substrate. It is not a complete catalogue of possible organisation, nor a universal specification for computational systems.

## 2. What is transferred?

A biological observation may contain several distinct elements. CX must separate them before implementing an analogue:

1. **Phenomenon:** what is observed, such as persistence, replication, adaptation, signalling or collective coordination.
2. **Organisational principle:** the abstract relationship explaining the phenomenon, such as maintaining a boundary while exchanging resources.
3. **Mechanism:** the concrete process producing it, such as a membrane, catalytic cycle, receptor or electrochemical gradient.
4. **Constraint:** a condition necessary for that mechanism or principle to operate.
5. **Substrate:** the material or computational medium in which the mechanism is realised.
6. **Context:** environmental conditions, scales, boundaries and interactions that make the phenomenon viable.
7. **Evidence:** observations, experiments, theory or inference supporting each claim.

A mechanism may be contingent while its organisational principle is transferable. A constraint may be universal within a declared formal system while its terrestrial numerical value is not.

## 3. Constraint classes

Every imported constraint must be classified.

| Class | Meaning | Transfer rule |
|---|---|---|
| Fundamental physical | Follows from physical law in the represented physical world | Apply when the model represents that physical world or a physical implementation subject to it. |
| Mathematical or logical | Follows from the chosen formal system, definitions or consistency requirements | Apply within the scope of that system; state its axioms and semantics. |
| Substrate-specific | Follows from a particular material, hardware, chemistry or computational substrate | Transfer only when the target shares the relevant property. |
| Organisational | Follows from a relationship required by the abstract organisation | Transfer when the model claims to instantiate that organisation; test necessity. |
| Evolutionary or ecological | Arises from selection, inheritance, population structure or environmental feedback | Transfer the modelled selection conditions, not an assumed terrestrial history. |
| Empirical terrestrial | Observed in Earth life but not established as universal | Treat as comparative evidence and hypothesis generator, not default law. |
| Design or implementation | Introduced by a simulator, programming language, hardware, numerical scheme or modeller | Record as an implementation choice, not a property of life or the computational universe. |

A terrestrial observation is not a universal constraint merely because it is widespread on Earth. Conversely, a computational model must not discard a constraint that genuinely follows from its own declared substrate or axioms merely to obtain a desired result.

## 4. The transfer procedure

For each concept, create a traceable transfer record:

1. **Source claim:** identify the biological phenomenon and its evidential basis.
2. **Abstraction:** state the smallest organisational principle preserving the explanatory content.
3. **Necessity analysis:** distinguish necessary conditions from contingent terrestrial mechanisms and correlated features.
4. **Constraint derivation:** derive constraints from the principle, mechanism or target substrate; label provenance and scope.
5. **Target ontology:** define computational entities, state variables, relations, resources, boundaries and transition rules.
6. **Realisation:** propose one or more computational mechanisms. Do not assume a canonical implementation.
7. **Counter-realisation:** search for alternative implementations and counterexamples to the abstraction.
8. **Validation:** test consistency, expected behaviour, failure modes, sensitivity and robustness.
9. **Interpretation:** state exactly which biological property has been transferred and which has not.

## 5. The computational universe is not presumed to be a physical-world replica

A computational universe may be constructed with state spaces, transition rules, interaction topologies, resource systems, dimensions and temporal semantics that differ from familiar physical systems. CX should investigate such possibilities rather than exclude them by definition.

Freedom from terrestrial assumptions is not freedom from all constraints. A computational world is governed by its declared semantics, axioms, transition rules, resource accounting and implementation. If executed on physical hardware, it also incurs physical costs and limits. Keep these layers distinct:

- **World-internal constraints:** rules and limits belonging to the represented computational universe.
- **Computational implementation constraints:** limits of algorithms, numerical representations, memory, processing, concurrency and hardware.
- **Physical execution constraints:** energy, heat, materials, communication and reliability of the host apparatus.
- **Modeller-imposed constraints:** simplifications, discretisations, design decisions and chosen ontology.

Do not silently substitute a host-computer limitation for a world-internal law. Nor claim that a simulated world escapes physical execution costs because its internal ontology is abstract.

## 6. Biological concepts as generative operators

Biological concepts can be translated into computational primitives without fixing their material implementation.

| Biological concept | Candidate computational abstraction | Questions that remain open |
|---|---|---|
| Boundary / membrane | Interface, partition, access relation or selectively permeable boundary | Must it be spatial, material, informational or dynamically constructed? |
| Metabolism | Transformation and maintenance of usable resources under a budget | What counts as a resource? Is it conserved, replenished, transformed or locally defined? |
| Homeostasis | Regulation of selected state variables within viable regions | Which variables matter, and what defines viability? |
| Replication | Production of descendants or successor structures with inherited organisation | Must copying be exact, template-based, distributed or constructive? |
| Heredity | Persistence of information or organisation across generational transitions | What is inherited, how encoded, and how does variation arise? |
| Mutation / variation | Perturbation of inherited state or generative rules | Which variations are reachable and how distributed? |
| Evolution | Population-level change under differential persistence or reproduction | Which selection dynamics, inheritance channels and population structures apply? |
| Signalling | State-dependent perturbation another system can detect and use | Must it be a message, or can it be an environmental trace or coupled field? |
| Sensing | Mapping external or relational conditions into internal state | What is observable, at what resolution and with what uncertainty? |
| Adaptation | Change in parameters or organisation in response to experience or selection | Is adaptation individual, developmental, learning-based or population-level? |
| Symbiosis | Persistent coupled systems with interacting benefits, costs or dependencies | Does coupling preserve individuality, create a higher-level unit, or vary by context? |
| Development | State-dependent construction of organisation through rules and interactions | Must there be a genome-like description, or can organisation be self-constructing? |
| Death / termination | Loss of a defined capacity for self-maintenance, persistence or continuation | Which criterion is relevant, and can organisation persist after local component failure? |

These are candidate translations, not definitions of life. A computational system exhibiting one or several properties is not thereby proven to be alive.

## 7. Formal representation

A useful general scaffold is a typed transition system:

\[
\mathcal{W}=(\mathcal{S},\mathcal{A},\mathcal{R},\mathcal{T},\mathcal{O})
\]

where \(\mathcal{S}\) is the space of possible world states; \(\mathcal{A}\) the entities or agents, if distinguished; \(\mathcal{R}\) the relations, interactions and resource structures; \(\mathcal{T}\) the transition semantics; and \(\mathcal{O}\) the observables and measurement maps.

A transition may be represented as:

\[
s_{t+1}\sim K(\,\cdot\mid s_t,a_t,e_t;\theta)
\]

This is illustrative, not prescriptive. The kernel may be replaced by differential equations, rewrite rules, graph transformations, process algebras, cellular automata, constraint solvers or other formalisms. Declare which quantities are conserved, bounded, created, destroyed, transformed or merely tracked. Declare whether time, space, identity and causation are primitive, emergent or absent.

## 8. Mathematics and the question of bias

Mathematics is valuable because it makes assumptions, relations and consequences explicit. It is not automatically unbiased. Choices of state variables, axioms, metrics, boundaries, probability distributions, equivalence relations and optimisation objectives can encode strong assumptions.

CX therefore requires **assumption transparency**, not a claim of assumption-free mathematics. Prefer formulations that preserve structural relationships while allowing multiple realisations; distinguish definitions from theorems, empirical parameters and modelling choices; expose invariants, symmetries, conservation laws and impossibility results; permit alternative state spaces and representations; and support counterexamples and competing models.

Where possible, compare models implementing the same abstract principle through different computational substrates. Conclusions that survive those changes are less likely to arise from incidental implementation details.

## 9. Validation and falsification

A successful transfer is not established by visual resemblance or by naming a computational object after a biological one. Test:

- **Semantic fidelity:** does the abstraction preserve the source concept's relevant explanatory relationships?
- **Constraint fidelity:** are necessary constraints retained, without importing contingent implementation details?
- **Realisation validity:** does the computational mechanism instantiate the formal specification?
- **Internal consistency:** are the rules coherent and free of unintended contradictions?
- **Behavioural adequacy:** does the model reproduce the target phenomenon within its declared domain?
- **Generalisability:** does the principle survive alternative realisations, scales or parameterisations?
- **Discriminability:** can the model distinguish competing explanations or predict outcomes not used to construct it?
- **Boundary honesty:** are world-internal, implementation and physical execution constraints distinct?

Revise or reject a transfer when its behaviour depends on an unacknowledged terrestrial assumption, a simulator artefact or a constraint imported without justification.

## 10. Relationship to the CX mandate

This framework does not replace CX's commitment to realistic xenomorphic environments. It clarifies that computational environments may be investigated as worlds with their own explicit semantics and possibility spaces. Where a study claims physical realism, relevant physical constraints remain binding. Where it investigates a more abstract computational universe, its internal axioms and execution substrate must instead be declared.

The research opportunity is to use biology as a rich source of demonstrated organisational possibilities, then explore the wider space of computational realisations without treating terrestrial life as the boundary of the possible.

## Further reading

- [Mathematical foundations for Computational Xenobiology](../methods/mathematical-foundations.md)
- [Mathematical foundations of biological organisation and information](../library/mathematical-foundations-of-biological-organisation.md)

## Reusable formal foundations

Where a transferred concept has a reusable mathematical definition or theorem, CX may draw on [Biognosis / BioLib](../methods/biognosis-integration.md) rather than create a duplicate formalisation. BioLib supplies formal structures and machine-checked consequences; this framework remains responsible for the scientific abstraction, target-world constraints, interpretation and validation. The existence of a formal proof does not turn an empirical or speculative biological claim into an established fact.
