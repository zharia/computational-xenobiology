# Work-item register

Each `CX-NNNN-*.md` file is one work item. Its YAML front matter is the canonical record for status, priority, owner, dates, workstream, milestone, sprint and dependencies.

The public project board is generated from these files by `scripts/render_project_board.py`. Do not manually maintain a second status list. Allocate the next unused sequential identifier and copy `templates/work-item.md` when creating a new item.

Completed and cancelled work items remain in the repository as part of the project's audit trail.
