---
id: CX-0010
title: Formalise computational biological organisation ontology
type: technical
status: in-review
priority: high
workstream: WS-COM
milestone: M-003
sprint:
owner: unassigned
created: 2026-12-24
updated: 2026-12-24
due:
depends_on: [CX-0005, CX-0006, CX-0007]
tags: [ontology, biological-organisation, formalisation, substrate-independence]
---

# Objective

Specify and validate a substrate-open ontology for biological concepts realised in computational worlds, preserving the distinction between organisational principles, mechanisms, substrates, world semantics and implementations.

## Rationale

CX uses biology as a source of demonstrated organisational possibilities, not as a universal implementation blueprint. The ontology must represent persistence, boundaries, self-maintenance, resources, reproduction, heredity, variation, adaptation, selection, evolution, interaction and collective organisation without assuming terrestrial chemistry, cellularity, Euclidean locality or a fixed organism/agent model.

This work is a domain module of the wider computational ontology (CX-0005). It does not replace the environment ontology or change the field's environment-centred mandate.

## Scope

### Included
- Typed conceptual entities and relations for computationally realised biological organisation.
- Operational distinctions for identity, persistence, boundary, maintenance, viability, resource, reproduction, heredity, lineage, variation, adaptation, selection and evolution.
- Formal transition and population-level mathematical scaffolds.
- Boundary cases and counterexamples to detect semantic overreach.
- Requirements for a future machine-readable ontology and validation fixtures.

### Excluded
- A universal necessary-and-sufficient definition of life.
- Commitment to a specific ontology language, database, programming language or simulator.
- Claim that computational demonstration establishes physical or biological existence.
- Treating model-native resources as physical energy without a justified mapping.

## Acceptance criteria
- [x] Conceptual ontology defines core types and their intended semantics.
- [x] Identity, persistence, boundaries, resources and self-maintenance are operationally distinguished.
- [x] Reproduction, heredity, lineage, variation, adaptation, selection and evolution are distinguished.
- [x] Mathematical scaffolds and non-equivalences are documented.
- [x] Boundary-case suite identifies contrasting and disputed systems.
- [ ] Machine-readable representation is selected through comparative requirements analysis.
- [ ] Validation fixtures are implemented and tested against at least two materially different computational substrates.
- [ ] External review resolves or records major semantic objections.

## Dependencies and risks

Depends on the shared knowledge semantics (CX-0006), environment ontology (CX-0005) and model contract (CX-0007). Principal risk: definitions may appear substrate-neutral while quietly assuming discrete entities, state-based identity or successor-tree reproduction. These assumptions must remain visible and revisable.

## Outputs

- [Ontology of computationally realised biological organisation](../../docs/theory/ontology-of-computational-biological-organisation.md)

## Progress log

### 2026-12-24
- Inspected the existing computational ontology work item and retained its environment-level scope.
- Drafted a domain ontology module with typed concepts, operational distinctions, mathematical scaffolds, non-equivalences and a boundary-case test suite.
- Deferred machine-readable serialisation and cross-substrate validation until the conceptual semantics have been reviewed.
