#!/usr/bin/env python3
"""Render a read-only project board from canonical work-item front matter."""
from pathlib import Path
import yaml

ROOT = Path(__file__).resolve().parents[1]
ITEMS = ROOT / "project" / "work-items"
OUTPUT = ROOT / "docs" / "project" / "work-items.md"
ORDER = ["in-progress", "in-review", "blocked", "ready", "proposed", "done", "cancelled"]
LABELS = {
    "in-progress": "In progress",
    "in-review": "In review",
    "blocked": "Blocked",
    "ready": "Ready",
    "proposed": "Proposed",
    "done": "Done",
    "cancelled": "Cancelled",
}


def main() -> None:
    groups = {status: [] for status in ORDER}
    for path in sorted(ITEMS.glob("CX-*.md")):
        raw = path.read_text(encoding="utf-8")
        if not raw.startswith("---\n"):
            continue
        parts = raw.split("---", 2)
        if len(parts) < 3:
            continue
        meta = yaml.safe_load(parts[1]) or {}
        status = meta.get("status", "proposed")
        if status not in groups:
            groups[status] = []
            LABELS[status] = status.replace("-", " ").title()
        groups[status].append((meta, path))

    lines = [
        "# Work-item board",
        "",
        "> Generated from `project/work-items/*.md`. Do not edit this page directly; update the work-item record.",
        "",
        f"**Total work items:** {sum(map(len, groups.values()))}",
        "",
    ]
    for status in ORDER + [s for s in groups if s not in ORDER]:
        entries = groups.get(status, [])
        lines.extend([f"## {LABELS.get(status, status)} ({len(entries)})", ""])
        if not entries:
            lines.extend(["_None._", ""])
            continue
        lines.extend([
            "| ID | Work item | Priority | Workstream | Milestone | Sprint |",
            "|---|---|---|---|---|---|",
        ])
        for meta, path in entries:
            title = str(meta.get("title", path.stem)).replace("|", "\\|")
            lines.append(
                f"| [{meta.get('id', path.stem)}](https://github.com/zharia/computational-xenobiology/blob/main/{path.relative_to(ROOT).as_posix()}) "
                f"| {title} | {meta.get('priority', '')} | {meta.get('workstream', '')} "
                f"| {meta.get('milestone', '') or ''} | {meta.get('sprint', '') or ''} |"
            )
        lines.append("")
    OUTPUT.write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()
