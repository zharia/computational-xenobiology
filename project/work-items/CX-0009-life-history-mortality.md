---
id: CX-0009
title: Establish multiscale life-history and mortality modelling
type: research
status: in_progress
priority: high
workstream: WS-LIF
milestone: M-002
sprint:
owner: unassigned
created: 2026-12-15
updated: 2026-12-15
due:
depends_on: [CX-0007, CX-0008]
tags: [life-history, mortality, cell-dynamics, ecology, simulation]
---

# Objective

Establish a scientifically explicit, reproducible model and interactive laboratory for cellular lifespan, organismal mortality and population persistence.

## Rationale

Mortality, post-mortem transformation and resource recycling are essential to possible-life and ecological models. Cellular turnover cannot be conflated with organismal death, and population persistence cannot be inferred from individual lifespan.

## Scope

### Included
- Cellular age, damage, repair, senescence, apoptosis, necrosis and lysis.
- Organismal condition, energy maintenance, age-dependent mortality and reproduction.
- Corpse persistence, decomposition and simplified resource return.
- Deterministic replay from a fixed random seed.
- Public interactive laboratory and model-boundary documentation.

### Excluded
- Species-calibrated life tables or empirical lifespan prediction.
- Biochemical apoptosis, immune systems, organ-specific physiology or full ecosystem nutrient cycles.
- Claims that the demonstration is a validated biological model.

## Acceptance criteria
- [ ] Cellular and organismal death are distinct state transitions.
- [ ] Dead cells and organisms persist through explicit post-mortem states.
- [ ] Birth, death, repair, stress and resource recycling are represented.
- [ ] Identical seeds and parameters reproduce identical runs.
- [ ] Automated tests cover mortality, senescence, reproduction, corpse persistence and parameter effects.
- [ ] The public laboratory states scientific assumptions and limitations.

## Dependencies and risks

The first model is phenomenological. Parameters are exploratory and must not be mistaken for measured biological constants.

## Outputs

- `docs/labs/life-history/index.md`
- `docs/javascripts/life-history-lab.js`
- `docs/theory/life-history-and-mortality.md`

## Progress log

- 2026-12-15: Added the first multiscale life-history model and interactive laboratory. Validation and scientific review remain in progress.
