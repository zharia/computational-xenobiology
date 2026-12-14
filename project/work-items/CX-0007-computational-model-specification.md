---
id: CX-0007
title: Define the Computational Model Specification
type: technical
status: proposed
priority: high
workstream: WS-COM
milestone: M-003
sprint:
owner: unassigned
created: 2026-12-14
updated: 2026-12-14
due:
depends_on: [CX-0005, CX-0006]
tags: [computational-models, specification, validation, reproducibility]
---

# Objective

Define a portable scientific contract for CX computational models, independent of the software implementation used to execute them.

## Rationale

A shared model specification will allow models to be compared, composed, reproduced and criticised without confusing scientific semantics with code structure or simulator-specific conventions.

## Scope

### Included
- Target system, substrate assumptions and representation.
- System boundary and environmental exchanges.
- Spatial, temporal, organisational and informational scales.
- State variables, parameters, processes, inputs and outputs.
- Applicable physical and chemical constraints.
- Numerical methods, verification, validation and reproducibility.
- Machine-readable schema and reusable model template.

### Excluded
- Mandating a simulator, programming language or numerical method.
- Treating every model as a thermodynamic or chemical model.
- Treating successful software execution as empirical validation.

## Acceptance criteria
- [ ] Model semantics are specified independently of implementation.
- [ ] Boundary, scale and cross-scale coupling assumptions are explicit.
- [ ] Applicable and inapplicable conservation/admissibility constraints can be declared with reasons.
- [ ] Verification and empirical validation are separate.
- [ ] A model's physical, hypothetical, abstract or virtual status is explicit.
- [ ] JSON Schema validates the canonical model specification.
- [ ] At least two materially different model classes can be represented.

## Outputs

- `docs/methods/computational-model-specification.md`
- `data/schemas/cx-computational-model.schema.json`
- `templates/computational-model-specification.yaml`

## Dependencies and risks

The specification must not impose terrestrial chemistry as a universal default. It must also avoid becoming a bureaucratic checklist whose fields are completed mechanically without scientific meaning.
