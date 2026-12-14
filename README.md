# Computational Xenobiology

**The science of alternative biological architectures.**

Computational Xenobiology (CX) investigates alternative biological architectures through computational representation, theoretical investigation, simulation, design and experimental evaluation. It asks how biological organisation might be realised beyond the molecular, informational and organisational conventions observed in terrestrial life.

This repository is the field's central, version-controlled knowledge base and development environment. It contains the discipline's foundations, research programmes, literature, publications, data catalogues, protocols, software and the complete record of its project operations.

> **Status:** Foundational research initiative. Its scope, terminology and theoretical claims remain under development and scrutiny; proposed concepts are not to be mistaken for established scientific consensus.

## Begin here

- [Foundations and scope](docs/foundations/index.md)
- [Research taxonomy](docs/foundations/taxonomy.md)
- [Grand challenges](docs/research/grand-challenges.md)
- [Research programmes](docs/research/programmes.md)
- [Research roadmap](docs/roadmap/README.md)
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

Distinguish empirical evidence, established theory, interpretation, hypothesis, proposed formalism and speculation. A computational demonstration does not by itself establish physical or biological viability. Record assumptions, model boundaries, validation, uncertainty, provenance and limitations. See [Research integrity](docs/governance/research-integrity.md).

## Licensing

The repository's visibility does not itself grant reuse rights. Software, documentation, data and publications may require different licences. See [LICENSING.md](LICENSING.md) before contributing material intended for public release.
