# DCO protocol: minimal model contract and first experiments

**Protocol ID:** CX-DCO-P-03  
**Status:** Proposed model contract v0.1  
**Applies to:** CX-0012 and CX-DCO Stages 1–3  
**Related specifications:**
- [DCO primitive ontology and hybrid semantics](../methods/dco-primitive-ontology-and-hybrid-semantics.md)
- [DCO dimensionality protocol](dco-dimensionality-measurement.md)
- [DCO resource accounting protocol](dco-resource-accounting.md)

## 1. Purpose

This protocol defines the smallest executable research model that can test whether discrete computational entities and continuously evolving relationships can form a persistent, dynamically consequential relational substrate without a fixed spatial lattice.

It is not a proposal to build a complete artificial nervous system or to establish that the substrate is an organism. It is a controlled experimental instrument for testing the first CX-DCO structural propositions. Its abstract environment is a deliberate test fixture; passing these tests establishes behaviour under the model contract, not environmental or biological viability in a realistic xenomorphic world.

Higher-order interactions, emergent dimensionality, energy-dependent development and sensory specialisation are progressively tested in their respective stages. The primitive data contract must support their later representation without pretending that Stage 1 has already demonstrated them.

## 2. Model identity and boundary

**Model ID:** CX-DCO-M0  
**Model name:** Minimal relational developmental substrate  
**Version:** 0.1 specification  
**Primary purpose:** Test discrete-continuous relational dynamics and structural change under declared causal and resource constraints.  
**Initial test environment:** A minimal, abstract but explicitly specified fixture that provides interaction opportunities, external perturbations and resource inflow. It exists to isolate substrate mechanics and test the environmental interface; it is not a full CX environment model. Later studies must couple the substrate to one or more scientifically specified CX-WLD/CX-ENV environments. A physically grounded environment is required only where the research claim requires physical grounding; the essential requirement is that the modelled environment materially constrains the investigation.

The model boundary includes:
- computational entities and their discrete states;
- active relationship instances and their continuous states;
- relationship-formation opportunity events;
- resource accounts and transfer rules;
- the local event scheduler and transition semantics.

The environment supplies only declared inputs and opportunities. The host computer, Python process, arrays, memory allocator and execution scheduler are implementation facilities unless explicitly mapped into the represented model.

## 3. Initial state contract

### 3.1 Entities

Use a configurable population of labelled entities. Initial test sizes should include small cases sufficient for exhaustive inspection and larger cases sufficient to explore non-trivial relational organisation. The initial study should include at least three independent population sizes. If stochastic initialisation, transition hazards or updates are introduced, run multiple independent random seeds. The present M0-0.1 baseline is deterministic and contains no random generator, so seeds are not applicable; test distinct population configurations and admissible event schedules instead.

Each entity has:
- a stable reference identifier;
- a finite functional state set;
- a current state;
- declared local parameters;
- a resource account or an explicit shared-account reference;
- an event/provenance history reference.

The initial benchmark state vocabulary may be:

\[
Q = \{\mathrm{quiescent},\ \mathrm{active},\ \mathrm{refractory}\}.
\]

This is a test vocabulary, not a universal ontology of neural entities. The model must record all permitted state transitions and dwell-time or event conditions.

### 3.2 Relationships

Stage 1 begins with pairwise relationship objects so that continuous relational dynamics can be isolated before higher-order interactions are introduced.

Each relationship has:
- a unique identifier;
- two participant identifiers and declared direction/roles where applicable;
- a lifecycle mode;
- a bounded continuous coupling value \(w_r \in [0,1]\);
- at least one additional continuous trace or memory variable \(h_r\) if required by the selected benchmark rule;
- formation provenance and resource-account reference.

The use of a bounded coupling value is a numerical convenience for this benchmark, not a claim that every relationship must have bounded scalar strength.

### 3.3 Formation opportunities

Initially disconnected entities cannot be connected by a global all-pairs query. The environment must explicitly provide relationship-formation opportunities, or the opportunity must arise through an admissible existing causal path.

A formation opportunity:
- is distinct from an active computational relationship;
- identifies the participants and the mechanism that made formation possible;
- may have a duration, rate, signal or resource condition;
- can be rejected when structural or resource preconditions fail.

This allows the substrate to begin without fixed coordinates while retaining causal limits on which relationships may form.

### 3.4 Resources

Each entity, relationship or shared compartment has a declared model-native resource account. Stage 1 uses abundant, uniform supply to avoid confounding the initial structural test with scarcity.

The general account semantics must define inflow, transfer, debit, conversion and audit operations. CX-DCO-M0 version 0.1 uses one shared account and one model-native stock, so it exercises inflow, atomic debit and balance audit; it does not claim to implement inter-account transfers or conversions before multiple accounts or resource kinds are introduced. Scarcity and uneven availability are activated in Stage 4 under the separate resource-accounting protocol.

## 4. Candidate benchmark dynamics

The benchmark must include at least one relationship state that evolves independently of entity discrete states.

A minimal candidate rule may use a continuous trace \(h_r\) and coupling \(w_r\):

\[
\dot{h}_r = \kappa_r\left(\phi_r(q_{src},q_{dst})-h_r\right)
\]

\[
\dot{w}_r =
\eta_r h_r(1-w_r)-\delta_r w_r.
\]

Here \(\phi_r\) maps the discrete participant states to a declared relationship drive, and \(\kappa_r,\eta_r,\delta_r\) are model parameters.

This rule is a candidate test fixture only. It is not a proposed universal learning law. Alternative smooth growth/decay functions should be compared, and parameter values should be reported rather than silently tuned.

Entity state transitions are event-driven. A declared relationship-mediated input may enable activation; an activation event may lead to a refractory state and later return to quiescence. Thresholds, event guards and dwell-times are parameters of the benchmark, not foundational truths.

### 4.1 Entity-state event rules

For the reference benchmark, define the incoming relational drive of entity \(v\) as:

\[
u_v(t)=
\sum_{r\in R^-_t(v)}
w_r(t)\,\mathbf{1}[q_{src(r)}(t)=\mathrm{active}]
+
s_v^{env}(t)
\]

where \(R^-_t(v)\) is the set of active pairwise relationships directed into \(v\), and \(s_v^{env}\) is a declared environmental input at that entity's interface. Omit the environmental term when no such input exists. The incoming relationship set is derived from the current incidence and role structure; it is not a spatial neighbourhood.

The reference event guards are:

- quiescent to active when \(u_v(t)\geq\theta_v\) and the activation resource precondition is satisfied;
- active to refractory when the active dwell timer reaches \(\tau_{active,v}\);
- refractory to quiescent when the refractory dwell timer reaches \(\tau_{refractory,v}\).

The timers are model state, reset on entry to their corresponding mode and advanced only while that mode is active. Activation costs are debited atomically at the state transition; any ongoing active-state maintenance cost is accounted continuously or through declared time-sliced events. Thresholds, dwell times and resource costs are benchmark parameters, not universal neural laws.

For the candidate pairwise relationship law, use:

\[
\dot{h}_r=\kappa_r\left(
\mathbf{1}[q_{src(r)}=\mathrm{active}\land
q_{dst(r)}=\mathrm{active}]-h_r\right)
\]

\[
\dot{w}_r=\eta_r h_r(1-w_r)-\delta_r w_r.
\]

With positive parameters and \(h_r,w_r\in[0,1]\), these candidate flows preserve the stated interval. Alternative drives and relationship laws must be compared as separate model variants, not silently substituted.



Formation and dissolution are structural events. Formation initialises relationship state and debits the declared resource cost. Dissolution applies the declared disposal/transfer rule and records the event. The selected rules must be local and causally enabled.

## 5. Time and execution semantics

The initial reference implementation should use:
- continuous integration for relationship and resource variables between events;
- local asynchronous discrete events;
- an explicit event queue or equivalent scheduler;
- declared guards or event hazards;
- deterministic tie-breaking for reproducible simultaneous events;
- a fixed-step synchronous variant as a comparison condition.

The implementation must record integration method, tolerances, event ordering, stochastic generator, seeds and solver version.

If two events can be applied concurrently, demonstrate that their affected state footprints are disjoint and that their effects commute under the model semantics. Otherwise resolve them through the declared event conflict policy.

## 6. Initial experiment matrix

| ID | Model condition | Isolated question |
|---|---|---|
| M0-A | Fixed pairwise structure and fixed relationship values | Baseline for structural change |
| M0-B | Fixed topology with continuous relationship state | Does relational state matter without rewiring? |
| M0-C | Dynamic pairwise structure with discrete edge creation/removal but no continuous relationship state | Does topology change matter independently? |
| M0-D | Dynamic pairwise structure with continuous relationship state | Does the combined discrete-continuous substrate produce distinct behaviour? |
| M0-E | M0-D with synchronous updates | Does global update order change the result? |
| M0-F | M0-D with local asynchronous updates | Reference event semantics |

Initial conditions, entity count, formation opportunities, external perturbations, parameter ranges, total resource supply and observation schedule should be matched wherever applicable.

M0-A through M0-D isolate the contributions of static versus evolving relationships and continuous versus discrete relational state. M0-E and M0-F isolate update semantics. No result should be attributed to one factor when multiple conditions differ.

## 7. Required experiment scenarios

### Scenario 1 — Formation and persistence

Start from disconnected entities with a declared set of formation opportunities. Observe whether relationships form, acquire state and persist under their maintenance rules.

### Scenario 2 — Perturbation

Perturb entity states or remove selected relationships. Measure whether local organisation persists, reorganises, repairs or collapses. Do not reward persistence without defining the perturbation and viability criterion.

### Scenario 3 — Relationship-state ablation

Repeat the experiment with continuous relationship variables frozen, removed or replaced by static values. Test whether the full model changes its future behaviour under matched conditions.

### Scenario 4 — Update-order comparison

Compare asynchronous event execution with a synchronous reference. Examine event order, conflict resolution, structural outcomes and reproducibility.

### Scenario 5 — Label permutation

Apply a bijective relabelling to entity identifiers while preserving the relational structure and parameters. The resulting trajectory should be isomorphic under the same event semantics. A result that depends on identifier order indicates an implementation artefact or an undeclared ordering assumption.

### Scenario 6 — Causal opportunity removal

Remove an environmental formation opportunity or its declared causal source. Verify that the corresponding relationship cannot form through an implicit all-pairs pathway.

### Scenario 7 — Schedule variation and space-time determinism

Run the same initial configuration under multiple admissible asynchronous event schedules. Preserve each event's causal dependencies and local rewrite footprint. Compare the resulting event histories, including the identity, causal ancestry and ordering of observable events, not merely the final configuration.

Where the model claims schedule-independent dynamics, test the local conditions required for space-time determinism. Confluence of final configurations is insufficient for a non-terminating system if event locations or timings can still depend on update order.

Where schedules produce different valid histories, record this as schedule sensitivity. Do not conceal it by fixing a scheduler order unless that ordering is a declared part of the model.



## 8. Measurements

Every run must record:
- entity count and discrete-state transitions;
- relationship count, formation and dissolution events;
- continuous relationship state trajectories;
- participant sets, roles and causal parents;
- event time, guards and event order;
- resource balances, transfers and operation costs;
- external opportunity and perturbation history;
- connected components and reachability;
- perturbation response and recovery;
- numerical solver diagnostics and balance residuals.

Task performance is not the primary Stage 1 outcome. The first objective is to establish the substrate's own structural and dynamical behaviour under precise rules.

## 9. Verification and acceptance tests

The executable model is not ready for scientific experiments until it passes:

1. **Typed-structure integrity:** all participant identifiers resolve; arity and roles conform to type signatures.
2. **State-domain integrity:** discrete and continuous state remain within declared domains.
3. **Relationship independence:** relationship variables evolve and affect outcomes independently of entity state storage.
4. **Formation causality:** every new relationship traces to an admissible opportunity or existing causal path.
5. **Locality:** an event can only read and alter its declared causal footprint and interfaces.
6. **Resource integrity:** accounts remain admissible; failed events do not partially debit resources.
7. **Deterministic replay:** deterministic configurations reproduce the same trajectory.
8. **Permutation equivariance:** relabelling structurally equivalent entities does not change the isomorphism class of the outcome.
9. **Numerical convergence:** continuous trajectories are stable under appropriate solver refinement and tolerance checks.
10. **Event auditability:** every discrete and structural event records its guard, causal inputs and effects.
11. **Schedule semantics:** admissible event-order variations are tested; schedule independence is claimed only when the event histories satisfy the declared space-time determinism criterion.
12. **No hidden geometry:** no spatial coordinates or lattice neighbourhoods enter the rule unless explicitly added in a later, justified physical model.
13. **Separation of layers:** model-world quantities are not silently derived from implementation arrays, host memory or hardware operations.

## 10. Stage 1 exit criteria

Stage 1 is successful when:
- the model executes without a fixed spatial lattice;
- discrete entities and independently evolving relationships are represented;
- structural formation and dissolution are explicit;
- events are causally enabled and locally constrained;
- resource accounting is present and passes its integrity checks;
- perturbation and relationship-state ablations are reproducible;
- synchronous/asynchronous differences are documented;
- the implementation is verified against the model contract.

A visually interesting pattern is not a success criterion. An observed structure must be described by reproducible state, relationship, event and measurement records.

### Reference implementation status

A first executable reference implementation, CX-DCO-M0 version 0.1.0, is maintained in the repository's [software/dco_m0 project](https://github.com/zharia/computational-xenobiology/tree/main/software/dco_m0). The [implementation guide](https://github.com/zharia/computational-xenobiology/blob/main/software/dco_m0/README.md) documents the runnable interface and model boundary; [scripts/test_dco_m0.py](https://github.com/zharia/computational-xenobiology/blob/main/scripts/test_dco_m0.py) checks the core contract and [scripts/test_dco_m0_scaling.py](https://github.com/zharia/computational-xenobiology/blob/main/scripts/test_dco_m0_scaling.py) checks population scaling, update-mode timing and numerical refinement.

The implementation currently provides the six M0-A through M0-F controls; discrete entity states; pairwise relationships with continuous trace and coupling state; RK4 integration between declared event boundaries; local asynchronous events and a synchronous comparison sweep; explicit formation opportunities and time-bounded signals; a declared entity reset perturbation; an explicitly shared model-native resource account; atomic activation/formation debits; event provenance and JSON run records.

The prototype deliberately sets active-state maintenance, relationship maintenance and dissolution costs to zero. It does not implement higher-order interactions, emergent dimensionality, scarcity-driven development, active sensing, learned capability or a physical substrate. It uses deterministic event ordering and fixed-step guard evaluation; step refinement and schedule comparisons are required, and the current tests do not establish general space-time determinism.

The expanded suite now contains 17 tests across the two scripts: 14 core contract tests and 3 scaling/refinement tests. The core suite checks that every causal parent refers to an earlier event record, that opportunity and perturbation sources are themselves recorded, and that non-finite parameters are rejected. The scaling suite exercises populations of 3, 6 and 12 entities, successive RK4 step halvings at 0.04, 0.02, 0.01 and 0.005, and the timing difference between synchronous and asynchronous cascades. The earlier 15-test suite passed locally before these provenance hardening changes; the expanded 17-test suite is awaiting repository CI confirmation. This implementation is evidence that a first executable model exists, not evidence that Stage 1 has passed all scientific acceptance criteria or that the model's behaviours generalise beyond its declared fixture.

## 11. Extensions gated by later stages

Do not implement these features in M0 merely because the ontology can represent them:
- higher-order interactions: Stage 2;
- dimensionality feedback and scale-dependent geometry: Stage 3;
- scarcity-dependent formation, maintenance and reorganisation: Stage 4;
- sensory-channel specialisation and active sensing: Stage 5;
- persistent learned capability and transfer: Stage 6;
- direct material computation: Stage 7.

Stage 1's data model should not block later extensions, but the first experiment should remain small enough that its causal structure can be inspected and its results explained.

## 12. Required run record

Each execution must preserve:
- model specification version and source revision;
- initial configuration and environment parameters;
- random seeds and event scheduler settings;
- continuous solver and tolerances;
- relationship opportunity and perturbation schedule;
- resource ledger;
- state and structural event history;
- observation definitions and measurements;
- test results, numerical residuals and known limitations.

The event log is research provenance. Only state variables explicitly retained by the model influence future transitions.

## 13. Falsification conditions

The Stage 1 proposition is weakened if:
- continuous relationship state adds no measurable effect over matched static or discrete-only controls;
- structural formation depends on hidden global access rather than local or environmental opportunities;
- event order or identifiers produce uncontrolled, irreproducible differences;
- the model cannot preserve resource and structural invariants;
- apparent persistence is an artefact of the chosen observation or perturbation procedure.

A failed result should refine or reject the tested rule. It should not be rescued by adding unplanned capabilities to the substrate.
