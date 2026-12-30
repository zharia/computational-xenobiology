---
id: CX-0014
title: Define the CX-DCO environment-coupling interface
type: research
status: in-review
priority: high
workstream: WS-DCO
milestone:
sprint:
owner: unassigned
created: 2026-12-30
updated: 2026-12-30
due:
depends_on: [CX-0007, CX-0008, CX-0012, CX-0013]
tags: [developmental-computation, environment-coupling, model-interoperability, provenance]
---

# Objective

Define a versioned, scientifically explicit interface between the developmental computational substrate and a specified CX-WLD/CX-ENV model. Preserve the distinction between the current scripted M0 test fixture, one-way environment forcing and future reciprocal environment–organisation coupling.

## Scope

### Included

- Coupling maturity levels F0 (scripted fixture), F1 (one-way environment-forced), F2 (reciprocal event exchange) and F3 (co-evolving subsystems).
- Required interface manifest: model identity/version, ports, units or model-native semantics, target mapping, time, boundaries, causality, provenance, uncertainty and validation evidence.
- Formal description of the existing M0 signal, formation-opportunity, perturbation and shared-resource inputs and their limitations.
- F1 acceptance requirements for coupling to a specified CX-WLD/CX-ENV model.
- Separation of DCO observations from actions that are permitted to alter an environment.
- Alignment with CX-0007 Computational Model Specification and CX-0008 Xenomorphic Environment Specification.

### Excluded

- Selecting or inventing a target world without completing its environment specification.
- Implementing an F1 adapter before a specified environment model and its interfaces have been reviewed.
- Reciprocal environmental action or a co-evolving environment.
- Active sensing, scarcity-driven developmental selection, higher-order dynamics or physical computation merely to make the coupling appear more elaborate.
- Claims that the current M0 test fixture is an environment-coupled CX study.

## Acceptance criteria

- [x] F0–F3 coupling maturity levels are defined without conflating them with scientific maturity.
- [x] Current M0 input ports and their model-native semantics and limitations are documented.
- [x] Interface manifest requirements cover identity, direction, type, quantity, mapping, time, boundary, provenance, uncertainty and validation.
- [x] DCO observations are distinguished from environment-changing actions.
- [x] F1 integration acceptance conditions and control requirements are specified.
- [ ] Independent review confirms consistency with CX-0007 and the completed CX-0008 environment specification.
- [ ] A target CX-WLD/CX-ENV environment model is specified and reviewed before adapter implementation.
- [ ] An F1 adapter is implemented and verified against its interface manifest.

## Outputs

- [DCO environment-coupling interface protocol](../../docs/protocols/dco-environment-coupling-interface.md)
- [CX-DCO programme specification](../../docs/research/developmental-computational-organisation.md)
- [CX-DCO workstream](../workstreams/developmental-computational-organisation.md)
- [CX-0007 Computational Model Specification](../../docs/methods/computational-model-specification.md)
- [CX-0008 Xenomorphic Environment Specification work item](CX-0008-xenomorphic-environment-specification.md)

## Progress log

### 2026-12-30

- Specified F0–F3 coupling maturity and the current status of CX-DCO-M0 at F0.
- Defined typed, versioned environment-to-DCO port and provenance requirements.
- Formalised one-way F1 integration as the next target and explicitly gated reciprocal action behind a defensible output mapping.
- Kept pilot-world selection and adapter implementation dependent on a specified and reviewed CX environment model.
