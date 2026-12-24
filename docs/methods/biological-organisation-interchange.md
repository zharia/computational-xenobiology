# Machine-readable biological-organisation ontology

**Status:** Interchange instance contract v1.0.0 with vocabulary v1.1.0, provisional. The schema extension is additive and existing v1.0.0 instances remain valid. This is a validation and exchange contract, not a claim that the ontology is complete or that a fixture constitutes living matter.

## Representation decision

The first machine-readable representation is a **JSON vocabulary + JSON Schema + JSON instance records**. JSON is the canonical interchange syntax. YAML serialisations may be used for authoring where convenient, provided they validate against the same schema.

This is deliberately modest. The repository already uses JSON Schema Draft 2020-12, PyYAML and jsonschema in its validation pipeline. Reusing these dependencies keeps the representation inspectable, versionable and testable without imposing a graph database, ontology reasoner or application runtime.

### Comparative assessment

| Candidate | Strength | Limitation at this stage | Decision |
|---|---|---|---|
| JSON Schema + JSON instances | Structural validation, broad tooling, CI integration, explicit versioning | Does not itself provide rich ontology inference or temporal logic | **Adopt as interchange/validation layer** |
| YAML | Readable authoring, comments and compact records | Parsing and schema semantics vary; weaker canonicalisation | Permit as authoring syntax |
| RDF / OWL | Mature graph semantics, shared vocabularies and description-logic reasoning | Adds modelling commitments and reasoning complexity; does not specify executable transition semantics | Defer pending demonstrated inference requirements |
| JSON-LD | Bridges JSON records and linked-data identifiers | Context governance adds complexity before linked-data use cases exist | Defer; stable concept IDs preserve a migration path |
| Property graph / graph database | Natural for traversing large relation networks | Storage technology is not ontology semantics; adds operational infrastructure | Not canonical |
| Executable model / transition system | Expresses dynamics, invariants and substrate-specific behaviour | Conflates vocabulary with a particular simulator if made the ontology itself | Keep separate from the interchange ontology |

JSON Schema validates shape and types; the semantic validator checks reference integrity and relation signatures; a model-specific simulator must still test dynamics. No one layer is represented as doing the work of the others.

## Interchange contract

- Vocabulary: data/ontologies/cx-biological-organisation-vocabulary.json.
- Structural schema: data/schemas/cx-biological-organisation-instance.schema.json.
- Instances: data/validation/biological-organisation/.
- Validator: scripts/validate_biological_ontology.py.

Every record separates **world**, **formal model**, **implementation** and **execution substrate**, each with a distinct identifier. A model-native resource or boundary is not silently promoted to a physical one.

Entities have record-local identifiers and types. Relations refer to those identifiers and are checked against declared domain/range signatures. Concept mappings identify a model realisation, supporting evidence and epistemic status. Stable cx: concept identifiers ease later RDF/OWL or JSON-LD mappings.

The contract does not prescribe a universal identity algorithm, time model, unit system, resource conservation law or definition of life. These remain explicit model commitments.

## Cross-substrate portability test

Two fixtures represent analogous organisational roles through materially different mechanics:

1. **Graph-rewrite world:** entities are attributed graph motifs; boundaries are graph cuts and guarded rewrite rules; resources are typed tokens; maintenance and reproduction occur through rewrite sequences.
2. **Cellular-automaton world:** entities are tracked spatiotemporal patterns; boundaries are dynamic lattice contours; resources are field quantities; maintenance and reproduction occur through local state updates and pattern-split tracking.

Both records map the same ten concepts: identity, boundary, maintenance, resource, reproduction, heredity, variation, selection, evolution and collective organisation. Their implementation primitives differ. Graph tokens are not equated with lattice fields, and neither is asserted to be matter or energy.

The validator checks schema validity, unique entity identifiers, relation endpoint integrity, relation domain/range compatibility, common concept coverage, distinct representational layers and at least two substrate classes. It now also requires communication concepts and typed communication-chain relations in both substrate fixtures, including signal, channel, encoding, transduction, decoding, interpretation, capacity measures, calibration and feedback. A separate executable harness then runs corresponding repair, resource consumption, successor construction, inheritance, mutation, differential propagation and collective-coupling operations in both substrates.

Run locally:

    python -m pip install -r requirements-docs.txt
    python scripts/validate_biological_ontology.py
    python scripts/test_ontology_substrates.py

A successful result establishes **interchange and vocabulary portability for these fixtures only**. It does not prove dynamic equivalence, physical commensurability of resources, or life. Dynamic equivalence requires a separately stated behavioural or organisational equivalence relation and executable experiments.

## Communication ontology extension

Vocabulary v1.1.0 adds stable concepts for communication, signal, encoding, channel, transduction, decoding, functional interpretation, channel capacity, transduction capacity, functional interpretive capacity, adaptive calibration, reciprocal coupling and distributed processing. The instance schema adds corresponding entity types and typed relations while retaining the v1.0.0 instance record version.

The graph-rewrite fixture represents signalling through structured token patterns and rule-mediated propagation. The cellular-automaton fixture represents signalling through spatiotemporal lattice perturbations and local propagation. Both now include an independent receiver, transduction, decoding/interpretation, task use, calibration, feedback and separate capacity-measure records. These are declared model realisations, not biological observations.

## Known limitations and next validation gate

- Relation signatures are minimal; temporal, n-ary and probabilistic relations need richer representation when real cases require them.
- The schema validates declared structure, not the truth of scientific claims.
- The executable harness is a minimal operational test, not a full research simulator. It tests whether the abstract organisational claims can be instantiated with graph-rewrite and local lattice-update mechanics. The next gate is to connect the interchange records to richer model implementations and controlled experiments.
- External review remains necessary, especially for identity through fission/fusion, distributed heredity, selection without reproduction and the boundary between self-maintenance and external maintenance.
