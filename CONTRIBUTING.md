# Contributing

This repository is the canonical knowledge base and working environment for Computational Xenobiology (CX).

## Disciplinary fit

Every substantive contribution must comply with the [CX mandate](docs/foundations/mandate.md) and [scope standard](docs/foundations/scope.md). A proposal must identify its xenomorphic environment, the scientific question that environment enables, its governing constraints and the discovery or methodological contribution sought. General AI, software, biology, chemistry or planetary research is not central CX merely because it is computational or unfamiliar. Supporting work must identify the CX research activity it enables.

## Principles

- Prefer evidence over rhetoric. Distinguish established findings, interpretation, hypotheses and conjecture.
- Cite primary literature where practical; record DOI or stable identifier, publication status and access date.
- Do not present computational behaviour as evidence of physical or biological viability without appropriate validation.
- Record assumptions, model boundaries, uncertainty, limitations and provenance.
- Link substantive work to a workstream and a repository-native work item.
- Keep scientific definitions and taxonomies open to scrutiny and revision.

## Work management

The project is managed entirely in this repository. GitHub Issues and GitHub Projects are not used.

- **Work item:** one Markdown file under `project/work-items/`.
- **Workstream:** a durable area of coordinated research under `project/workstreams/`.
- **Milestone:** a defined outcome with completion criteria under `project/milestones/`.
- **Sprint:** a short, timeboxed selection of work items under `project/sprints/`.
- **Decision:** a durable technical, scientific or operational decision under `project/decisions/`.

The YAML front matter of each work-item file is authoritative for its ID, status, priority, owner, workstream, milestone, sprint and dependencies. Do not duplicate mutable status in another document. Sprint plans reference work-item IDs; they do not copy their descriptions or statuses.

Suggested status lifecycle: `proposed` → `ready` → `in-progress` → `in-review` → `done`. Use `blocked` when progress is impeded and `cancelled` when work is intentionally abandoned. Record the reason for blocked or cancelled work in the work item.

## Creating a work item

1. Allocate the next sequential ID, e.g. `CX-0001`.
2. Copy `templates/work-item.md` to `project/work-items/CX-0001-short-title.md`.
3. Complete all required front matter and acceptance criteria.
4. Link it to a workstream and, where applicable, milestone and sprint.
5. Commit the record. Update its front matter as work progresses.

Work items should describe outcomes, not vague activity. Acceptance criteria must be observable and testable.

## Sprint cadence

Sprints are normally one or two weeks. At sprint start, create a plan using `templates/sprint-plan.md`; select existing work-item IDs and state the sprint goal. At sprint end, add a review using `templates/sprint-review.md`. Unfinished items return to the backlog or are explicitly re-planned; do not silently roll them over.

## Milestones

Milestones describe meaningful deliverables, not arbitrary calendar buckets. Each milestone has a scope, success criteria, target window, dependencies and linked work-item IDs. A milestone is complete only when its exit criteria are satisfied.

## Changes and review

Use focused branches for changes that benefit from isolation. Keep commits coherent and descriptive. Substantive scientific changes should receive independent review where possible. Repository maintainers administer the codebase; maintainer status alone does not confer scientific authority.

## Documentation conventions

- Use descriptive kebab-case filenames.
- Use ISO 8601 dates (`YYYY-MM-DD`).
- Mark material `Draft`, `Proposed`, `Under review` or `Accepted`.
- Prefer relative links within the repository.
- Avoid copying copyrighted abstracts or substantial passages; summarise and cite.
- Preserve original source/licence information for imported materials.

## Validation

Install documentation dependencies with `python -m pip install -r requirements-docs.txt`, then run `python scripts/validate_project.py`, `python scripts/render_project_board.py` and `mkdocs build --strict`. The board page is generated from canonical work-item front matter and is not edited directly.
