# Biognosis and BioLib: formal-foundations integration

**Status:** Architectural relationship and intended integration policy.

## Purpose

[Biognosis](https://github.com/zharia/Biognosis) is a separate formalisation project whose primary Lean library is **BioLib**. Its purpose is to develop a reusable, machine-checked mathematical foundation for describing biological and biological-adjacent systems. It is intended to hold general definitions, structures, interfaces and proved results that have value beyond one simulation, one organism, one environment or one CX research programme.

BioLib is not the computational universe studied by CX. It is not the CX runtime, simulator, environment engine, ontology catalogue or empirical evidence store. It is a formal mathematical resource that CX can use when a formalised concept is relevant to a particular research question.

## Why CX includes Biognosis

CX seeks to investigate unfamiliar computational worlds without simply importing terrestrial assumptions or rebuilding every mathematical tool from scratch. Its models nevertheless require precise semantics: state spaces, dynamical behaviour, relational organisation, interaction, resources, invariants, reaction systems and information must be defined carefully enough to support analysis and comparison.

A separate formal library serves four purposes:

1. **Avoid duplicated mathematics.** A definition of a dynamical system, reaction network or other reusable structure should not be independently recreated in multiple CX workstreams if a suitable, maintained formalisation already exists.
2. **Make assumptions machine-checkable.** Lean definitions and proofs expose the assumptions under which a result holds and allow consequences to be checked by the proof assistant.
3. **Enable compositional reuse.** CX research modules can build on stable foundations through explicit imports and adapters, while retaining their own scientific semantics and experimental responsibilities.
4. **Separate foundations from investigation.** BioLib can remain broadly useful; CX can focus on xenomorphic environments, environmental coupling, candidate organisation and the scientific questions arising from them.

This is a division of responsibility, not a hierarchy in which formalisation dictates the scientific agenda. CX determines the scientific question and target interpretation. BioLib supplies suitable formal tools; it does not decide what the world is or what empirical claims are warranted.

## Relationship and responsibility boundaries

| Concern | Biognosis / BioLib | Computational Xenobiology |
|---|---|---|
| General mathematical definitions | Primary home where reusable across domains | Reuse when semantically appropriate |
| Machine-checked proofs of general properties | Primary home | CX-specific theorems may remain in CX if tightly coupled to its models |
| Biological and chemical specialist formalisations | Reuse or integrate established upstream projects; extend only where justified | Specify which models and mechanisms are scientifically relevant |
| Xenomorphic environment definitions | Not its purpose | Primary responsibility |
| Environmental and multi-physics models | Not its purpose | Primary responsibility |
| Research hypotheses, experiments and simulation studies | Not its purpose | Primary responsibility |
| Empirical datasets, calibration and physical validation | Not its purpose | Primary responsibility |
| Model interpretation and claims about possible life | Not its purpose | CX research responsibility, with explicit evidence standards |

The boundary is based on reuse and semantics, not a blanket rule that all mathematics belongs in BioLib. A theorem or structure that exists only to support one CX model may appropriately remain in CX. Conversely, a general concept discovered during CX research may be proposed for formalisation in Biognosis when it has a clear reusable meaning.

## Integration principles

### Reuse before redefinition

Before introducing a formal definition in CX, inspect BioLib and its documented upstream ecosystem. Prefer using an existing declaration directly. Do not create a locally named duplicate merely to simplify imports or match CX vocabulary.

### Preserve upstream identity

Where BioLib reuses an upstream Lean project, retain the upstream type and theorem identity wherever possible. Use thin adapters only where the semantic mapping is explicit. Do not copy upstream code without verified licensing and provenance.

### State the strength of every bridge

An integration must say whether it establishes an equivalence, embedding, projection, interpretation or only a partial correspondence. Record assumptions, information loss, scope limitations and proof obligations. Similar names or isomorphic-looking structures do not establish semantic equivalence.

### Keep mathematical layers distinct

A relational transition-system scaffold and a continuous-time reaction-network flow are not interchangeable merely because both describe change. A bridge between them must state the conditions under which the correspondence holds.

### Keep specialist dependencies local

A specialist package should be imported only by the module that needs it. Do not make every consumer inherit a large dependency graph through a general root import. Pin exact revisions and preserve a reproducible dependency manifest when an integration is implemented.

### Formal proof is not scientific proof

Lean verifies propositions relative to formal definitions, axioms and imported theorems. It does not establish empirical truth, physical realisability, biological adequacy or environmental realism. CX must still validate models using suitable computational tests, comparison with observations, uncertainty analysis and, where claimed, physical experiments.

## Current integration direction

Biognosis has established an upstream-reuse strategy. The integration programme considers existing Lean formalisations rather than replacing them, including:

- **Physlib** for selected physical-science mathematical foundations, subject to module-level compatibility and use;
- **CRNT-Lean** for chemical reaction network structures and kinetics;
- **GRN-Lean** for its gene-regulatory circuit and dynamics model, subject to compatibility with CRNT-Lean;
- other specialist formalisation projects only when their source, licence, toolchain and semantics are verified.

These are candidate or staged integrations, not a claim that all their modules are already available to CX. An absent or ambiguous licence is a reason not to copy source code; paper-level citation and source reuse are distinct permissions.

The current programme is [BGN-PI-0002 — Upstream Formalisation Reuse and BioLib Integration](https://github.com/zharia/Biognosis/blob/main/Research/Programmes/BGN-PI-0002-upstream-formalisation-integration.md). Its implementation and verification status must be read from that programme and its [integration results](https://github.com/zharia/Biognosis/blob/main/Documentation/Integration-Results-BGN-PI-0002.md). CX documentation must not imply that a candidate integration is complete merely because it appears in the roadmap.

## How CX research should use BioLib

For each proposed use:

1. Identify the CX model or research question that needs formal support.
2. Identify the exact BioLib declaration and upstream provenance.
3. Check that its semantics and assumptions fit the target model.
4. Decide whether direct reuse is possible or a bridge is required.
5. Prove or test the bridge at the strength claimed.
6. Keep model-specific environmental assumptions and empirical parameters in CX.
7. Record the BioLib revision, Lean/Mathlib compatibility and relevant verification evidence.
8. Distinguish what has been formally proved from what has been simulated, hypothesised or empirically observed.

A CX component should depend on BioLib only when it has a concrete formal use. This page establishes the architectural relationship; it does not assert that the CX repository currently has a direct Lake dependency on BioLib.

## Relationship to CX-DCO

CX-DCO is a particularly relevant consumer of reusable formal foundations because it investigates discrete entities, continuous relational state, hybrid transitions, higher-order interactions, resource constraints, emergent relational geometry and environmental coupling. BioLib may provide general mathematical structures or verified lemmas for parts of that work. The DCO ontology, model semantics, environmental interface, experiment design and interpretation remain governed by CX's own research specifications.

The intent is not to force DCO into a pre-existing biological or physical formalism. It is to reuse sound mathematical foundations where they fit, and to formalise genuinely new abstractions without pretending that a partial analogy is an equivalence.

See [CX-DCO](../research/developmental-computational-organisation.md), [mathematical foundations for CX](mathematical-foundations.md), and [biological-to-computational transfer](../foundations/biological-to-computational-transfer.md).

## Project links

- [Biognosis repository](https://github.com/zharia/Biognosis)
- [BioLib architecture](https://github.com/zharia/Biognosis/blob/main/Documentation/Architecture.md)
- [Biognosis integration strategy](https://github.com/zharia/Biognosis/blob/main/Documentation/Integration-Strategy.md)
- [BGN-PI-0002 programme increment](https://github.com/zharia/Biognosis/blob/main/Research/Programmes/BGN-PI-0002-upstream-formalisation-integration.md)
- [CX-DCO research programme](../research/developmental-computational-organisation.md)
