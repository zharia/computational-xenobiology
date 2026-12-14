---
id: CX-0006
title: Define the Scientific Knowledge Model
type: research
status: proposed
priority: high
workstream: WS-COM
milestone: M-003
sprint:
owner: unassigned
created: 2026-12-14
updated: 2026-12-14
due:
depends_on: [CX-0002, CX-0004]
tags: [knowledge-model, semantics, epistemology, metadata]
---

# Objective

Define a substrate-open, provenance-aware semantic model for representing CX concepts, claims, systems, models, evidence and their relationships.

## Rationale

The field needs a common scientific language that remains independent of its software implementations and preserves the distinction between epistemic standing, research progress, model maturity and evidence class.

## Scope

### Included
- Record classes, identifiers and typed relationships.
- Controlled vocabularies for epistemic, research and model status.
- Explicit scale and substrate descriptors.
- Evidence classification consistent with the CX evidence hierarchy.
- Provenance and source requirements.
- A machine-readable schema and reusable record template.

### Excluded
- Selection of a graph database, ontology language or triple store.
- Adoption of UEWS-specific theoretical or semantic commitments.
- Claims that metadata can resolve scientific disputes.

## Acceptance criteria
- [ ] Record classes and relationship vocabulary are documented.
- [ ] Epistemic status, research status, model status and evidence class are independent fields.
- [ ] The existing CX evidence hierarchy remains authoritative.
- [ ] JSON Schema validates the canonical record structure.
- [ ] At least three contrasting examples can be represented without terrestrial-substrate assumptions.
- [ ] Limitations, extension rules and provenance requirements are documented.

## Outputs

- `docs/methods/knowledge-model.md`
- `data/schemas/cx-knowledge-record.schema.json`
- `templates/scientific-knowledge-record.yaml`

## Dependencies and risks

The model must remain permissive enough for unfamiliar architectures while strict enough to prevent ambiguous records. Prematurely fixing a universal ontology would risk encoding current assumptions as disciplinary axioms.
