# Scientific Knowledge Model

**Status: Proposed specification v0.1.** This is a CX repository convention under development, not an externally standardised ontology.

The Scientific Knowledge Model (SKM) defines how CX represents scientific knowledge independently of any particular database, website, programming language or simulation engine. It is intended to make concepts, claims, models, observations and evidence discoverable and linkable while preserving the distinctions between them.

The model is deliberately pluralistic: it describes what a record means and how records relate; it does not prescribe one theory of life, one chemical substrate or one computational implementation.

## Design principles

1. **Semantic/implementation separation.** A concept or scientific process is not defined by the software currently used to represent it.
2. **Substrate openness.** Records must not assume DNA, RNA, proteins, carbon chemistry, water or cellular organisation unless those assumptions are explicitly part of the subject.
3. **Typed relationships.** A link must say whether one record implements, supports, contradicts, depends on, transforms or merely relates to another.
4. **Epistemic separation.** The evidential standing of a claim, the progress of its research programme and the maturity of an associated model are distinct dimensions.
5. **Scale explicitness.** Records declare the spatial, temporal, organisational or informational scales at which they apply.
6. **Traceable provenance.** Claims and derived records identify their sources, authorship, revisions and derivation history.
7. **Extensibility without semantic drift.** New terms may be introduced, but definitions, scope and relationships must be documented rather than silently overloaded.

## Record classes

The initial record vocabulary is:

| Class | Represents |
|---|---|
| `concept` | A defined scientific idea or category |
| `claim` | A proposition that can be supported, challenged or left unresolved |
| `substrate` | A material or computational medium in which a process is instantiated |
| `architecture` | An organised arrangement of components and processes |
| `process` | A transformation or activity over time |
| `mechanism` | A specified causal account of how a process occurs |
| `model` | A formal or computational representation of a target system |
| `organism` | An observed, proposed or simulated organism-like system; its physical or virtual status must be explicit |
| `environment` | The declared surroundings and external conditions of a system |
| `experiment` | A planned or performed empirical investigation |
| `dataset` | A bounded collection of observations or derived data |
| `evidence` | Material used to evaluate a claim |
| `software` | An executable implementation or research tool |
| `protocol` | A reproducible procedure |
| `publication` | A scholarly work or citable research output |
| `parameter` | A named quantity used in a model or analysis |

These classes are not mutually exclusive in the real world. A record should have one primary type and may link to other records that describe its other aspects.

## Three independent status dimensions

Do not collapse these fields into a single maturity badge.

### Epistemic status

Describes the present standing of a claim or knowledge record:

- `established` — broadly accepted within the relevant scientific domain.
- `supported` — supported by cited evidence, while remaining open to revision.
- `provisional` — credible but materially incomplete or weakly tested.
- `proposed` — explicitly advanced for consideration or investigation.
- `speculative` — conjectural and not yet adequately constrained by evidence.
- `contested` — subject to substantive disagreement.
- `unresolved` — evidence or argument does not presently settle the question.
- `refuted` — contradicted by sufficiently strong evidence within the stated scope.

A status is not a numerical probability and must not be used as a substitute for explaining the evidence.

### Research status

Describes the progress of the investigation: `not-started`, `under-investigation`, `active`, `suspended`, `completed` or `archived`.

### Model status

Describes the lifecycle of a model, where applicable: `not-applicable`, `conceptual`, `specified`, `implemented`, `verified`, `validated` or `retired`.

A model may be implemented but not verified; verified against its formal specification but not empirically validated; or validated for one narrow use without being generally valid. These distinctions must remain visible.

## Evidence classification

Where a record makes a claim about a biological or physical system, use the CX evidence hierarchy:

1. **Theoretical possibility** — mathematical or theoretical analysis establishes possibility under stated assumptions.
2. **Computational demonstration** — behaviour is demonstrated in an executable or simulated model.
3. **Experimental demonstration** — relevant chemical or biological behaviour is observed experimentally.
4. **Independent reproduction** — the biological or experimental result is independently reproduced.

This hierarchy records the strongest demonstrated class for the specific claim, not the maturity of an entire research programme. A computational demonstration is evidence about the model's behaviour; it is not by itself evidence that the represented chemistry exists or is viable.

Do not assign a higher evidence class merely because a paper cites a lower-level result. Record the exact claim, scope, source and limitations.

## Scale vocabulary

Records may declare one or more scales, including:

- molecular and supramolecular;
- reaction-network;
- informational;
- compartmental and cellular;
- organismal;
- population;
- ecological;
- planetary or environmental;
- computational.

Scale labels are descriptive, not a universal hierarchy. Every model must define what its scale means operationally, including any coarse-graining, aggregation or coupling across scales.

## Relationships

Relationships are typed, directed assertions. Initial relationship terms include:

- `is_part_of`, `has_part`;
- `implements`, `represented_by`, `models`;
- `depends_on`, `constrains`, `enables`;
- `transforms`, `catalyses`, `regulates`;
- `encodes`, `replicates`, `inherits`;
- `interacts_with`, `occurs_in`;
- `supported_by`, `contradicted_by`;
- `derived_from`, `validated_by`, `reproduced_by`.

A relationship should identify its target record and, where the relationship is a scientific claim rather than a purely bibliographic link, carry its own evidence and provenance. Avoid inferring causation from mere association.

## Minimum record requirements

Every canonical record must provide:

- a stable identifier;
- a title and primary record type;
- a concise definition or purpose;
- epistemic status where the record makes a knowledge claim;
- research and model status where applicable;
- declared scales and scope;
- references or an explicit statement that no external source is yet available;
- limitations and unresolved questions;
- provenance and revision information;
- typed links to related records where such links exist.

The machine-readable contract is [`cx-knowledge-record.schema.json`](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-knowledge-record.schema.json). The starting record is [`scientific-knowledge-record.yaml`](https://github.com/zharia/computational-xenobiology/blob/main/templates/scientific-knowledge-record.yaml).

## What the model does not do

The SKM does not decide what life is, establish that a proposed architecture is viable, rank research fields, or resolve scientific disagreement by metadata. It does not require RDF, OWL, a graph database, a particular identifier authority or a particular software stack. Those technologies may be evaluated later against concrete retrieval, interoperability and reasoning requirements.

## Relationship to UEWS

The design takes inspiration from UEWS's structured scientific-page metadata, explicit semantic layer and navigable relationship between concepts and implementation. The [UEWS repository](https://github.com/zharia/UEWS) is retained as a design reference, not as an authority for CX's scientific definitions. CX retains its own evidence hierarchy and domain semantics. UEWS-specific theories, field formalisms and software architectures are not imported by this specification.

## Revision criteria

Revise this specification when a real CX record cannot be represented without semantic distortion, when two fields prove redundant or ambiguous, or when a proposed extension improves interoperability without forcing an unwarranted scientific commitment.
