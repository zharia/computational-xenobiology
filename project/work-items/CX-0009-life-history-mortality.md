---
id: CX-0009
title: Establish life-history, mortality and post-mortem research foundations
type: research
status: in-progress
priority: high
workstream: WS-LIF
milestone: M-002
sprint:
owner: unassigned
created: 2026-12-15
updated: 2026-12-15
due:
depends_on: [CX-0007, CX-0008]
tags: [life-history, ageing, mortality, cell-death, ecology, software-survey]
---

# Objective

Establish scientifically grounded documentation for cellular lifespan and death, organismal ageing and mortality, population survival, and post-mortem ecology. Identify and critically assess relevant open-source GitHub software for potential CX use.

## Scope

### Included
- Cell-death nomenclature and mechanisms; senescence, quiescence, repair and turnover.
- Organismal ageing, evolutionary theories of senescence and operational definitions of death.
- Survival functions, hazard, life expectancy, censoring and competing risks.
- Population persistence, necromass, decomposition ecology and nutrient cycling.
- Critical survey of PhysiCell, Chaste, CompuCell3D, BioDynaMo, PhysiBoSS, MaBoSS, COPASI, PySB, lifelines, scikit-survival and OpenWorm.
- Software capabilities, limitations, licences and validation assessment.
- Bibliography and cross-links to CX methods and research programmes.

### Excluded
- A new interactive life-history simulator.
- Vendoring third-party frameworks or making them mandatory dependencies without a separate adoption decision.
- Species-specific lifespan prediction without appropriate empirical data and validation.
- Treating phenomenological death labels as molecular mechanisms.

## Acceptance criteria
- [ ] Documentation distinguishes cellular, organismal, population and ecological scales.
- [ ] Cell death, senescence, dormancy and post-mortem states are correctly distinguished.
- [ ] Survival analysis explains hazard, censoring and competing risks.
- [ ] Organismal death and biological individuality address modular and symbiotic systems.
- [ ] Decomposition and necromass are represented as ecological processes.
- [ ] Relevant GitHub software is catalogued with explicit capabilities and limits.
- [ ] Bibliographic records and repository links are added.
- [ ] Documentation builds successfully under strict MkDocs validation.

## Outputs
- `docs/theory/life-history-and-mortality.md`
- `docs/library/life-history-mortality.md`
- `docs/software/life-history-mortality.md`
- Updates to software atlas, glossary, navigation and bibliography.

## Progress log

- 2026-12-15: Scope corrected to documentation and existing research-software survey; no new interactive laboratory is required.
