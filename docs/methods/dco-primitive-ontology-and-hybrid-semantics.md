# CX-DCO formal foundations: primitive ontology and hybrid dynamics

**Status:** Proposed formal specification v0.1  
**Parent programme:** [CX-DCO — Developmental computational organisation](../research/developmental-computational-organisation.md)  
**Work item:** CX-0012  
**Maturity:** Formal research contract; not yet a proved theory or validated implementation.

## 1. Purpose

This specification translates the CX-DCO research programme into a provisional mathematical ontology and transition semantics. It defines the objects that a minimal model must be able to represent, the kinds of change those objects may undergo, and the constraints that prevent structural development from becoming arbitrary.

The central formal object is an **evolving relational computational medium**. Its computational organisation is not wholly prescribed before execution. Discrete entities, continuously evolving relationship states, higher-order interactions, resource accounts and environmental couplings jointly determine its development.

This is an enabling model within an environment-first discipline. Its primitives are designed to be portable across more than one environment, but that portability does not make the CX-DCO programme environment-independent. The formal substrate is first isolated so that its semantics can be tested; its wider CX significance is assessed when it is coupled to specified xenomorphic environments and used to investigate environment-dependent organisation.

The specification is deliberately more precise than a conceptual description but remains open where the research has not yet earned a unique formal choice. In particular, it does not select a final graph formalism, a universal relationship equation, a global dimensionality or a single objective function.

This work is a domain-specific formalisation within CX. It must be read with:

- the [ontology of computationally realised biological organisation](../theory/ontology-of-computational-biological-organisation.md);
- the [ontology of communication and information coupling](../theory/ontology-of-communication-and-information-coupling.md);
- the [Computational Model Specification](computational-model-specification.md);
- the [CX units and quantities standard](units-and-quantities.md);
- the [CX-DCO research programme](../research/developmental-computational-organisation.md).

## 2. Research boundary and representational layers

A CX-DCO study must identify the xenomorphic environment or environment class whose constraints materially shape the question. Relevant constraints may include environmental signals, resource sources and gradients, perturbations, boundary conditions, material properties, timescales and the proposed execution substrate.

For the foundational CX-DCO-M0 work, a minimal declared abstract test environment is acceptable because it isolates the substrate's transition and relational semantics. It is a test fixture, not a substitute for a specified xenomorphic environment and not evidence of environmental viability. Subsequent environment-coupled studies must bind the substrate to an explicit CX-WLD/CX-ENV model and declare which environmental processes enter the model and by what interface. Reciprocal effects on the environment must be represented in the target-world model where they are part of the hypothesis.

Four representational layers remain distinct:

1. **Target world or system:** the entities, relationships, resources and environmental processes being investigated.
2. **Formal model:** the mathematical ontology and transition semantics.
3. **Implementation:** the software, numerical method or executable representation.
4. **Execution substrate:** the hardware or physical medium that executes the implementation.

A simulated energy account is not a physical energy measurement. A modelled relationship is not automatically a wire, synapse or material connection. An array used by an implementation is not automatically part of the represented world's ontology.

CX-DCO is not a general AI, AGI, consciousness-engineering or generic neural-network programme. A model's complexity, persistence, self-organisation, information integration or apparent goal-directed behaviour does not alone establish life, agency or consciousness.

## 3. Primitive ontology

### 3.1 Structural configuration

At a model time or event boundary t, let the relational configuration be:

\[
\Gamma_t =
(V_t,\ R_t,\ \iota_t,\ \tau_t,\ \rho_t)
\]

where:

- \(V_t\) is the set of extant computational entities;
- \(R_t\) is the set of extant relationship instances;
- \(\iota_t\) assigns each relationship its participating entities and, where necessary, their roles;
- \(\tau_t\) assigns a type to each entity and relationship;
- \(\rho_t\) contains declared structural constraints and admissibility predicates.

For every \(r \in R_t\),

\[
\iota_t(r) \subseteq V_t,\qquad |\iota_t(r)| \geq 2.
\]

A relationship with two participants is pairwise. A relationship with three or more participants is higher-order. Direction, sender/receiver roles, polarity and other semantics belong to its declared type or role map; they must not be inferred from storage order.

The notation is a general relational signature, not a commitment to a simple graph, hypergraph or simplicial complex. It permits arbitrary finite-arity relationships while keeping the chosen representation open.

### 3.2 Entity state

Each entity \(v \in V_t\) has a discrete functional state:

\[
q_v(t) \in Q_{\tau(v)}
\]

where \(Q_{\tau(v)}\) is a finite or explicitly quantised state set appropriate to the entity type.

The initial executable benchmark may use states such as quiescent, active and refractory. These are provisional test states, not a universal neural vocabulary.

An entity may also carry continuous internal variables or memory, but those must be explicitly distinguished from its quantised functional state. Their inclusion requires a research reason; the primitive model should not accumulate state variables merely because a simulator can store them.

### 3.3 Relationship state

Each relationship \(r \in R_t\) has its own state:

\[
x_r(t) \in X_{\tau(r)}
\]

where \(X_{\tau(r)}\) is a declared continuous state domain. It may contain one or more model-specific values describing such properties as coupling strength, persistence, phase, conductance analogue, temporal trace or adaptation state.

The finite number of variables selected for one implementation does not define the geometric dimensionality of the substrate. Relationship state is not a coordinate embedding.

A relationship may also have a discrete lifecycle mode \(m_r\), for example candidate, active or dormant. Continuous relationship evolution and discrete lifecycle transitions must remain separately identifiable.

**Required distinction:** a relationship is not merely a numerical parameter stored on an edge. It is a typed, stateful participant in the transition system. Its existence, state, history, use and maintenance may have independent consequences.

### 3.4 Higher-order relational objects

A higher-order relationship is an ordinary primitive relational object whose participant set contains at least three entities. It may possess:

- its own continuous state and discrete lifecycle;
- participant roles and directionality;
- formation, maintenance, use, modification and dissolution rules;
- a causal influence on participating entities;
- an energetic or model-resource cost;
- a developmental history.

A hypergraph is a possible representation of such objects. A simplicial complex is another possibility, but it imposes downward-closure conditions: the presence of a higher-order simplex entails its faces. CX-DCO must not adopt that closure property unless the modelled phenomenon justifies it.

The arity of an interaction is not, by itself, a spatial or dynamical dimension.

### 3.5 Memory and developmental history

Let \(h_t\) denote the model's retained historical state. It may include bounded traces, relationship ages, event summaries, inherited structure or other memory variables.

The formal model must state whether the present configuration is Markov-sufficient:

\[
P(\Omega_{t+1}\mid \Omega_t,\Omega_{t-1},\ldots)
=
P(\Omega_{t+1}\mid \Omega_t).
\]

If this condition is intended to hold, all historical information relevant to future transitions must be represented in \(\Omega_t\), including through \(h_t\). If it does not hold, the transition semantics must explicitly identify the history on which they depend.

An unbounded event log may be retained for scientific provenance, but it should not silently become operative memory. The model must distinguish **audit history** from **state that affects future behaviour**.

Two systems with the same visible topology may therefore differ because their relationship states or retained histories differ. Whether those differences remain behaviourally consequential is an experimental question.

### 3.6 Resource accounts

Let \(A_t\) be a set of resource-accounting compartments. A compartment may be attached to an entity, relationship, higher-order structure or declared organisational region. It is not required to correspond to a spatial region.

For resource kind \(k\), each account has a stock:

\[
b_{a,k}(t) \geq 0,\qquad a \in A_t.
\]

The model must declare the semantics of each resource kind: conserved stock, replenishable flow, reusable capacity, permission, memory allowance, computational opportunity or another explicit category.

Resource-transfer relations are distinct from information-influence relations unless the model justifies their coincidence. A signal may propagate without transferring the resource that sustains the receiving entity; energy may be transferred without carrying a task-relevant signal.

### 3.7 Environmental state and coupling

Let \(e_t\) denote the state of the relevant environment, including any declared signals, resource reservoirs, disturbances, boundary conditions or external processes.

Environmental coupling is represented by typed input, output and interaction processes. The environment is not a decorative source of data: it must materially affect the model's admissible transitions or the hypotheses being tested.

The model must state whether environmental state is dynamically co-evolved, externally prescribed, sampled through observations, represented by an abstract signal or opportunity process, or a declared mixture of these.

### 3.8 Composite model state

A provisional composite configuration is:

\[
\Omega_t =
(\Gamma_t,\ q_t,\ x_t,\ m_t,\ h_t,\ b_t,\ e_t;\ \theta)
\]

where \(\theta\) contains declared parameters and fixed model assumptions.

This tuple is a bookkeeping scaffold. It does not imply that all variables are stored in one object, updated together or physically co-located.

### 3.9 Identity and persistence

Entity identifiers are needed for reference and provenance, but an identifier alone does not prove continuity of identity. The model must declare which continuity criterion applies to entities and relationships: component continuity, causal continuity, organisational continuity, inherited structure or another explicit rule.

Structural rewriting may create successors, split one structure into several, merge structures or replace components while preserving a larger organisation. Identity and persistence criteria must therefore be defined separately from equality of current state.

## 4. Hybrid transition semantics

### 4.1 Why the system is hybrid

CX-DCO combines at least three kinds of temporal change:

1. **Continuous flow:** relationship variables and resource stocks evolve over time.
2. **Discrete state transition:** an entity or relationship changes a finite functional or lifecycle state.
3. **Structural rewrite:** relationships or participating entities are created, removed, split, merged or replaced.

A model that treats all three as an undifferentiated update obscures the semantics of the substrate. Conversely, a model that treats every relationship as a static edge weight cannot express the full proposed architecture.

### 4.2 Continuous evolution within a fixed configuration

Between structural or discrete events, the structural configuration and discrete modes remain fixed. Continuous variables evolve according to declared functions:

\[
\dot{x} =
f_{\Gamma,q,m}(x,h,b,e;\theta)
\]

\[
\dot{b} =
g_{\Gamma,q,m}(x,h,b,e;\theta).
\]

These expressions are abstract. Every implementation must define the domain, units or model-native status, continuity assumptions, boundary behaviour and numerical method of its selected functions.

The functions may be deterministic or stochastic. Their dependencies must obey the model's declared causal and locality rules.

### 4.3 Discrete events and reset maps

A discrete event \(k\) is enabled by a guard \(G_k(\Omega)\), an external event or a stochastic hazard \(\lambda_k(\Omega)\). Its application produces:

\[
\Omega^+ = \mathcal{R}_k(\Omega^-)
\]

where \(\mathcal{R}_k\) is a declared state or structural rewrite.

The rewrite must specify its match conditions and participating entities/relationships; the part of the configuration it may read; the part it may alter; preconditions and resource requirements; identity and history treatment; state reset or transfer rules; invariants preserved; and event record and provenance.

A discrete change may be represented as an instantaneous model event, but this is not permission to ignore a physical cost or conservation consequence. A physical implementation must represent finite-duration processes, energy transfers and dissipation where those matter.

### 4.4 Candidate baseline: asynchronous piecewise-deterministic dynamics

For the first executable research model, the recommended baseline is a **piecewise-deterministic hybrid process with local asynchronous events**:

- continuous state evolves between events;
- eligible local events occur according to explicit guards or declared rates;
- one event is applied atomically at an event boundary;
- the resulting configuration determines the next admissible continuous flow and event set.

This is a tractable initial semantics, not a universal axiom. It avoids imposing a global synchronous clock on every entity while preserving inspectable transitions.

Synchronous fixed-step updates must be retained as a comparison model. Their differences should be measured, not dismissed: update ordering can change which interactions occur and whether competing rewrites are observed.

### 4.5 Event conflicts and concurrency

Two events may be applied concurrently only when their footprints are independent and their effects commute under the declared semantics. Otherwise the model must define a conflict policy.

For simultaneous or near-simultaneous events, the implementation must either apply a declared deterministic ordering, resolve a joint event through an explicitly specified rule, or preserve the nondeterminism as part of the model.

The scheduler's tie-breaking behaviour must be reproducible. Confluence should be tested where different valid rewrite orders are intended to lead to equivalent results. In non-terminating distributed systems, confluence alone may not guarantee that event timing and locations are independent of evaluation order. Arrighi, Costes, Dowek and Maignan's 2026 work on space-time deterministic graph rewriting develops local conditions under which asynchronous rule applications yield well-determined events independently of application order. Where schedule-independent space-time histories are required, test those stronger space-time determinism conditions rather than relying on confluence alone. Non-confluent cases are not automatically invalid, but their path dependence must be visible.

### 4.6 State continuity across structural changes

When a rewrite changes topology, it must specify the fate of affected continuous state and history.

Examples include:
- a newly formed relationship receives an explicitly initialised state;
- a modified relationship retains or transforms selected state variables;
- a dissolved relationship's remaining state is discarded, transferred or recorded as history;
- a split relationship maps its state to successor relationships under a declared rule;
- a merged structure defines how predecessor states contribute to the successor.

No default reset or inheritance rule should be hidden inside implementation code.

### 4.7 Validity invariants

At minimum, a valid configuration must satisfy:
- every relationship participant refers to an extant entity;
- relationship arity and role signatures satisfy their declared types;
- every state variable lies within its declared domain;
- resource stocks remain admissible and non-negative;
- every structural event satisfies its preconditions;
- every resource transfer and conversion is accounted for;
- no transition creates unexplained information influence outside the causal rules;
- history and identity updates follow declared continuity criteria.

Physical invariants are additional and depend on the selected physical interpretation.

## 5. Locality and causal propagation without fixed coordinates

### 5.1 Relational locality

The absence of a fixed spatial embedding does not imply that every entity may influence every other entity instantaneously.

Define a directed causal-dependency relation \(D_t\) over the current entities, relationships and relevant environmental processes. An arc \(a \rightarrow b\) means that the state or event of \(a\) can affect the evolution, event guard or observable state of \(b\) under the current model rules.

This dependency relation need not be identical to the undirected or typed relationship structure. It records causal influence, not mere association.

A local rule may read only:
- its participating entities and relationship state;
- a declared bounded neighbourhood in the current causal-dependency structure;
- explicitly connected resource accounts;
- declared environmental inputs at its coupling interface.

The chosen neighbourhood radius or dependency rule is a model assumption and must be recorded.

### 5.2 Relationship-formation opportunities

A potential relationship must not be created by a hidden all-pairs oracle.

Formation may be enabled by:
- an existing causal path or declared interaction opportunity;
- a relationship-mediated invitation or signal;
- a shared environmental process that exposes the participants to one another;
- an explicit physical contact, field, channel or other mechanism in a physically anchored model.

A **formation opportunity** is not itself an operative computational relationship. It represents an admissible route by which a relationship could be established. It must have a declared source and semantics.

This is essential for relational systems with no predetermined geometry: the absence of coordinates cannot be used to smuggle in unrestricted instantaneous connectivity.

### 5.3 Causal cones and bounded propagation

Information or influence should propagate through the current causal-dependency structure. A discrete rewrite may create a new causal path only if its preconditions establish an admissible formation mechanism. It cannot retroactively transmit an influence across a path that did not exist.

For a physical model, causal speed and propagation limits must be consistent with its medium and governing physics. For an abstract model, a bounded number of causal hops or bounded event depth may provide a model-native constraint, but must not be represented as a physical speed.

### 5.4 Causal audit

Every executable event should be traceable to its causal parents: local state, relationship state, external signal, resource precondition or stochastic event source. A replay should be able to identify why the event was enabled and which state it changed.

## 6. Higher-order interaction and irreducibility

### 6.1 Native arity

An interaction object may have arity \(k \geq 2\), with \(k=2\) representing pairwise interaction and \(k>2\) higher-order interaction.

The interaction function may depend jointly on all participating states:

\[
y_r =
\Psi_r\big((q_v,x_v)_{v\in\iota(r)},x_r,e;\theta\big).
\]

This is not assumed to be reducible to a sum of independent pairwise terms.

### 6.2 Irreducibility is relative to a comparison class

A sufficiently elaborate pairwise system may simulate some higher-order behaviour by adding auxiliary entities, state, latency or additional structure. It is therefore not meaningful to claim that a phenomenon is irreducibly higher-order without specifying the pairwise models allowed as competitors.

For each test, define a pairwise comparator class \(\mathcal{P}_B\) constrained by a budget \(B\), including as applicable: auxiliary entity count; relationship count and structural complexity; state capacity; update opportunities and latency; resource or energy budget; access to environmental inputs.

For a declared tolerance \(\epsilon\), compare the higher-order system against the best admissible pairwise model:

\[
\mathcal{C}^{*}_{pair}(\epsilon;B)
=
\min_{M\in\mathcal{P}_B}
\mathcal{C}(M)
\quad
\text{subject to}\quad
d_{\mathrm{out}}(M,M_{HO})\leq\epsilon.
\]

Here \(\mathcal{C}\) is a declared cost vector or scalarisation, and \(d_{\mathrm{out}}\) is a task- and observation-specific discrepancy. The formula defines a comparison procedure, not a universal measure of complexity.

A higher-order advantage is supported only when a higher-order model achieves a materially better capability/cost trade-off under the declared comparator constraints. The result is bounded by the comparator class and must not be presented as an absolute impossibility theorem for all pairwise systems.

### 6.3 Higher-order topology is not higher-order dynamics

The programme must distinguish:
- the existence of a higher-order combinatorial structure;
- a state or signal attached to that structure;
- a genuinely joint interaction rule;
- a persistent higher-order organisation that can itself change.

A hyperedge that merely stores a list of participants does not prove that the interaction is dynamically irreducible.

## 7. Algebraic operations and composition requirements

The following operation vocabulary is provisional:

| Operation | Abstract effect | Required semantic questions |
|---|---|---|
| activate | Change an entity's discrete functional state | Guard, reset, timing and energy cost |
| couple | Create a relationship object | Formation opportunity, participant roles and initial state |
| modify | Change continuous relationship state | Flow law, domain and admissible dependencies |
| aggregate | Create a higher-order relationship | Arity, participant roles, joint dynamics and resource cost |
| dissolve | Remove a relationship or higher-order object | State disposal/transfer, memory and termination cost |
| propagate | Transmit influence through current dependencies | Causal path, latency, signal/resource separation |
| allocate | Reassign resource stocks or capacities | Conservation, priorities and transfer constraints |
| consume | Use a resource for an operation | Cost basis, account, conversion and dissipation |
| adapt | Change state or transition parameters | Timescale, locality and learning/selection semantics |
| reorganise | Apply one or more structural rewrites | Invariants, conflicts and confluence |
| differentiate | Establish persistent functional specialisation | Operational criterion and developmental evidence |

Each operation must eventually have a typed signature, preconditions, effects, invariants, resource semantics and composition rules.

The formal research should investigate at least:
- type preservation: transformations produce valid typed configurations;
- identity preservation: surviving objects retain declared continuity;
- locality: transformations alter only their declared footprint and permitted interfaces;
- causal consistency: no influence bypasses declared dependencies;
- resource admissibility: costs are reserved and accounted before commitment;
- compositionality: valid local transformations can be combined under declared conditions;
- determinism or explicit nondeterminism: execution order and event semantics are unambiguous.

Algebraic graph transformation provides a mature foundation for discrete structural rewriting. Causal graph dynamics provides an axiomatic account of evolving graphs under bounded information propagation. The 2026 preprint on causal graph rewriting is especially close to the asynchronous case: it treats directed edges as both computational dependencies and locality constraints, and allows those edges to be rewritten. Algebraic dynamical systems provide a compositional account of dynamic models using term rewriting. None of these, alone, provides the full CX-DCO formalism.

## 8. Dimensionality is not a primitive variable

No global dimension, coordinate embedding or fixed neighbourhood geometry is included in the primitive ontology.

The current relational structure may induce metric properties; propagation on it may exhibit a spectral dimension; observed dynamics may occupy a lower-dimensional manifold; higher-order topological objects may have combinatorial dimension. These are different measurements.

The programme's operational definition is:

> An effective relational or propagation dimension is a scale- and process-dependent property of the evolving organisation, evidenced by independently variable and distinguishable modes of organisation or propagation, and not inferred merely from entity count, relationship count or interaction arity.

The measurement and intervention protocol is specified separately in [DCO dimensionality measurement and feedback protocol](../protocols/dco-dimensionality-measurement.md).

Crucially, no explicit numeric dimension variable is added to drive the simulation. If relational organisation influences subsequent dynamics, that feedback must arise through declared structural properties and operators—such as incidence, paths, neighbourhoods or propagation kernels—not by reading an estimator's output and feeding an arbitrary dimension value into the rules.

## 9. Resource semantics and physical mapping

Resource state and accounting interfaces belong in the primitive model from the beginning. The model must not pretend to be physically unlimited merely because its first structural experiment uses abundant uniform supply.

Abstract model resources and physical thermodynamics remain separate. A stock of computational tokens may be conserved under rewrite rules; a capacity may limit concurrent operations; an abstract cost unit may regulate simulated development. None is a joule without a justified physical mapping.

For a physically interpreted implementation, define a control volume, boundary exchanges, internal-energy balance, useful work, available work/exergy, heat rejection and entropy production. Energy converted into waste heat is not destroyed; it has become less available to perform useful work.

The detailed [DCO resource accounting protocol](../protocols/dco-resource-accounting.md) defines the required accounts, ledgers, lifecycle costs and mapping discipline.

## 10. Initial formal commitments versus unresolved choices

The following are required by CX-DCO's present research proposition:
- discrete computational entities;
- continuous stateful relationships;
- structural formation and dissolution;
- variable-arity higher-order interaction as a permitted primitive;
- no prescribed global geometry or dimension;
- explicit state, history and identity semantics;
- hybrid continuous/discrete transition semantics;
- locality and causal propagation constraints;
- resource accounts present from the primitive model;
- explicit environmental coupling.

The following remain deliberately open:
- final graph/hypergraph/category-theoretic representation;
- the exact entity-state vocabulary;
- the continuous relationship equations;
- whether the general model should use deterministic, stochastic or mixed event semantics;
- the best asynchronous scheduler and conflict-resolution semantics;
- the final dimensionality estimators;
- the physical substrate and cost mapping;
- whether any active-inference or variational-free-energy formulation is useful for a particular sensory task.

These are experimental or mathematical questions, not omissions to be concealed by premature convention.

## 11. Required formal-model record

A CX-DCO model claiming conformance to this specification must provide:
1. entity and relationship type signatures;
2. identity and persistence criteria;
3. discrete state sets and transition guards;
4. continuous relationship domains and flow functions;
5. structural rewrite rules and matching conditions;
6. higher-order interaction semantics and arity;
7. history and memory semantics;
8. causal-dependency and locality rules;
9. environmental interfaces and relationship-formation opportunities;
10. resource-accounting semantics and cost catalogue;
11. time, event and concurrency semantics;
12. invariants and proof/test obligations;
13. observations, measurements and uncertainty;
14. implementation mapping and numerical method;
15. validation, comparator models and falsification conditions.

## 12. Principal literature

- Mosterman, P. J. and Biswas, G. (1997), [Formal Specifications for Hybrid Dynamical Systems](https://ijcai.org/proceedings/1997/84).
- Arrighi, P. and Dowek, G. (2013), [Causal Graph Dynamics](https://doi.org/10.1016/j.ic.2012.10.019).
- Arrighi, P., Costes, M. and Maignan, L. (2026), [Causal Graph Rewriting](https://arxiv.org/abs/2609.25188), arXiv:2609.25188, preprint. Asynchronous local rules on directed acyclic graphs, with edges encoding dependencies and locality.
- Arrighi, P., Costes, M., Dowek, G. and Maignan, L. (2026), [Space-Time Deterministic Graph Rewriting](https://ceur-ws.org/Vol-4338/GCM-invited3.pdf), Joint Proceedings of the STAF 2026 Workshops, CEUR Workshop Proceedings, vol. 4338. Develops conditions for well-defined space-time events under asynchronous local rewriting.
- Ehrig, H., Ehrig, K., Prange, U. and Taentzer, G. (2006), [Fundamentals of Algebraic Graph Transformation](https://doi.org/10.1007/3-540-31188-2).
- Jones, I., Swan, J. and Giansiracusa, J. (2024), [Algebraic Dynamical Systems in Machine Learning](https://doi.org/10.1007/s10485-023-09762-9).
- Grattarola, D., Livi, L. and Alippi, C. (2021), [Learning Graph Cellular Automata](https://papers.nips.cc/paper_files/paper/2021/hash/af87f7cdcda223c41c3f3ef05a3aaeea-Abstract.html).
- Battiston, F. et al. (2026), [Collective Dynamics on Higher-Order Networks](https://doi.org/10.1038/s42254-025-00916-3).

The [CX-DCO literature map](../library/developmental-computational-organisation.md) records the relevance and limitations of these works and the complementary dimensionality and thermodynamics literature.

## 13. Formal status

This specification defines a provisional, testable contract. It does not prove that the proposed substrate exhibits emergent dimensionality, irreducible higher-order computation, biological organisation or physical viability. Those claims require the experiments and validation evidence specified in the CX-DCO programme.

A successful formalisation will be one that rules out invalid transitions, exposes assumptions, enables matched comparisons and supports reproducible counterexamples—not merely one that supplies an elaborate notation.
