#!/usr/bin/env python3
"""Validate CX JSON Schemas and their canonical YAML templates."""
from pathlib import Path
import json
import sys

import yaml
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
CASES = {
    ROOT / "templates" / "scientific-knowledge-record.yaml":
        ROOT / "data" / "schemas" / "cx-knowledge-record.schema.json",
    ROOT / "templates" / "computational-model-specification.yaml":
        ROOT / "data" / "schemas" / "cx-computational-model.schema.json",
}


def main() -> int:
    errors = []
    for template_path, schema_path in CASES.items():
        try:
            schema = json.loads(schema_path.read_text(encoding="utf-8"))
            Draft202012Validator.check_schema(schema)
            instance = yaml.safe_load(template_path.read_text(encoding="utf-8"))
            validator = Draft202012Validator(schema)
            for error in sorted(validator.iter_errors(instance), key=lambda e: list(e.absolute_path)):
                location = ".".join(str(part) for part in error.absolute_path) or "<root>"
                errors.append(f"{template_path.relative_to(ROOT)}:{location}: {error.message}")
        except (OSError, json.JSONDecodeError, yaml.YAMLError, ValueError) as exc:
            errors.append(f"{template_path.relative_to(ROOT)}: {exc}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Validated {len(CASES)} JSON Schemas and YAML templates.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
