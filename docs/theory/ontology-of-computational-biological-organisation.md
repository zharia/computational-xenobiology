# Ontology of computationally realised biological organisation

**Status:** Proposed domain ontology v0.2. **Maturity:** conceptual specification with a machine-readable interchange layer; external semantic review and dynamic validation remain outstanding.

## 1. Purpose and scope

This ontology specifies how CX can represent biological organisation when its principles are realised in computational worlds. It is a domain module within the wider CX computational ontology, not a replacement for the ontology of xenomorphic environments.

The governing idea is to preserve explanatory relationships while leaving their realisation open. A boundary need not be a membrane; heredity need not be DNA; a resource need not be matter or energy; a lineage need not be a tree; an interaction need not be spatial or local; and a system need not be an autonomous, centrally controlled individual.

These freedoms are not licences to use terms loosely. Each model must declare its semantics, axioms, substrate assumptions, transition rules and evidence. A model-native abstraction must not be presented as a physical or biological fact without a justified mapping.

The ontology is intended to support comparison between:
- terrestrial biological systems;
- alternative physical or chemical architectures;
- artificial and synthetic systems;
- computationally native systems with non-terrestrial state spaces or dynamics;
- collectives, symbioses, modular systems and nested organisational units.

It does **not** define a universal necessary-and-sufficient criterion for life. It provides precise concepts with which competing life criteria and organisational hypotheses can be represented and tested.

## 2. Ontological commitments

### 2.1 Distinguish the represented world from its implementation

Every model must distinguish at least four layers:

1. **World:** the system whose entities, relations and dynamics are being investigated.
2. **Formal model:** the mathematical structure that specifies the world.
3. **Implementation:** the executable representation of the formal model.
4. **Execution substrate:** the hardware, physical process or computational platform running the implementation.

A property of one layer does not automatically belong to another. A simulated entity may have a model-internal boundary without a corresponding physical membrane. An implementation may use arrays without the represented world containing arrays. Hardware memory limits do not automatically define the world’s internal memory or resource rules.

### 2.2 Do not make familiar entities primitive by default

The ontology does not require:
- carbon, water, DNA, RNA, proteins or cells;
- Euclidean space, continuous time or local neighbourhoods;
- matter, energy or thermodynamic entropy as universal primitives in abstract worlds;
- a fixed individual/organism/agent distinction;
- a genome-like central hereditary store;
- optimisation of a predefined objective;
- a single level of organisation or a tree-shaped lineage.

A model may adopt any of these when justified. It must state whether the choice is empirical, theoretical, axiomatic, substrate-specific or merely an implementation convenience.

### 2.3 Roles are context-dependent

The same system may be a component in one model, an individual in another, and part of a collective in a third. Roles such as sender, receiver, reproducer, resource consumer, host, symbiont, controller or unit of selection are relational and context-dependent. They are not intrinsic labels unless a model defines them as such.

## 3. Core typed ontology

The following are conceptual types. They need not correspond one-to-one with software classes or database tables.

| Type | Definition | Important distinction |
|---|---|---|
| `World` | A domain with declared entities, relations, state and transition semantics | Not the host computer or simulator |
| `System` | A selected, analytically bounded configuration of entities and relations | A boundary is a modelling commitment; it need not be a physical shell |
| `Component` | An entity or process treated as part of a system | Component identity may be stable, transient or emergent |
| `Environment` | Conditions and entities treated as external to a selected system, with which it may interact | Environment is relative to the chosen system boundary |
| `Substrate` | The medium or basis in which a process is realised | Physical and computational substrates must be distinguished |
| `State` | A specification of relevant properties of a system at a model-defined instant or event | State variables need not be physical quantities |
| `Process` | A temporally extended activity or transformation | Not reducible to a static entity |
| `Transition` | A permitted change from one state/configuration to another | May be deterministic, stochastic, nondeterministic or hybrid |
| `Relation` | A typed connection among entities, states or processes | May be n-ary, directed, weighted, temporal or context-dependent |
| `Boundary` | A rule or structure distinguishing inside/outside, accessible/inaccessible or coupled/uncoupled domains | Need not be spatial or material |
| `Resource` | A model-defined quantity, capability or condition whose availability affects processes or persistence | Do not assume conservation or thermodynamic meaning |
| `Constraint` | A restriction on admissible states, transitions or configurations | Record its source, scope and necessity |
| `InformationStructure` | A representation or pattern that can be distinguished, retained, transformed or transmitted | Statistical information is not automatically meaning or heredity |
| `Observation` | A measurement or observation map from world states to recorded data | Observability is not identical to internal state |
| `Lineage` | A relation or structure connecting predecessor and successor systems through a declared continuity criterion | Need not be a simple parent-child tree |
| `Population` | A collection of systems defined by a membership rule over a domain and interval | Population membership must be operationally specified |
| `Collective` | Multiple systems or components treated as a coupled higher-order organisation | Does not imply a single individual or shared cognition |

A concrete ontology may refine, merge or extend these types, but must preserve their distinctions where they affect inference.

## 4. Identity, persistence and boundaries

### 4.1 Identity is not mere state equality

Let (x_t) denote a system at model time or event index (t). A model must declare an identity criterion (I(x_t,x_{t'})). This may depend on:
- continuity of components;
- continuity of organisation or causal processes;
- persistence of a boundary or interface;
- inherited structure;
- an explicit identifier assigned by the model;
- a combination of these.

No single criterion is imposed universally. Component replacement may occur while a system persists; exact state equality may occur without identity; a fission event may produce multiple successor systems; fusion may create a successor with multiple predecessors.

Identity criteria must be tested against the model’s intended phenomena. A persistent identifier is a bookkeeping device unless it is tied to a declared continuity semantics.

### 4.2 Persistence

Persistence is the continuation of a declared system identity or organisational equivalence over a specified interval.

For a system trajectory (x(t)), a persistence claim requires:
1. a declared identity or equivalence relation;
2. a time/event domain;
3. a set of properties or organisational relations required to remain within scope;
4. an explicit termination or loss criterion.

Persistence does not mean static state. A system may persist through continual component turnover, state change, repair, reconfiguration or exchange with its environment.

### 4.3 Boundary

A boundary is any model-defined distinction that governs membership, access, exchange or coupling. It may be:
- spatial or topological;
- material or energetic;
- informational or logical;
- causal or interactional;
- temporal or procedural;
- dynamically generated or negotiated.

Boundary permeability is represented by permitted relations or transition rules, not by a binary assumption of isolation. A boundary may be selective, asymmetric, state-dependent, distributed or absent in a model where the relevant organisation is not bounded.

## 5. Maintenance, viability and resource transformations

### 5.1 Self-maintenance

A system exhibits self-maintenance relative to a declared organisation (O) when processes internal to, or causally organised by, that system contribute to preserving (O) across a specified interval despite relevant disturbances or component turnover.

This is a relational and operational claim. The model must identify:
- the organisation being maintained;
- the processes contributing to maintenance;
- external dependencies and exchanges;
- disturbances considered;
- the conditions under which maintenance fails.

Self-maintenance does not imply complete autonomy, independence from an environment or a particular metabolism.

### 5.2 Viability

Let \(S\) be the state space and \(V \subseteq S\) a declared viable region. A viability claim asks whether the system can remain within \(V\), or return to it, under specified inputs, disturbances and transition rules.

For a deterministic transition \(F\), a simple invariance condition is:

\[
s \in V \implies F(s,u) \in V
\]

for all admissible controls or inputs \(u\) in the stated domain.

For stochastic transitions, one may instead specify a probability of remaining in \(V\) over a horizon, or a bound on exit risk. The choice is part of the model; there is no universal viability threshold.

### 5.3 Resources and metabolism

A resource is defined by its effect on admissible processes or states, not by its resemblance to food, fuel or nutrients. Resource semantics may include:
- consumable stocks;
- replenishable flows;
- capacities or permissions;
- catalysts or reusable enablers;
- computational time or memory;
- access to transformations or interactions;
- model-native tokens or state transitions.

A model must declare whether a resource is conserved, transformed, depleted, replenished, copied, created by a rule, or simply tracked as a capacity. A balance equation such as

\[
\Delta r = \text{inflow} - \text{outflow} + \text{transformation}
\]

is appropriate only when the resource semantics support such accounting.

**Metabolism**, in this ontology, is a proposed organisational category for a coupled set of transformations that acquire, convert, allocate or regenerate resources in ways that support system organisation. It is not defined as chemistry by default. If a model claims physical metabolism, it must supply the relevant physical and chemical mechanisms and constraints.

## 6. Reproduction, heredity and lineage

### 6.1 Reproduction

Reproduction is a process in which one or more source systems contribute causally to the construction of one or more successor systems that satisfy a declared successor criterion.

This definition permits:
- fission and budding;
- templated or constructive copying;
- distributed assembly;
- multi-parent production;
- fusion followed by successor formation;
- replication of organisation rather than exact material components.

The model must identify the source-to-successor relation, the construction process, the conditions for counting a successor, and whether reproduction is exact, approximate or heritable.

A copy operation is not automatically biological reproduction. It becomes a candidate instance only when the model specifies the relevant system boundary, successor relation and inherited organisation.

### 6.2 Heredity

Heredity is the transmission of one or more state features, structures, parameters, rules or organisational relations from source systems to successors, under a declared mapping.

Let \(p\) be a predecessor and \(d\) a descendant. A hereditary mapping may be represented:

\[
H_{p \to d}: \mathcal{X}_p \rightarrow \mathcal{X}_d
\]

where \(\mathcal{X}\) is the declared space of heritable features. The mapping may be noisy, partial, distributed, context-dependent or many-to-many.

Heredity requires a defined relation of descent and an identifiable feature or organisation whose transmission is assessed. Mere similarity without a descent relation is not sufficient evidence of inheritance.

### 6.3 Lineage

A lineage is a directed ancestry structure over successor relations. It may be a tree, directed acyclic graph, network with reticulation, or another structure if the reproduction semantics permit it. Fission, fusion, horizontal transfer and collective reproduction can invalidate simple tree assumptions.

The model must distinguish:
- identity through time;
- predecessor-successor relations;
- component ancestry;
- inheritance of features;
- population membership.

These are related but non-equivalent relations.

## 7. Variation, adaptation and evolution

### 7.1 Variation

Variation is a difference in a declared feature or organisation among states, successors or members of a population. A variation operator must identify:
- the feature space;
- the transformation or perturbation mechanism;
- the distribution or admissible set of changes;
- dependence on context or history;
- whether variation is inherited.

Variation need not be random. It may be stochastic, deterministic, biased, directed by a rule, generated by recombination, or introduced by environmental interaction.

### 7.2 Adaptation

Adaptation is a change in system properties or organisation that improves performance against a declared criterion in a specified context, or increases persistence/fitness under a stated selection regime.

The criterion must be explicit and may be multidimensional, contested or changing. Do not infer adaptation merely from complexity, persistence, optimisation or post hoc usefulness. Distinguish:
- individual learning or plasticity;
- developmental change;
- physiological or regulatory adjustment;
- population-level evolutionary adaptation;
- engineered optimisation.

These may produce similar observations through different mechanisms.

### 7.3 Selection

Selection is a population-level process in which variation in a feature is statistically associated with differential contribution to a specified successor or persistence outcome under a declared population model.

Selection claims must specify:
- population membership and sampling;
- feature or trait;
- outcome measure (reproduction, persistence, survival or another declared measure);
- inheritance or transmission relationship, if evolutionary change is claimed;
- environmental and interaction context;
- competing causal explanations.

Selection is not necessarily conscious, intentional or goal-directed. A system can exhibit differential persistence without selection on a heritable trait.

### 7.4 Evolution

In this ontology, evolutionary change requires a population or lineage structure, variation in relevant features, transmission across successor relations, and differential propagation or persistence associated with those features. This is a modelling criterion, not a universal metaphysical definition of evolution.

For a population with trait \(z\) and relative reproductive success \(w\), the Price equation gives a useful accounting identity:

\[
\Delta \bar z =
\frac{\operatorname{Cov}(w,z)}{\bar w}
+
\frac{\operatorname{E}(w\,\Delta z)}{\bar w}
\]

under the assumptions and definitions of the chosen population model. The first term captures covariance between trait and reproductive success; the second captures within-lineage change or transmission effects. The equation does not by itself identify mechanism or prove adaptation. It is a diagnostic decomposition whose terms must be operationally defined.

Evolution need not optimise a fixed objective, proceed monotonically, or produce increasing complexity.

## 8. Interaction, communication and collective organisation

Interaction is a relation or process through which one system or component changes the state-transition possibilities of another. It may be direct or mediated, symmetric or asymmetric, reciprocal or one-way, local or non-local, instantaneous or delayed.

Communication is a source-dependent signal or perturbation made available through a channel and causally affecting a receiver-side state or process. A stronger claim of functional communication additionally requires evidence that the receiver uses the resulting distinction for a declared task or organisational process. Statistical dependence alone does not establish communication; causal pathways, alternative explanations and interventions matter.

Communication is decomposed into source state, encoding, emission, propagation, reception, transduction, decoding, interpretation/use, response and possible feedback. These stages may be distributed, recurrent, parallel or omitted where explicitly declared. Transmission is not reception; reception is not transduction; transduction is not decoding; decoding is not functional interpretation.

Communication capacity is not a single scalar. Models must distinguish physical/channel capacity, receiver transduction capacity, and functional interpretive capacity, measured at their respective boundaries. A high-capacity channel does not imply a high-capacity receptor or successful task-level use. Adaptive calibration may align initially incompatible source and receiver representations without making them identical. Reciprocal coupling and distributed processing are progressively stronger claims and do not imply shared consciousness or a new organism.

The detailed typed concepts, mathematical scaffolds, relation signatures, causal criteria and counterexample tests are specified in the [ontology of communication and information coupling](ontology-of-communication-and-information-coupling.md).

A collective is a higher-order organisation of interacting components or systems. Collective properties must be measured at the collective level and not inferred from the sum of component properties without analysis. Collective organisation does not imply that the collective is a single organism, possesses unified agency or has shared consciousness.

## 9. Formal signature and semantic contract

A minimal typed signature for a model may include the following sorts:

\[
\mathbb{W} = (E,S,P,R,Q,C,F,G,O,L)
\]

where:
- \(E\): entities and systems;
- \(S\): states;
- \(P\): processes and transitions;
- \(R\): relations;
- \(Q\): resource kinds or resource-state descriptors;
- \(C\): constraints and admissibility conditions;
- \(F\): features or traits that may vary or be inherited;
- \(G\): organisational structures or invariants;
- \(O\): observations and observables;
- \(L\): lineage and successor structures.

Candidate typed relations include:
- \(\operatorname{partOf}: E \times E\);
- \(\operatorname{inEnvironment}: E \times E\);
- \(\operatorname{hasState}: E \times S\);
- \(\operatorname{hasResource}: E \times Q\);
- \(\operatorname{transforms}: P \times S \times S\);
- \(\operatorname{interacts}: E \times E \times P\);
- \(\operatorname{boundedBy}: E \times R\);
- \(\operatorname{maintains}: E \times G \times P\);
- \(\operatorname{produces}: E \times E \times P\);
- \(\operatorname{inherits}: E \times E \times F\);
- \(\operatorname{varies}: E \times F\);
- \(\operatorname{selectedBy}: E \times F \times C\);
- \(\operatorname{observedBy}: E \times O\).

These signatures are schematic. A machine-readable ontology must define domains, ranges, cardinalities where justified, temporal scope, identity conditions, and whether each relation is primitive or derived. Avoid imposing a binary relation where the underlying phenomenon is n-ary.

A model's transition semantics can be represented by a relation:

\[
T \subseteq S \times U \times S
\]

or, for a stochastic model, a kernel:

\[
K(s' \mid s,u)
\]

where \(U\) is the input/disturbance space. Neither form is mandatory: continuous dynamics, rewrite systems, graph transformations and other semantics may be more appropriate.
## 10. Non-equivalences that models must preserve

The following distinctions are mandatory unless a model explicitly argues that a particular case collapses them:

| Do not equate | Why |
|---|---|
| Persistence and life | Crystals, flames and machines can persist without meeting a chosen life criterion |
| Reproduction and copying | Copying a data structure does not alone establish an organisational lineage |
| Heredity and similarity | Similarity can arise without descent or transmission |
| Evolution and optimisation | Evolutionary change need not optimise a fixed objective |
| Adaptation and persistence | Persistence may occur without adaptive change |
| Selection and differential survival | Selection requires a defined population, trait and outcome relationship |
| Self-maintenance and autonomy | Maintained systems can depend extensively on external systems |
| Boundary and membrane | Boundaries may be logical, causal, informational or topological |
| Resource and energy | Model-native resources need not have thermodynamic meaning |
| Information and meaning | Statistical information does not establish interpretation |
| Communication and correlation | Correlation may arise from common causes or passive coupling |
| Collective and organism | A collective need not be a unified individual |
| Model identity and implementation identity | A software object identifier does not settle identity in the represented world |

## 11. Counterexample and boundary-case suite

Any implementation of this ontology should include cases designed to expose over-broad definitions:

1. **Crystal growth:** persistence, pattern propagation and growth without automatically implying heredity, metabolism or life.
2. **Flame:** resource consumption and self-propagating dynamics without assuming hereditary organisation.
3. **Virus:** hereditary variation and evolution with dependence on host processes; challenges autonomy criteria.
4. **Sterile organism:** living organisation without current reproduction; separates life from actual reproductive output.
5. **Dormant organism or seed:** persistence through a low-activity state; tests whether activity is incorrectly made necessary.
6. **Clonal colony or modular organism:** tests identity, fission, fusion and nested individuality.
7. **Symbiotic consortium:** tests whether boundaries and individuality are exclusive or context-dependent.
8. **Self-repairing machine:** maintenance and resource use without presuming biological life.
9. **Replicating software process:** copying and variation; tests whether a lineage, inherited organisation and differential propagation are explicitly represented.
10. **Evolving digital population:** tests variation, inheritance and selection without terrestrial chemistry.
11. **Collective without central controller:** tests distributed organisation and emergent collective properties.
12. **Externally maintained system:** tests whether self-maintenance is wrongly inferred from persistence alone.

For each case, record which predicates are present, absent or unresolved, and why. The suite must not encode a verdict on life in advance; it tests whether the ontology can represent disputed and contrasting cases without semantic collapse.

## 12. Mapping biological concepts into computational worlds

A transfer record should instantiate the following chain:

[
	ext{biological evidence}
ightarrow
	ext{abstract organisation}
ightarrow
	ext{formal concept}
ightarrow
	ext{world semantics}
ightarrow
	ext{implementation}
]

At every arrow, document:
- what is preserved;
- what is abstracted away;
- what assumptions are introduced;
- which constraints are necessary and which are contingent;
- what alternative realisations are possible;
- what observations would discriminate competing models.

A computational analogue may realise the same abstract relation with different primitives. For example, a physical membrane may be represented by a dynamic access-control relation, a graph cut, a state-dependent interaction filter or a boundary operator. These are not automatically biologically equivalent; equivalence must be argued against a specified function and set of behaviours.

## 13. Requirements for a machine-readable successor

A later machine-readable ontology should define:
- stable concept identifiers and versioning;
- typed entities, relations and attributes;
- relation arity, domain, range and temporal scope;
- identity and persistence semantics;
- provenance and epistemic status for claims;
- constraint provenance and applicability;
- physical versus model-native quantity semantics;
- extension points for unfamiliar substrates and organisational forms;
- validation fixtures for the boundary-case suite.

Do not choose OWL, RDF, JSON-LD, a graph database or a particular programming language merely because it is familiar. Evaluate candidate representations against expressivity, validation, query requirements, formal reasoning, versioning and implementation cost. A formal ontology language may be appropriate for some parts and a transition-system or executable model for others.

## 14. Open questions

1. Which identity criteria are useful across fission, fusion, modular turnover and distributed systems?
2. Under what conditions does a system maintain its own organisation rather than merely being maintained by its environment?
3. Which resource semantics support a meaningful analogue of metabolism without importing physical thermodynamics?
4. How should hereditary organisation be represented when it is distributed, acquired, reconstructed or non-tree-like?
5. Which definitions of selection and evolution remain useful when successor production is not discrete or reproduction-like?
6. Can organisational equivalence be formalised across different substrates without reducing it to behavioural input-output equivalence?
7. Which properties are invariant under changes in representation, scale or computational implementation?
8. What evidence would justify treating a computational system as a living system rather than life-like, evolving or self-maintaining?

## 15. Related CX specifications

- [Biological-to-computational transfer](../foundations/biological-to-computational-transfer.md)
- [Mathematical foundations for CX](../methods/mathematical-foundations.md)
- [Scientific Knowledge Model](../methods/knowledge-model.md)
- [Computational Model Specification](../methods/computational-model-specification.md)
- [Concepts of life](concepts-of-life.md)
- [Evolutionary dynamics](evolutionary-dynamics.md)
- [Life history, ageing, mortality and death](life-history-and-mortality.md)

This ontology is a starting formal vocabulary. Its value will be determined by whether it enables precise, discriminating models of unfamiliar organisation—not by how closely its terms resemble terrestrial biology.


## 16. Machine-readable realisation (v1.0.0)

The first interchange implementation is now specified in the [machine-readable biological-organisation ontology method](../methods/biological-organisation-interchange.md). It comprises a stable concept vocabulary, a JSON Schema Draft 2020-12 instance contract, and semantic validation of entity references and relation domain/range signatures.

Two portability fixtures encode the same ten organisational concepts in graph-rewrite and cellular-automaton worlds. The fixtures deliberately preserve differences in native mechanics: typed rewrite tokens are not equated with lattice fields; graph cuts are not equated with dynamic lattice contours. Both keep world, formal model, implementation and execution substrate as separate declared layers.

This increment demonstrates that the current vocabulary can be exchanged and structurally validated across these two representational classes. It does **not** demonstrate dynamic equivalence, empirical biological validity or life. Executable model runs and external semantic review remain subsequent validation gates.
