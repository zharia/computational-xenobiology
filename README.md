# Computational Xenobiology

**The science of alternative biological architectures.**

Computational Xenobiology (CX) is the interdisciplinary study of alternative biological architectures through computational representation, theoretical investigation, simulation, design and experimental evaluation. It investigates life beyond the specific molecular, informational and organisational conventions observed in terrestrial biology.

This repository is the central, version-controlled knowledge base and development workspace for the field. It brings together foundational theory, research programmes, literature, datasets, software, publications and project operations.

> **Status:** Foundational research initiative. The discipline's scope, terminology and theoretical claims are under active development; proposed concepts are not to be mistaken for established scientific consensus.

## Start here

- [The field and its scope](docs/foundations/definition.md)
- [Research taxonomy](docs/foundations/taxonomy.md)
- [Research questions](docs/research/grand-challenges.md)
- [Research roadmap](docs/roadmap/README.md)
- [How work is managed](CONTRIBUTING.md)
- [Glossary](docs/reference/glossary.md)
- [Bibliography and literature review](publications/README.md)
- [Software and computational infrastructure](software/README.md)

## Repository structure

```text
.
├── README.md
├── CONTRIBUTING.md
├── GOVERNANCE.md
├── mkdocs.yml
├── requirements-docs.txt
├── docs/                  # Canonical field knowledge and research documentation
├── publications/          # Manuscripts, preprints, reviews and publication records
├── software/              # Software projects, specifications and experiments
├── research/              # Research programmes, workstreams and study records
├── data/                  # Dataset catalogue, schemas and provenance (not bulk data)
├── protocols/             # Reproducible computational and experimental protocols
├── project/               # Roadmaps, milestones, sprint records and decision log
├── templates/             # Reusable research and project templates
├── .github/               # Issue templates, pull request template and automation
└── site/                  # Generated site output (not committed)
```

## Knowledge model

The repository distinguishes:

1. **Foundational knowledge** — definitions, theory, ontology and disciplinary boundaries.
2. **Research knowledge** — questions, hypotheses, methods, results and limitations.
3. **Evidence** — publications, datasets, protocols and reproducible outputs.
4. **Implementation** — software, models, simulations and technical specifications.
5. **Operations** — programmes, workstreams, milestones, sprints, decisions and reviews.

Markdown is the canonical format for human-readable knowledge. Source code, machine-readable schemas and datasets remain in their native formats. The website is a generated presentation of the repository, not a separate source of truth.

## Website

The documentation site is built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) and published through GitHub Pages using GitHub Actions. Its source is the Markdown and configuration maintained in this repository.

After enabling GitHub Pages, select **GitHub Actions** as the deployment source in repository Settings → Pages. The workflow builds and deploys the site on pushes to the default branch and supports manual deployment.

## Project management

GitHub Issues are the authoritative task and defect tracker. Use labels to classify work by type, domain, priority and status. Use GitHub Milestones for release and research-cycle outcomes, and a GitHub Project board for cross-workstream planning and sprint execution.

The `project/` directory preserves durable planning artefacts and decisions in version control. GitHub's live issue and project state remains authoritative for assignment and execution status; do not duplicate mutable task state in Markdown.

## Research integrity

All claims must distinguish established evidence, interpretation, hypothesis and speculation. Computational demonstrations do not by themselves establish physical or biological viability. Record assumptions, model boundaries, validation methods, uncertainty and provenance. See [Research integrity](docs/governance/research-integrity.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes. Substantive scientific changes should be traceable to a research question, issue or publication. Prefer small, reviewable changes and preserve citations and provenance.

## Licence

Licensing is to be selected explicitly before software, datasets or publications are released. See [LICENSING.md](LICENSING.md) for the proposed policy and outstanding decisions.
