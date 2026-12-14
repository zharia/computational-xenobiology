# Repository-native project management

## Design

All project state is stored in Git. No GitHub Issues, GitHub Projects, external task tracker or spreadsheet is the system of record.

| Concept | Canonical location | Purpose |
|---|---|---|
| Work item | `project/work-items/CX-NNNN-*.md` | One bounded deliverable or investigation |
| Workstream | `project/workstreams/*.md` | Durable research or infrastructure area |
| Milestone | `project/milestones/*.md` | Outcome-based grouping of work |
| Sprint | `project/sprints/YYYY-SNN/` | Timeboxed plan and retrospective |
| Decision | `project/decisions/*.md` | Durable record of consequential choices |
| Roadmap | `project/roadmap.md` | Strategic sequencing and horizons |

## Single source of truth

Each work item is a Markdown file with YAML front matter. Its status, priority, owner, dates, relationships and dependencies live only there. Sprint plans and milestone records refer to IDs; they do not copy task status.

## Lifecycle

`proposed` → `ready` → `in-progress` → `in-review` → `done`

Additional states: `blocked`, `cancelled`. Every state change is committed. A blocked or cancelled item must explain why.

## Cadence

Plan one or two week sprints. Each sprint has one goal, a bounded set of work-item IDs and an end review. Unfinished items return to the backlog or are explicitly re-planned.

## Identifiers

- Work items: `CX-0001`, `CX-0002`, …
- Milestones: `M-001`, `M-002`, …
- Sprints: `YYYY-S01`, `YYYY-S02`, …
- Decisions: `ADR-001`, `ADR-002`, …

Never recycle identifiers. Commits provide the audit trail; completed work remains in the repository.
