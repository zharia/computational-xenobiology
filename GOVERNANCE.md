# Repository and research governance

## Purpose

This repository coordinates the development of Computational Xenobiology as a rigorous research field. It is a foundational research initiative, not evidence that the discipline is already institutionally established.

## Disciplinary mandate and scope

The [CX mandate](docs/foundations/mandate.md) and [scope standard](docs/foundations/scope.md) are the governing documents for determining what constitutes central CX research. New research domains, programmes and workstreams must demonstrate a direct contribution to the construction, characterisation or scientific exploration of realistic xenomorphic environments. They must not be admitted merely because they use AI, computation, biological knowledge or another supporting discipline. Scope changes require a recorded scientific decision and corresponding revision of the mandate or scope standard.

## Principles

1. Scientific claims remain open to criticism and revision.
2. Evidence status is explicit.
3. Definitions and taxonomies are versioned.
4. Decisions and research provenance are traceable.
5. Reproducibility is a first-class requirement.
6. Safety, ethics, legal compliance and responsible publication are considered before experimental or dual-use work.
7. Contributors receive appropriate attribution.

## Decision classes

- **Scientific:** definitions, hypotheses, methods, interpretations and taxonomies.
- **Technical:** software architecture, data formats and computational methods.
- **Operational:** priorities, milestones, governance and project processes.
- **Editorial:** wording, structure, formatting and navigation.

Record decisions with lasting consequences in `project/decisions/`. Superseded decisions remain in the record and link to their replacements.

## Evidence labels

- **Established:** supported by convergent, independently reproducible evidence.
- **Supported:** credible evidence exists, but scope or generality remains limited.
- **Preliminary:** early experimental or computational evidence.
- **Hypothesis:** a falsifiable proposition awaiting adequate testing.
- **Speculative:** a reasoned possibility without sufficient evidence.
- **Proposed definition/model:** a convention or formalism introduced by this research programme, not an empirical finding.

## Review

Substantive scientific material should receive review by at least one appropriately qualified contributor who is not its sole author. High-impact foundational definitions should receive broader review and a recorded rationale. Review comments and resolutions should be preserved with the relevant change or decision record.

## Repository-native operations

The project does not use GitHub Issues or GitHub Projects. Work items, workstreams, milestones, sprint plans, reviews and decisions are stored as version-controlled files. Git history is the audit trail. The YAML front matter in each work-item record is the single source of truth for its live metadata.

## Intellectual property

Do not assume software, documentation, datasets and publications share one licence. See `LICENSING.md`. Record third-party licence obligations and permissions with each imported dataset or artefact.
