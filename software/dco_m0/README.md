# CX-DCO-M0 reference implementation

**Model:** \`CX-DCO-M0\` · **Implementation:** \`0.1.0\` · **Maturity:** executable research prototype, not validated science.

This small Python reference model implements the first-stage contract in the [DCO minimal-model protocol](../../docs/protocols/dco-minimal-model-and-experiment-protocol.md). It exists to make the proposed semantics executable and falsifiable. It is not a complete artificial nervous system, organism, artificial-life result or physical model.

## Implemented boundary

- Discrete entity states: \`quiescent\`, \`active\`, \`refractory\`.
- Directed, pairwise relationships with continuous trace and coupling state.
- Candidate relationship flow integrated by classical fixed-step RK4 between event boundaries.
- Explicit environmental formation opportunities; no all-pairs connection search.
- Explicit, time-bounded environmental input signals.
- Local asynchronous state events and a synchronous comparison sweep.
- A shared, abundant model-native resource account with inflow, atomic activation/formation debits and a balance residual. Active-state and relationship maintenance rates, and dissolution cost, are explicitly set to zero in M0 so scarcity selection is not smuggled into Stage 1.
- Perturbation by relationship removal or entity reset.
- Event provenance, causal-parent references, observations and a JSON run record.

Higher-order interactions, dimensionality feedback, scarcity-dependent developmental selection, active sensing, learning/transfer and physical computation are deliberately excluded. Their data and semantics are not claimed by this implementation.

## Run

From the repository root, using Python 3.12 or later (standard library only):

\`\`\`bash
python software/dco_m0/dco_m0.py --condition matrix --source-revision <git-sha> --output dco-m0-matrix.json
python software/dco_m0/dco_m0.py --condition M0-D --source-revision <git-sha> --output dco-m0-run.json
python scripts/test_dco_m0.py
python scripts/test_dco_m0_scaling.py
\`\`\`

The matrix runs M0-A through M0-F:

| Condition | Topology | Relationship state | Update semantics |
|---|---|---|---|
| M0-A | Fixed | Static | Asynchronous |
| M0-B | Fixed | Continuous | Asynchronous |
| M0-C | Dynamic | Static | Asynchronous |
| M0-D | Dynamic | Continuous | Asynchronous |
| M0-E | Dynamic | Continuous | Synchronous comparison |
| M0-F | Dynamic | Continuous | Asynchronous reference |

All conditions begin from the same initial relational structure and declared environment fixture. The additional \`b → c\` relationship can form only through the supplied opportunity; fixed-topology controls reject it. The environment sends a time-bounded input to entity \`a\` and applies a declared reset perturbation to entity \`c\`.

## Numerical and event semantics

Relationship state is integrated with classical fourth-order Runge–Kutta at a declared maximum step size. Integration intervals are split at external event times and entity dwell-time boundaries. Activation guards are evaluated at those boundaries; consequently guard-crossing precision is bounded by the integration step, and step refinement is mandatory. This first implementation does not claim adaptive root finding.

Asynchronous mode applies one enabled local event at a time and recomputes guards. Synchronous mode evaluates the eligible set from one pre-sweep state and then applies the sweep. \`--event-order reverse\` permits a schedule-sensitivity comparison. The contract tests add two simultaneously eligible but locally independent activations: their event order changes under the two schedules while their final state agrees in this abundant-resource fixture. This is a narrow commutativity check, not a claim of general schedule-independent space-time dynamics.

## Resource semantics

The fixture uses one explicitly shared **model-native budget unit** account, referenced by entities and relationships. Its balance is:

\`final = initial + cumulative inflow − accepted event debits\`.

Formation and activation debits are atomic. A failed reservation changes neither the stock nor the target structure/state, and is recorded in the ledger. The M0 fixture has one shared account and one resource kind; it does not exercise inter-account transfers or resource conversions. These units are not joules, power, exergy or measured hardware cost. Maintenance and dissolution costs are explicitly zero in M0; there is no scarcity-driven maintenance or selection mechanism in Stage 1.

## Run provenance

The JSON run record includes model/version, source revision (or an explicit \`not_supplied\` marker), Python version, condition parameters, initial state, abstract environment inputs, numerical method/step size, event history and causal parents, observations, resource ledger, balance residual and limitations. Adaptive solver tolerances are not applicable to this fixed-step RK4 implementation; guard tolerance and step size are recorded.

## Validation status

The 14-test core suite checks the six-condition matrix, absence of implicit all-pairs formation, opportunity provenance, independent continuous relationship evolution, atomic resource failure, deterministic replay, label-relabel equivariance, fixed-step refinement, schedule-variant execution, perturbation application, causal-parent validity and rejection of non-finite parameters. The causal-parent test requires every parent to identify an earlier recorded event; environmental opportunities and perturbations are explicit source events, while entity, relationship and account references appear in read footprints. The three-test scaling suite checks 3/6/12-entity configurations, decreasing differences under successive RK4 step halvings at 0.04/0.02/0.01/0.005, and the observable timing difference between synchronous and asynchronous cascades. The baseline is deterministic and has no random seed; any later stochastic variant must include independent seed sweeps. The expanded 17-test suite is awaiting confirmation by the latest repository CI run.

Passing these tests establishes conformance to these executable checks only. It does not establish emergence of dimensionality, higher-order irreducibility, biological organisation, life, cognition, physical viability or generality across environments.

## Licensing

No separate software licence has been assigned to this prototype. The repository's [licensing decision](../../LICENSING.md) remains open; public visibility must not be interpreted as permission to reuse it.
