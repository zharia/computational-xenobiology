# Computational Xenobiology

**The science of constructing and exploring realistic xenomorphic environments.**

Computational Xenobiology (CX) constructs, represents and systematically explores computational models of unfamiliar and otherwise inaccessible worlds. It seeks to make scientifically disciplined access possible to environments that may be distant, unreachable, ancient, future, unobserved or carefully hypothesised, and to use those environments as systems for scientific exploration and discovery.

The central research object is the **xenomorphic environment**. Physics, chemistry, planetary science, biology, mathematics, computation and artificial intelligence provide constraints, knowledge and instruments; none of them alone defines the field. Life is a major subject of investigation where relevant, but neither biology nor AI is the disciplinary centre.

 **Where CX-DCO fits:** Developmental computational organisation (CX-DCO) is a cross-cutting enabling programme, not a seventh core domain and not a change in the field's centre of gravity. It develops a candidate computational-organisational substrate for investigating how organisation can arise and change under environmental constraints. Its specifically CX contribution is realised through the coupling of that substrate to scientifically specified environments: the environment shapes the organisation, and reciprocal effects are modelled where warranted. An isolated substrate model is a necessary research instrument, not the final environmental investigation.

This repository is the field's central, version-controlled knowledge base and development environment. It contains the mandate, scope, research programmes, literature, publications, models, data, protocols, software and project operations.

> **Status:** Foundational research initiative. Its mandate, terminology and theoretical claims remain open to scholarly scrutiny; proposed conventions are not to be mistaken for established scientific consensus.

## Begin here

- [The CX mandate](docs/foundations/mandate.md)
- [Scope and disciplinary boundaries](docs/foundations/scope.md)
- [Definition](docs/foundations/definition.md)
- [Research taxonomy](docs/foundations/taxonomy.md)
- [Grand challenges](docs/research/grand-challenges.md)
- [Research programmes](docs/research/programmes.md)
- [Developmental computational organisation (CX-DCO)](docs/research/developmental-computational-organisation.md)
- [Research roadmap](docs/roadmap/index.md)
- [Biological-to-computational transfer](docs/foundations/biological-to-computational-transfer.md)
- [Mathematical foundations for CX](docs/methods/mathematical-foundations.md)
- [Machine-readable biological-organisation ontology](docs/methods/biological-organisation-interchange.md)
- [Project operating model](project/README.md)
- [Contributing](CONTRIBUTING.md)
- [Glossary](docs/reference/glossary.md)


## Formal foundations: Biognosis / BioLib

CX uses [Biognosis](https://github.com/zharia/Biognosis) as a complementary, reusable formal-foundations project. Its Lean library, **BioLib**, is intended to provide machine-checked mathematical definitions, structures and theorems for biological and biological-adjacent systems. It is a general-purpose formal library in its own repository—not a CX simulator, biological database or replacement for CX's scientific models and empirical research.

**Why CX includes it:** CX repeatedly needs precise mathematical accounts of state, dynamics, organisation, interaction, resources, invariants and domain-specific mechanisms. Re-creating these foundations independently inside CX would invite duplicated definitions, divergent semantics and repeated proof effort. BioLib provides a shared place to formalise and verify reusable foundations, allowing CX to concentrate on its distinctive scientific task: constructing and investigating computational models of xenomorphic environments and studying how organisation behaves within them.

The relationship is modular:

- **Biognosis/BioLib** supplies reusable mathematical definitions and machine-checked results, reusing suitable upstream Lean projects rather than replacing them.
- **CX** supplies scientific questions, environmental context, model interpretation, experiments and evidence standards.
- **CX-specific models remain in CX.** Environmental models, xenomorphic hypotheses, simulation implementations, datasets and scientific interpretations are not displaced into BioLib.
- **Reuse is semantic, not cosmetic.** A definition is adopted only when its assumptions and mathematical meaning fit. Bridges must identify whether they are equivalences, embeddings, projections, interpretations or partial correspondences.
- **Formal proof is not empirical validation.** A theorem establishes consequences of formal assumptions; it does not establish biological existence, physical realisability or environmental realism.

The intended flow is **formalise reusable mathematics in Biognosis; apply and contextualise it in CX; validate CX models using appropriate mathematical, computational and empirical methods**. The projects remain separately versioned. This reference does not imply that every CX component currently depends on BioLib.

See the [Biognosis integration rationale](docs/methods/biognosis-integration.md), [Biognosis](https://github.com/zharia/Biognosis), and its [upstream integration strategy](https://github.com/zharia/Biognosis/blob/main/Documentation/Integration-Strategy.md).

## Repository architecture

```text
.
├── README.md
├── CONTRIBUTING.md
├── GOVERNANCE.md
├── LICENSING.md
├── mkdocs.yml
├── requirements-docs.txt
├── docs/                  # Public-facing, curated knowledge
├── research/              # Research proposals, studies and workstreams
├── publications/          # Bibliography, manuscripts, preprints and reviews
├── software/              # Software projects, specifications and experiments
├── data/                  # Dataset catalogue, schemas and provenance
├── protocols/             # Reproducible computational/experimental methods
├── project/               # Repository-native planning and delivery management
├── templates/             # Reusable research and project templates
├── scripts/               # Validation and maintenance utilities
├── .github/workflows/     # CI and GitHub Pages deployment
└── site/                  # Generated website output (not source; not committed)
```

## One repository, one source of truth

All durable field knowledge and project-management records live in this repository. The project does **not** use GitHub Issues or GitHub Projects.

- Work items are Markdown records in `project/work-items/`.
- Workstreams are documented in `project/workstreams/`.
- Milestones are records in `project/milestones/`.
- Sprints have plans and reviews in `project/sprints/`.
- The strategic roadmap and decision log live in `project/`.
- Git history records authorship and change history.
- A work item's YAML front matter is its authoritative status and metadata; do not maintain a competing spreadsheet or board.

The repository's Markdown and structured text are canonical. The website is a generated view of those sources, not a second knowledge base.

## Website

The documentation portal uses [MkDocs Material](https://squidfunk.github.io/mkdocs-material/), with configuration in `mkdocs.yml` and dependencies in `requirements-docs.txt`. GitHub Actions builds the site, validates links/navigation through strict MkDocs mode, and deploys it to GitHub Pages. Enable Pages with **GitHub Actions** as the deployment source.

## Research integrity

Distinguish empirical evidence, established theory, interpretation, hypothesis, proposed formalism and speculation. A computational demonstration establishes behaviour within a model under its assumptions; it does not by itself establish that a modelled environment exists or that its contents are physically realisable. Record assumptions, model boundaries, validation, uncertainty, provenance and limitations. See [Research integrity](docs/governance/research-integrity.md).

## Licensing

The repository's visibility does not itself grant reuse rights. Software, documentation, data and publications may require different licences. See [LICENSING.md](LICENSING.md) before contributing material intended for public release.
