#!/usr/bin/env python3
"""Validate CX biological-organisation interchange records and portability fixtures."""
from pathlib import Path
import json
import sys
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_PATH = ROOT / "data/schemas/cx-biological-organisation-instance.schema.json"
VOCAB_PATH = ROOT / "data/ontologies/cx-biological-organisation-vocabulary.json"
FIXTURES = sorted((ROOT / "data/validation/biological-organisation").glob("*.json"))
EXPECTED = {"cx:identity", "cx:boundary", "cx:maintenance", "cx:resource",
            "cx:reproduction", "cx:heredity", "cx:variation", "cx:selection",
            "cx:evolution", "cx:collective", "cx:communication", "cx:signal",
            "cx:encoding", "cx:channel", "cx:transduction", "cx:decoding",
            "cx:interpretation", "cx:physical-channel-capacity",
            "cx:transduction-capacity", "cx:functional-interpretive-capacity",
            "cx:adaptive-calibration", "cx:reciprocal-coupling",
            "cx:distributed-processing"}


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def main():
    errors = []
    schema = load(SCHEMA_PATH)
    Draft202012Validator.check_schema(schema)
    vocabulary = load(VOCAB_PATH)
    signatures = {item["id"]: item for item in vocabulary["relations"]}
    validator = Draft202012Validator(schema)
    validated = []
    if len(FIXTURES) < 2:
        errors.append("At least two substrate fixtures are required.")

    for path in FIXTURES:
        try:
            record = load(path)
        except (OSError, json.JSONDecodeError) as exc:
            errors.append(f"{path.relative_to(ROOT)}: {exc}")
            continue
        for error in validator.iter_errors(record):
            location = ".".join(str(part) for part in error.absolute_path) or "<root>"
            errors.append(f"{path.relative_to(ROOT)}:{location}: {error.message}")
        entities = {entity["id"]: entity for entity in record.get("entities", [])}
        if len(entities) != len(record.get("entities", [])):
            errors.append(f"{path.name}: entity identifiers must be unique")
        for relation in record.get("relations", []):
            source, target = entities.get(relation["source"]), entities.get(relation["target"])
            signature = signatures.get(relation["predicate"])
            if source is None or target is None:
                errors.append(f"{path.name}: dangling relation {relation}")
                continue
            if signature and source["type"] not in signature["domain"]:
                errors.append(f"{path.name}: {relation['predicate']} source type {source['type']} violates domain")
            if signature and target["type"] not in signature["range"]:
                errors.append(f"{path.name}: {relation['predicate']} target type {target['type']} violates range")
        mapped = {item["concept"] for item in record.get("concept_mappings", [])}
        missing = EXPECTED - mapped
        if missing:
            errors.append(f"{path.name}: missing concept mappings: {', '.join(sorted(missing))}")
        layers = record.get("layers", {})
        ids = [layers.get(key, {}).get("id") for key in
               ("world", "formal_model", "implementation", "execution_substrate")]
        if len(set(ids)) != 4:
            errors.append(f"{path.name}: four representational layers must have distinct IDs")
        validated.append(record)

    if len(validated) >= 2:
        classes = {record["substrate_class"] for record in validated}
        if len(classes) < 2:
            errors.append("Fixtures must declare at least two distinct substrate classes.")
        common = set.intersection(*[
            {item["concept"] for item in record["concept_mappings"]}
            for record in validated
        ])
        if not EXPECTED.issubset(common):
            errors.append("Fixtures do not share the complete required organisational concept set.")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    classes = sorted({record["substrate_class"] for record in validated})
    print(f"Validated schema, vocabulary and {len(validated)} substrate fixtures.")
    print("Cross-substrate invariant: 10 shared organisational concepts across " + "; ".join(classes) + ".")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
