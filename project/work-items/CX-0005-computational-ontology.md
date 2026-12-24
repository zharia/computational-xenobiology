---
id: CX-0005
title: Specify a substrate-independent ontology for xenomorphic environments
type: technical
status: proposed
priority: high
workstream: WS-COM
milestone: M-003
sprint:
owner: unassigned
created: 2026-12-14
updated: 2026-12-14
due:
depends_on: [CX-0002, CX-0004, CX-0006]
tags: [ontology, environments, world-models, architecture]
---

# Objective

Specify a formal, extensible ontology for representing xenomorphic environments as integrated systems without encoding terrestrial environmental or biological assumptions as universal defaults.

## Rationale

CX's central research object is the realistic xenomorphic environment. Its ontology must represent worlds, environmental subsystems, material composition, governing constraints, processes, interactions, scales, observations, models and—where relevant—biological and ecological systems. Biological architectures are one possible part of an environment, not the ontology's organising centre.

## Acceptance criteria
- [ ] Core environment, subsystem, process, material, field, boundary, observation and model entities are specified.
- [ ] Physical substrate and computational representation are not conflated.
- [ ] Environmental processes and exchanges can be represented across relevant scales.
- [ ] Biological and ecological entities can be included without being mandatory.
- [ ] At least two materially different environment classes can be represented.
- [ ] Validation and extension strategy documented.

## Biological-organisation domain module

The wider ontology is complemented by [CX-0010 — computational biological organisation ontology](CX-0010-computational-biological-organisation-ontology.md). CX-0010 defines the optional domain vocabulary for persistence, self-maintenance, resources, reproduction, heredity, variation, adaptation, selection, evolution and collective organisation. It does not replace the environment-level ontology or make biological organisation mandatory in every CX world model.

## Outputs

Ontology specification, example environment records and validation cases.

## Dependencies

The Scientific Knowledge Model (CX-0006) establishes record classes, status semantics and relationship conventions used by this ontology. The Xenomorphic Environment Specification (CX-0008) will define the environment-level requirements that the ontology must support.
