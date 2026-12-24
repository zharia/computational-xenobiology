# Data catalogue

This repository stores data descriptions, schemas, metadata and provenance. Large datasets should normally live in suitable archival or object storage rather than being committed to Git.

For every dataset record its identifier, creator, source, collection method, date, format, schema, licence, restrictions, checksum, version, processing history and related publications.

## Foundational schemas

- [Biological-organisation instance schema](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-biological-organisation-instance.schema.json) and [vocabulary](https://github.com/zharia/computational-xenobiology/blob/main/data/ontologies/cx-biological-organisation-vocabulary.json) — typed, substrate-open organisational records with semantic validation fixtures.\n\n- [Biological-organisation instance schema](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-biological-organisation-instance.schema.json) and [vocabulary](https://github.com/zharia/computational-xenobiology/blob/main/data/ontologies/cx-biological-organisation-vocabulary.json) — typed, substrate-open organisational records with semantic validation fixtures.

- [Scientific knowledge record schema](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-knowledge-record.schema.json) — validates the shared metadata and relationship structure for CX knowledge records.
- [Computational model schema](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-computational-model.schema.json) — validates the scientific model specification independently of its implementation.

The corresponding human-readable contracts are documented in [Methods](../methods/index.md), with reusable YAML starting points in the repository's `templates/` directory. The JSON Schemas define structural constraints; they do not establish scientific validity or validate the truth of a record's claims.
