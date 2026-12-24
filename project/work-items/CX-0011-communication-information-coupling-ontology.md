---
id: CX-0011
title: Formalise communication and information coupling ontology
type: technical
status: in-progress
priority: high
workstream: WS-COM
milestone: M-003
sprint:
owner: unassigned
created: 2026-12-24
updated: 2026-12-24
due:
depends_on: [CX-0010, CX-0005, CX-0007]
tags: [ontology, communication, information-theory, coupling, substrate-independence]
---

# Objective

Formalise a substrate-open ontology for communication and information coupling, preserving the distinctions between source state, encoding, signal, channel, reception, transduction, decoding, functional interpretation, reciprocal feedback and distributed processing.

## Rationale

The CX-COM research programme already defines a substantially richer communication architecture than the general biological-organisation ontology previously represented. This work makes those principles first-class concepts and machine-readable relations rather than leaving them solely in a research-programme document.

The ontology must remain neutral between physical biological channels and computationally native channels. It must not collapse statistical dependence into communication, channel capacity into receiver capacity, successful decoding into semantic understanding, or reciprocal coupling into shared consciousness.

## Scope

### Included
- Typed concepts for signals, channels, encoding, transduction, representation, decoding, interpretation, tasks, feedback and capacity measures.
- Three distinct capacity boundaries: channel capacity, transduction capacity and functional interpretive capacity.
- Adaptive calibration between initially incompatible representations.
- Reciprocal coupling and the stronger hypothesis of distributed processing.
- Causal criteria, alternative explanations and counterexample tests.
- Machine-readable vocabulary, schema and cross-substrate communication fixtures.

### Excluded
- A universal semantic theory or definition of meaning.
- A claim that communication requires intentional signalling, nervous systems, spatial channels or symbolic messages.
- A universal scalar for cognitive or communicative bandwidth.
- Claims of shared consciousness, unified agency or organismal fusion from communication alone.

## Acceptance criteria
- [x] Communication chain and its non-equivalent stages are specified.
- [x] Channel, transduction and functional interpretive capacities are separately defined.
- [x] Adaptive calibration, reciprocal coupling and distributed processing are distinguished.
- [x] Causal communication is distinguished from correlation and shared-input explanations.
- [x] Parent ontology and theory index link the communication module.
- [x] Shared vocabulary and instance schema include communication concepts and typed relations.
- [x] Graph-rewrite and cellular-automaton fixtures represent communication using different substrate-native mechanisms.
- [x] CI validator requires communication concept coverage across both substrate fixtures.
- [ ] External semantic review.
- [ ] Dynamic communication experiments establish the validity and limits of the cross-substrate mappings.

## Outputs

- [Communication and information coupling ontology](../../docs/theory/ontology-of-communication-and-information-coupling.md)
- [Parent biological-organisation ontology](../../docs/theory/ontology-of-computational-biological-organisation.md)
- [Machine-readable vocabulary](../../data/ontologies/cx-biological-organisation-vocabulary.json)
- [Instance schema](../../data/schemas/cx-biological-organisation-instance.schema.json)
- [Graph-rewrite fixture](../../data/validation/biological-organisation/graph-rewrite-world.json)
- [Cellular-automaton fixture](../../data/validation/biological-organisation/cellular-automaton-world.json)

## Progress log

### 2026-12-24
- Audited CX-COM against the biological-organisation ontology and identified a substantial conceptual gap: communication was represented only as a generic relation.
- Added a companion ontology specifying the communication chain, causal criteria, three distinct capacity measures, adaptive calibration, reciprocal coupling and distributed processing.
- Extended the machine-readable vocabulary and JSON Schema with communication concepts, entity types and typed relations.
- Extended both graph-rewrite and cellular-automaton fixtures with distinct native communication pathways, receiver systems, calibration, feedback and capacity measures.
- Strengthened the semantic validator so both fixtures must cover the communication concepts as well as the original organisational concepts.
- The fixtures establish representational portability only. They do not establish dynamic equivalence, physical commensurability or biological existence.
