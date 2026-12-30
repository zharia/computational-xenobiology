# CX-DCO protocol: environment-coupling interface

**Protocol ID:** CX-DCO-P-04  
**Status:** Proposed interface contract v0.1  
**Applies to:** CX-DCO-M0 and subsequent environment-coupled research  
**Related specifications:**
- [CX-DCO programme](../research/developmental-computational-organisation.md)
- [Primitive ontology and hybrid semantics](../methods/dco-primitive-ontology-and-hybrid-semantics.md)
- [Minimal model and first experiments](dco-minimal-model-and-experiment-protocol.md)
- [Computational Model Specification](../methods/computational-model-specification.md)
- [CX-0008 Xenomorphic Environment Specification work item](../../project/work-items/CX-0008-xenomorphic-environment-specification.md)

## 1. Purpose

This protocol defines how a developmental computational substrate is to be coupled to a scientifically specified xenomorphic environment without collapsing the distinction between the target world, its formal representation, the DCO substrate and the software that executes either model.

The purpose is not to turn M0 into a world simulator. It is to define a traceable interface through which a specified CX-WLD/CX-ENV model can constrain DCO development, and through which later DCO outputs may affect that environment only where an explicit process mapping justifies the effect.

**Governing rule:** no environmental quantity, computational state or event may cross the interface without a declared meaning, type, unit or model-native status, temporal semantics, causal provenance and mapping rule.

## 2. Coupling maturity levels

The following levels describe interface maturity. They are not claims about biological complexity or scientific validity.

| Level | Coupling form | Meaning | CX-DCO status |
|---|---|---|---|
| F0 — scripted fixture | Predetermined inputs to DCO | Inputs are specified in advance and replayed as external events. No world model is dynamically queried. | Implemented by CX-DCO-M0 v0.1. |
| F1 — environment-forced | Specified environment model to DCO | The environment model supplies time- and state-dependent inputs. DCO outputs remain observations; they do not modify the environment. | Next integration target; not implemented. |
| F2 — reciprocal exchange | Environment to DCO and declared DCO actions to environment | Selected DCO outputs are translated into environment-process inputs under explicit preconditions, costs and timing. | Future capability; not implemented. |
| F3 — co-evolving subsystems | Jointly evolving environment and organisation | Both subsystems evolve with explicit feedback, shared boundaries and a composed validation plan. | Future capability; not implemented. |

A more elaborate coupling level is not automatically a better model. Use the lowest level that can answer the declared scientific question.

## 3. Current M0 boundary: F0

CX-DCO-M0 version 0.1 provides a scripted abstract fixture. Its current environmental inputs are:

| Input | Current semantics | Explicit limitation |
|---|---|---|
| Environmental signal | A time-bounded, dimensionless model-native drive applied to a declared entity. | It is not a physical field strength, voltage, concentration, photon flux or calibrated signal. Propagation, attenuation, noise and transduction are not modelled. |
| Formation opportunity | A declared event naming two participants, its time, initial relationship weight, model-native resource cost and provenance. | It represents an admissible opportunity, not a coordinate-based encounter or an all-pairs connection mechanism. |
| Perturbation | A declared event that removes a relationship or resets an entity to quiescence. | It is a test intervention unless mapped to a specified environmental process. |
| Resource inflow | A constant, uniform rate into one shared model-native resource account. | It is not a local environmental resource field, a physical energy flux, a material reservoir or a test of resource gradients. |

The fixture records internal DCO events and observations. Those records are not actions upon an external world. In particular, an entity activation must not be interpreted automatically as movement, signalling, metabolism, heat release or any other physical environmental effect.

M0's input schedules are supplied in substrate model time. The prototype does not yet query a CX environment model, sample a changing field, map spatial coordinates to entities, or exchange state with another solver.

## 4. Interface contract

Every coupled model must carry a versioned interface manifest. At minimum it declares:

1. **Identity:** environment model ID and version, DCO model ID and version, interface ID and version, source revisions and run identifier.
2. **Direction:** environment-to-DCO input, DCO-to-environment output, or observation-only.
3. **Port type:** named event or continuous quantity, its schema and admissible domain.
4. **Quantity semantics:** quantity kind, unit, reference frame and whether it is physical, dimensionless, normalised or model-native.
5. **Targeting:** the entity, relationship, account or environmental process to which the value applies; include the mapping or attachment function.
6. **Time semantics:** time coordinate, conversion rule between model clocks, sampling interval, event timing, interpolation or hold rule, latency and event ordering.
7. **Boundary semantics:** source, sink, reservoir, transfer or exchange across the declared system boundary; conservation assumptions and residuals where applicable.
8. **Causal provenance:** source process, causal parent or observation, transformation applied by the adapter and any rejected or clipped input.
9. **Uncertainty:** input uncertainty, parameter uncertainty, numerical uncertainty and how these are propagated or deliberately held fixed.
10. **Validation evidence:** interface tests, dimensional checks, invariants, calibration basis where applicable and known limits.

An implementation must reject unknown port types, out-of-domain values, unresolved targets, incompatible units and events outside the declared run horizon. It must not silently coerce a physical quantity into a model-native scalar.

## 5. Environment-to-DCO inputs

### 5.1 Signal inputs

A signal port must declare the signal-generating process, carrier or medium where relevant, amplitude quantity, units, propagation assumptions, temporal form, noise, attenuation, reception rule and uncertainty.

A world model may supply a physical signal such as a concentration, pressure fluctuation, radiative flux or chemical potential difference. The adapter must not pass that physical value directly as M0's dimensionless activation drive. It must specify and justify a transduction or normalisation function, including its domain, saturation, temporal response and uncertainty.

### 5.2 Formation opportunities

A formation opportunity must derive from a declared environmental or existing causal process: for example, an interaction encounter, shared channel, contact event or other specified mechanism. The adapter records why those participants became jointly eligible.

The absence of fixed coordinates does not permit unrestricted global discovery. If a world model is spatial, its mapping from locations or fields to DCO participants must be explicit. If the substrate remains purely relational, the interface must use a declared causal or channel relation rather than inventing a spatial neighbourhood.

### 5.3 Perturbations

A perturbation must be generated by a named environmental process or be explicitly labelled as an experimental intervention. The adapter records its target, magnitude or operation, duration, time, expected affected state and uncertainty.

A reset-to-quiescence operation is only a model intervention. It is not a substitute for deriving the effect of temperature, radiation, mechanical stress, chemical exposure or another physical perturbation.

### 5.4 Resources

The interface must distinguish resource stocks, flows, capacities, permissions and computational opportunities. A physical energy or material flow must retain its physical units and boundary definition until an explicit conversion maps it into a DCO resource account.

The current M0 account is one shared model-native stock with uniform inflow. Consequently, it can support a first interface test only where the environmental process is deliberately aggregated to that account and the scientific question does not depend on local resource gradients, multiple resource types, transport constraints or differential maintenance. A study requiring those effects must extend the resource model under the resource-accounting protocol; it must not simulate them by varying activation thresholds or relabelling an abstract scalar as energy.

## 6. Mapping and locality

A coupling adapter is part of the scientific model, not merely glue code. It must specify:

- the source variables or events in the environment model;
- the transformation from those variables to DCO inputs;
- the entities, relationships or accounts that receive the inputs;
- the temporal sampling and update rule;
- the spatial or relational assumptions used by the mapping;
- the uncertainty and information lost in the transformation.

For a spatial environment, a DCO entity may be attached to a material location, region or sensor-bearing component only when the model explicitly defines that attachment. The substrate's abstract entity IDs do not imply positions. For a non-spatial relational substrate, interaction opportunities must be generated by explicit environment or causal-channel processes, not a hidden all-pairs lookup.

## 7. DCO-to-environment outputs

F0 and F1 treat DCO state changes as observations only. They do not modify environmental state.

For F2, an internal DCO event becomes an environmental action only through a separately declared action mapping. The action contract must include:

- the originating DCO event and its causal ancestry;
- action type and target environmental process;
- preconditions and admissibility checks;
- effect magnitude, quantity kind and units;
- resource and time cost, including latency;
- expected environmental state transition;
- rejection, failure and rollback semantics;
- validation evidence for the mapped effect.

Activation, relationship formation and internal state changes have no environmental effect by default. A model that needs a computational entity to emit a signal, consume a reservoir or modify a medium must specify that as an explicit output action with a defensible mapping.

F3 requires a composed model boundary and validation plan for the mutually coupled system. Component-level test success does not validate the coupled system.

## 8. Time and event ordering

The interface manifest must distinguish environment time from DCO model time. If they differ, the conversion is explicit and versioned. The coupling rule must state whether environmental values are sampled, interpolated, integrated, or held constant between samples.

External events at the same model time require a declared tie-breaking or joint-event rule. Asynchronous DCO events must retain their local causal footprints and event provenance. A time-step change in either subsystem must trigger a coupling-convergence check; a coupled result cannot rely on an undocumented scheduler order.

## 9. Minimum F1 integration acceptance

The first environment-forced pilot should not add active sensing, scarcity-driven developmental selection, higher-order interactions or physical computation unless the chosen scientific question requires and justifies them. It should preserve the M0 substrate semantics while replacing the scripted fixture with an adapter to one specified CX-WLD/CX-ENV model.

Before the pilot is treated as an environment-coupled CX result, it must:

- identify a specified xenomorphic environment and its evidence class, boundary, governing assumptions, composition, dynamics and scales;
- identify the environmental processes that materially constrain the DCO question;
- provide a versioned interface manifest with units, time semantics, mappings and provenance;
- pass port type, domain, target, time-horizon and causal-provenance tests;
- preserve substrate parameters, initial conditions and DCO version across controlled environmental conditions;
- compare at least one environment-forced condition with a declared constant or disconnected-input control;
- report environmental and substrate observations separately, then report any coupled-system metrics;
- demonstrate that the result is not an artefact of the adapter, temporal sampling or hidden global access.

The first pilot environment is not selected by this protocol. Selection must follow the CX environment specification and the scientific question, rather than choosing a visually attractive setting.

## 10. Comparative and reciprocal research gates

After an F1 pilot has been validated, reuse the same substrate and adapter semantics across distinct or controlled variants of the environment. Vary one material environmental factor at a time where causal attribution is intended; preserve all environment and substrate versions, initial conditions, parameter provenance and run manifests.

Do not advance to F2 merely because DCO events are available in a log. A reciprocal action requires a scientific interpretation, explicit process mapping and a verified effect on the target environment. F3 additionally requires stability, invariance and validation checks for the composed system.

## 11. Status and limitations

This protocol defines a proposed interface contract. It does not implement an F1 adapter, select a target environment, validate any environment-coupled DCO behaviour, define physical energy equivalences or establish reciprocal environmental agency.

The current CX-DCO-M0 prototype remains at F0. Its explicit inputs are suitable for testing the substrate's event and state semantics only. The next implementation target is an F1 one-way adapter after CX-0008 and the relevant environment model have been specified and reviewed.
