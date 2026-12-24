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
- Machine-readable interchange vocabulary, structural schema, semantic validator and cross-substrate fixtures.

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
- [x] Machine-readable interchange representation is selected through comparative requirements analysis.
- [x] Structural and semantic validation fixtures cover graph-rewrite and cellular-automaton substrates.
- [x] Minimal executable models instantiate and test the shared organisational invariants in both substrates.
- [ ] External review resolves or records major semantic objections.

## Dependencies and risks

Depends on the shared knowledge semantics (CX-0006), environment ontology (CX-0005) and model contract (CX-0007). Principal risk: definitions may appear substrate-neutral while quietly assuming discrete entities, state-based identity or successor-tree reproduction. These assumptions must remain visible and revisable.

## Outputs

- [Ontology of computationally realised biological organisation](../../docs/theory/ontology-of-computational-biological-organisation.md)
- [Ontology of communication and information coupling](../../docs/theory/ontology-of-communication-and-information-coupling.md) (companion domain module; tracked separately under CX-0011)
- [Machine-readable interchange specification](../../docs/methods/biological-organisation-interchange.md)
- Vocabulary, schema and validation fixtures under data/ontologies, data/schemas and data/validation/biological-organisation.

## Progress log

### 2026-12-24
- Inspected the existing computational ontology work item and retained its environment-level scope.
- Drafted a domain ontology module with typed concepts, operational distinctions, mathematical scaffolds, non-equivalences and a boundary-case test suite.
- Compared JSON Schema/JSON, YAML, RDF/OWL, JSON-LD, property graphs and executable transition systems; selected JSON Schema + JSON instances as the initial interchange/validation layer, retaining stable concept identifiers for future linked-data mappings.
- Added a versioned vocabulary, Draft 2020-12 instance schema, graph-rewrite and cellular-automaton fixtures, and a semantic validator for relation signatures, referential integrity, concept coverage and representational-layer separation.
- Added executable graph-rewrite and cellular-automaton test worlds. Both run perturbation recovery, resource consumption, guarded successor production, inheritance, mutation, differential propagation and collective coupling checks.
- Cross-substrate fixtures express the same ten organisational concepts without equating their native resources or mechanics. This validates interchange portability, not dynamic equivalence or life.
- External semantic review and executable model integration remain open.


### 2026-12-24 — communication ontology integration
- Added a companion communication ontology rather than overloading the general biological-organisation module with mechanism-specific detail.
- Extended the shared vocabulary and instance schema additively with communication concepts, typed channel-chain relations and capacity-measure entities; existing organisational fixtures retain their v1.0.0 instance contract.
- Linked the communication module from the parent ontology and theory index. Communication-specific cross-substrate fixtures and external review are tracked separately in CX-0011.
