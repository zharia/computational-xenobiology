# Work-item register

Each `CX-NNNN-*.md` file is one work item. Its YAML front matter is the canonical record for status, priority, owner, dates, workstream, milestone, sprint and dependencies.

The public project board is generated from these files by `scripts/render_project_board.py`. Do not manually maintain a second status list. Allocate the next unused sequential identifier and copy `templates/work-item.md` when creating a new item.

Completed and cancelled work items remain in the repository as part of the project's audit trail.

## Knowledge and model architecture sequence

- **CX-0006 — Scientific Knowledge Model:** establishes the common record semantics, status vocabularies, evidence links and provenance conventions.
- **CX-0005 — Computational ontology:** uses the knowledge model to define the domain ontology without tying it to a specific implementation.
- **CX-0010 — Computational biological organisation ontology:** defines a substrate-open domain module for persistence, maintenance, heredity, evolution and collective organisation within computational worlds.
- **CX-0011 — Communication and information coupling ontology:** formalises the signal/channel/transduction/interpretation chain, distinct capacity measures, adaptive calibration and reciprocal coupling.
- **CX-0012 — Developmental computational organisation foundations:** specifies the portable DCO substrate ontology, hybrid dynamics, structural rewriting, dimensionality tests, resource accounting and environmental interface; it separates the abstract foundation model from later environment-coupled CX studies.
- **CX-0013 — CX-DCO-M0 reference implementation:** implements and tests the bounded pairwise Stage 1 substrate, explicit environmental fixture, resource ledger, event semantics and M0-A through M0-F controls.
- **CX-0014 — DCO environment-coupling interface:** specifies how a DCO substrate is bound to a versioned CX-WLD/CX-ENV model, separating scripted forcing, one-way environment coupling and later reciprocal exchange.
- **CX-0007 — Computational Model Specification:** defines the model-level contract for semantics, scales, boundaries, transformations and validation.
- **CX-0008 — Xenomorphic Environment Specification:** translates the field mandate into an environment-level contract for realistic world models, governing constraints, coupled dynamics and evidential grounding.

The order is intentional: record semantics precede the domain ontology; the model specification then binds scientific models to those semantics.
