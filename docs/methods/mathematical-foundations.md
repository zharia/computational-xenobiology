# Mathematical foundations for Computational Xenobiology

**Status:** Proposed methods framework v0.1. This is a pluralist mathematical programme, not a single universal equation or commitment to one formal school.

## 1. Purpose

Mathematics lets CX transfer biological concepts into computational worlds while making assumptions and consequences explicit. The aim is not to force computational systems to obey terrestrial biology. It is to identify which properties are consequences of a biological mechanism, an abstract organisational principle, a chosen formalism, a computational substrate, or contingent features of Earth life.

The [biological-to-computational transfer framework](../foundations/biological-to-computational-transfer.md) governs this distinction.

## 2. A layered mathematical ontology

| Layer | Mathematical object | Typical questions |
|---|---|---|
| State and identity | Sets, typed spaces, equivalence relations, state vectors | What can exist? When are two states or entities the same? |
| Organisation | Graphs, hypergraphs, complexes, relations, partitions, topology | How are components related, nested, connected or separated? |
| Change | Transition systems, differential equations, rewrite rules, stochastic kernels, hybrid systems | How can the world change? |
| Interaction | Coupling operators, exchanges, reaction rules, boundary maps | How do systems affect one another? |
| Resources | Conserved quantities, budgets, capacities, flows and stocks | What can be consumed, stored, transformed, replenished or exhausted? |
| Information | Entropy, mutual information, divergence, coding, inference, rate-distortion | What distinctions are available, transmitted, retained or useful? |
| Adaptation and selection | Optimisation dynamics, learning rules, evolutionary game theory, population processes | How does organisation change through experience or differential persistence? |
| Observation | Measurement maps, observables, likelihoods, estimators and uncertainty | What can an observer infer? |
| Execution | Algorithms, numerical schemes, complexity bounds and hardware models | What can be computed, approximated or executed? |

No layer is compulsory in every study. The research question determines which are required.

## 3. General transition-system scaffold

A broad starting point is:

\[
\mathcal{W}=(\mathcal{S},\mathcal{E},\mathcal{R},\mathcal{T},\mathcal{M})
\]

where \(\mathcal{S}\) is the state space, \(\mathcal{E}\) the entities or subsystems, \(\mathcal{R}\) their relations and resource structures, \(\mathcal{T}\) the transition semantics, and \(\mathcal{M}\) the measurement structure.

State evolution can be represented abstractly as:

\[
s' \in \mathcal{T}(s,\eta;\theta)
\]

where \(\eta\) represents inputs, disturbances or stochastic events, and \(\theta\) contains declared parameters. This accommodates deterministic and nondeterministic rules, stochastic processes, discrete events, continuous flows and hybrid models. It is a scaffold, not a claim that every computational universe is reducible to this exact form. Some studies may require richer logics, higher-order relations, continuous fields, category-theoretic composition, causal structures or other foundations.

## 4. Core mathematical families

### 4.1 Algebra, logic and compositionality

Algebraic structures define entities, operations, relations, symmetries and compositional rules. Candidate tools include typed algebraic signatures, equational theories, Boolean/modal/temporal/probabilistic logics, automata, transition systems, graph and hypergraph rewriting, monoids, semigroups and category theory.

The purpose is to make composition explicit: how local mechanisms combine, how interfaces connect, and which properties are preserved. Category theory is an option where it clarifies interfaces and transformations, not a compulsory language for every model.

### 4.2 Probability and information theory

Use probability where uncertainty, variation, incomplete observation or stochastic mechanisms are part of the model. Useful quantities include Shannon entropy \(H(X)\), conditional entropy \(H(X\mid Y)\), mutual information \(I(X;Y)\), Kullback–Leibler divergence \(D_{KL}(P\Vert Q)\), channel capacity and rate-distortion.

The data processing inequality constrains information through a Markov chain; it does not say every biological or computational process must be Markovian. Mutual information quantifies statistical dependence, not meaning, understanding, agency or causality.

### 4.3 Stochastic processes and reaction systems

Candidate tools include Markov chains, continuous-time Markov processes, master equations, stochastic differential equations, point processes, branching processes and stochastic reaction networks. Select according to event structure, scale and assumptions. Justify deterministic approximations against stochastic behaviour, especially where rare events, small populations or molecular counts matter.

### 4.4 Dynamical systems and control

Use state-space models, nonlinear dynamics, stability analysis, bifurcation theory, observability, controllability, feedback and adaptive control to investigate regulation and coupled behaviour. Synchronisation is one possible dynamical outcome; it is not by itself evidence of communication, common representation or collective cognition.

### 4.5 Networks, topology and multiscale organisation

Graphs and hypergraphs describe pairwise and higher-order interactions. Network dynamics can represent distributed regulation, ecological dependencies and collective processes. Topological methods may identify connectivity, persistence and structural transitions where warranted. Do not presume that all biological organisation is adequately represented by a simple graph.

### 4.6 Thermodynamics and resource accounting

For models intended to represent physical systems, energy, matter, entropy production and thermodynamic constraints must be treated consistently with the physical assumptions. For abstract computational worlds, define their own resource semantics explicitly. Do not equate an arbitrary computational cost, token, operation or resource unit with physical energy without a mapping.

### 4.7 Evolutionary and strategic dynamics

Use population dynamics, replicator equations, evolutionary game theory, adaptive dynamics, branching processes and learning dynamics when variation, inheritance, differential persistence or strategic interaction are represented. State what reproduces, what is inherited, how variation arises and what constitutes differential success.

### 4.8 Geometry, fields and transport

For physical environments, choose the relevant geometry and field equations: diffusion, advection–diffusion, reaction–diffusion, wave propagation, continuum mechanics, electromagnetism or other domain-specific models. For computational worlds, geometry and neighbourhood relations may instead be discrete, graph-based, non-Euclidean or model-native. Declare the geometry rather than assuming Euclidean three-dimensional space.

## 5. A minimal formal transfer pattern

A biological concept can be translated through:

\[
B \xrightarrow{\alpha} P \xrightarrow{\phi} C \xrightarrow{\iota} I
\]

where \(B\) is a biological observation or mechanism; \(\alpha\) extracts an abstract organisational principle \(P\); \(\phi\) gives the principle a formal specification \(C\); and \(\iota\) realises that specification in a computational implementation \(I\).

Each mapping carries assumptions and may be many-to-many. Different abstractions may explain the same observation; one principle may have multiple formal models; one formal model may have multiple implementations. Validation must test the preservation claim at each mapping. This notation is a bookkeeping device, not a universal mathematical law.

## 6. Example: translating metabolism without assuming chemistry

A terrestrial metabolism model may represent a network of reactions that transforms substrates, captures usable free energy and maintains organisation. A computational analogue need not contain molecules or chemical reactions.

A minimal abstract resource system might define a set of resource types \(R\), a state-dependent transformation relation \(F\), a resource balance \(\Delta r=\text{inflow}-\text{outflow}+\text{transformation}\), and maintenance conditions \(V(s,r)\) under which selected organisation persists.

The model must say whether resources are conserved, replenished, copied, created by rules or merely assigned. If the computational world has no physical energy semantics, it must not claim thermodynamic equivalence. The useful transferred concept may be resource-dependent self-maintenance, not chemistry itself.

## 7. Model and evidence requirements

Every mathematical model should record:
1. The question and target phenomenon.
2. Its ontology, state space and identity criteria.
3. Axioms, definitions, assumptions and domain of validity.
4. Governing equations, transition rules or operators.
5. Units, dimensions and model-native quantities.
6. Boundary conditions, topology, scales and time semantics.
7. Resource and conservation accounting, where applicable.
8. Uncertainty, probability assumptions and parameter provenance.
9. Numerical method, approximation and computational complexity.
10. Verification, validation, sensitivity and counterexample tests.
11. Alternative formulations and known failure modes.
12. Which conclusions are mathematical consequences, empirical claims, interpretations or hypotheses.

A proof establishes a result from stated axioms. It does not establish that the axioms describe a real environment. A simulation establishes behaviour of an implementation under its rules. It does not establish physical possibility without a justified mapping to physical constraints.

## 8. Avoiding mathematical and conceptual bias

Mathematics is not assumption-free. CX should make ontology and axioms explicit; avoid treating familiar variables (mass, energy, temperature, space, time, organisms) as universal primitives in abstract worlds; avoid imposing Euclidean geometry, continuous time, deterministic dynamics, local interactions or a fixed agent/object distinction without justification; distinguish theorem from modelling convention and empirical regularity; compare alternative formalisms when choices affect conclusions; test whether conclusions are invariant under changes of representation; and record implementation constraints separately from world-internal constraints.

The aim is disciplined openness, not unconstrained speculation.

## 9. Method selection

| Research question | Candidate mathematics |
|---|---|
| What structures and compositions are possible? | Algebraic signatures, logic, automata, graph rewriting, constraint systems |
| How does a system persist or maintain itself? | Dynamical systems, viability theory, resource-flow networks, control |
| How can organisation replicate and vary? | Rewriting systems, automata, branching processes, evolutionary dynamics |
| How is information generated and exchanged? | Information theory, stochastic channels, coding, Bayesian inference |
| How do multiple systems interact? | Coupled dynamics, networks, game theory, compositional models |
| How do physical signals propagate? | Field equations, transport PDEs, continuum mechanics, stochastic reaction-diffusion |
| What is emergent or scale-dependent? | Multiscale analysis, statistical mechanics, network theory, information decomposition |
| What can be computed or inferred? | Numerical analysis, algorithmic information, complexity theory, statistical inference |

## 10. Related CX methods

- [Biological-to-computational transfer](../foundations/biological-to-computational-transfer.md) defines the translation discipline.
- [Computational model specification](computational-model-specification.md) defines model contracts.
- [Units and quantities](units-and-quantities.md) governs physical and model-native quantities.
- [Model validation](validation.md) governs verification and validation.
- [Adaptive control, learning and feedback](adaptive-control-learning-feedback.md) covers a subset of dynamical methods.
- [Mathematical foundations of biological organisation and information](../library/mathematical-foundations-of-biological-organisation.md) maps relevant literature.

A good CX formalism should be strong enough to derive non-trivial constraints and predictions, but general enough not to pre-decide what the computational world must contain.

## Reusable formal foundations: Biognosis / BioLib

The general formal structures developed in this methods framework may be supported by [Biognosis / BioLib](biognosis-integration.md), a separate Lean formalisation project. CX should reuse its definitions and theorems where their semantics fit, rather than duplicate them. BioLib does not prescribe the CX ontology or replace model-specific mathematics, environmental assumptions, numerical methods or empirical validation. Every integration must record the exact declaration, assumptions, provenance and strength of any bridge. See the [integration rationale and boundaries](biognosis-integration.md).
