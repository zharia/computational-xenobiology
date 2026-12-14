#!/usr/bin/env python3
"""Validate repository-native CX work-item YAML front matter."""
from pathlib import Path
import re
import sys

import yaml

ROOT = Path(__file__).resolve().parents[1]
ITEMS = ROOT / "project" / "work-items"
REQUIRED = {"id", "title", "type", "status", "priority", "workstream", "created", "updated"}
STATUSES = {"proposed", "ready", "in-progress", "in-review", "done", "blocked", "cancelled"}
PRIORITIES = {"low", "medium", "high", "critical"}
ID_PATTERN = re.compile(r"^CX-[0-9]{4}$")


def main() -> int:
    errors = []
    seen = set()
    paths = sorted(ITEMS.glob("CX-*.md"))
    for path in paths:
        raw = path.read_text(encoding="utf-8")
        if not raw.startswith("---\n"):
            errors.append(f"{path.relative_to(ROOT)}: missing YAML front matter")
            continue
        parts = raw.split("---", 2)
        if len(parts) < 3:
            errors.append(f"{path.relative_to(ROOT)}: malformed front matter")
            continue
        try:
            data = yaml.safe_load(parts[1]) or {}
        except yaml.YAMLError as exc:
            errors.append(f"{path.relative_to(ROOT)}: invalid YAML: {exc}")
            continue
        missing = REQUIRED - set(data)
        if missing:
            errors.append(f"{path.relative_to(ROOT)}: missing fields: {', '.join(sorted(missing))}")
        item_id = data.get("id")
        if not isinstance(item_id, str) or not ID_PATTERN.fullmatch(item_id):
            errors.append(f"{path.relative_to(ROOT)}: invalid ID {item_id!r}")
        elif item_id in seen:
            errors.append(f"{path.relative_to(ROOT)}: duplicate ID {item_id}")
        else:
            seen.add(item_id)
        if data.get("status") not in STATUSES:
            errors.append(f"{path.relative_to(ROOT)}: invalid status {data.get('status')!r}")
        if data.get("priority") not in PRIORITIES:
            errors.append(f"{path.relative_to(ROOT)}: invalid priority {data.get('priority')!r}")
        if not isinstance(data.get("depends_on", []), list):
            errors.append(f"{path.relative_to(ROOT)}: depends_on must be a list")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Validated {len(paths)} work-item records.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
