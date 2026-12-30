---
id: CX-0013
title: Implement and verify the CX-DCO-M0 reference substrate
type: research
status: in-review
priority: high
workstream: WS-DCO
milestone: M-004
sprint:
owner: unassigned
created: 2026-12-30
updated: 2026-12-30
due:
depends_on: [CX-0012]
tags: [developmental-computation, executable-model, hybrid-dynamics, reproducibility]
---

# Objective

Implement the bounded CX-DCO-M0 Stage 1 reference substrate defined by the CX-0012 formal foundations and minimal-model protocol. Produce an inspectable executable model, deterministic run records and contract tests without expanding into later-stage capabilities or claiming biological or physical validity.

## Scope

### Included

- Discrete entity states: quiescent, active and refractory.
- Directed pairwise relationships with independently evolving continuous trace and coupling state.
- Fixed-topology and dynamic-topology conditions.
- Explicit relationship-formation opportunities; no hidden all-pairs connection mechanism.
- Declared environmental signals and perturbation events.
- Continuous relationship integration by fixed-step RK4 between declared event boundaries.
- Local asynchronous state events and a synchronous comparison mode.
- An explicitly shared, abundant model-native resource account with atomic activation/formation debits and balance auditing.
- Event provenance, causal-parent references, observations and JSON run records.
- Matched M0-A through M0-F comparison conditions.
- Reproducible contract tests and repository CI integration.

### Excluded

- Higher-order interactions and higher-order irreducibility experiments.
- Emergent geometry or dimensionality claims.
- Scarcity-driven maintenance, reorganisation or selection pressure.
- Active sensing, sensory specialisation, developmental learning or transfer.
- Physical energy mapping, physical hardware or claims of biological organisation, life, cognition, agency or consciousness.
- Environment-coupled scientific studies using a specified CX-WLD/CX-ENV world model; those follow after the bounded substrate has been reviewed.

## Acceptance criteria

- [x] Standard-library Python reference implementation exists at software/dco_m0/.
- [x] M0-A through M0-F conditions are executable from a common declared fixture.
- [x] Relationship-state dynamics implement the candidate trace/coupling flow from the protocol.
- [x] Entity-state guards and dwell transitions are represented as explicit local events.
- [x] Formation requires a declared opportunity; no global all-pairs oracle exists.
- [x] The abstract environment supplies explicit signals, opportunities, perturbations and resource inflow.
- [x] Shared model-native resources have atomic debits, a ledger and a balance residual; physical energy is not inferred.
- [x] Event histories carry provenance and causal-parent references, and run records disclose model limitations.
- [x] Deterministic replay, label relabelling, numerical step refinement, schedule-order variation, resource failure and perturbation tests are included.
- [x] Fourteen core contract tests and three additional population-size, RK4-refinement and update-semantics tests are included.
- [ ] The expanded 17-test suite passes in the repository's GitHub Actions workflow.
- [ ] The implementation and test evidence are independently reviewed.
- [ ] Independent review confirms that the implementation conforms to the formal and experimental contract.
- [ ] Independent review of population-size, step-refinement and schedule-sensitivity evidence is completed before Stage 1 is declared complete.

## Implementation boundaries and known limitations

The initial reference fixture uses three entities, one initial relationship and one declared relationship-formation opportunity; scaling tests additionally exercise 6- and 12-entity configurations. It uses one shared resource account with one model-native stock and abundant supply; inter-account transfers and resource conversions are not exercised. Active-state maintenance, relationship maintenance and dissolution costs are explicitly zero. These choices isolate the first relational dynamics and do not test resource-gradient selection.

The continuous relationship equations use classical fixed-step RK4. Entity activation guards are evaluated at declared integration boundaries, so guard-crossing accuracy is bounded by the step size. The implementation makes no claim of adaptive root finding. A limited forward/reverse schedule test shows that the order of two independent activations can change while the final state agrees in the abundant-resource fixture; this does not establish general space-time determinism.

The environment is an abstract test fixture, not a CX-WLD/CX-ENV world. The executable prototype is not a validated scientific model.

## Outputs

- [CX-DCO-M0 implementation guide](../../software/dco_m0/README.md)
- [CX-DCO-M0 Python implementation](../../software/dco_m0/dco_m0.py)
- [CX-DCO-M0 core contract tests](../../scripts/test_dco_m0.py)
- [CX-DCO-M0 scaling and numerical-refinement tests](../../scripts/test_dco_m0_scaling.py)
- [DCO minimal-model protocol](../../docs/protocols/dco-minimal-model-and-experiment-protocol.md)
- [CX-DCO programme specification](../../docs/research/developmental-computational-organisation.md)
- [M-004 milestone](../milestones/M-004-developmental-computational-organisation.md)

## Progress log

### 2026-12-30

- Implemented CX-DCO-M0 version 0.1.0 as a standard-library Python reference prototype.
- Added six matched conditions, explicit opportunity-based topology growth, continuous pairwise relationship state, asynchronous and synchronous state-event semantics, a shared resource ledger, perturbations and JSON run records.
- Expanded the core suite to 14 tests with causal-parent referential integrity, explicit environmental source events and rejection of non-finite model inputs. The separate three-test scaling/refinement suite continues to cover 3/6/12-entity fixtures, successive RK4 step halvings and the observable synchronous/asynchronous timing distinction. The expanded suite is pending its CI run.
- Integrated the test script into the repository workflow; CI and independent review remain pending.
