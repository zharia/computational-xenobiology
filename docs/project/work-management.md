# Work management

The repository is the sole system of record for the CX programme.

## Work-item records

Each task is a `CX-NNNN` Markdown file under `project/work-items/`. YAML front matter is authoritative. The [generated work-item board](work-items.md) groups these records by status; it is regenerated during every documentation build.

## Workstreams and milestones

Workstreams define enduring areas of work. Milestones define outcome-based delivery targets. Both are stored as Markdown records under `project/`. Work items refer to them by stable identifiers.

## Sprints

Sprint plans and reviews live under `project/sprints/YYYY-SNN/`. Plans reference work-item IDs without copying descriptions or statuses. Work-item records remain authoritative when sprint scope changes.

## Decisions

Material scientific, technical and operational decisions are recorded under `project/decisions/`. Decision records preserve context, alternatives, rationale and consequences.

## Change history

Git commits are the audit trail. Changes to task status, scope, priority or dependencies are committed alongside the work. Completed and cancelled records are retained.
