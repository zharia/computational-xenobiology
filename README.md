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
