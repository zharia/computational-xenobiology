# Research software for life history, mortality and death

This is a curated technical map of existing open-source projects that CX can study, use for comparative experiments, or adopt as specialised tools. It is not a recommendation to install every project or to replace CX's modelling architecture with one universal simulator.

No single package spans molecular death pathways, cell populations, organismal physiology, survival statistics and decomposition ecology. These are different modelling problems.

## Selection guide

| Research need | Strong starting point | Role |
|---|---|---|
| Spatial cell populations and tissue microenvironments | [PhysiCell](https://github.com/MathCancer/PhysiCell) | Off-lattice cell agents, mechanics, diffusing substrates, cell behaviours and death |
| Cell-cycle and tissue homeostasis | [Chaste](https://github.com/Chaste/Chaste) | Cell-cycle models, cell-killer objects, cell mechanics and continuum coupling |
| Cell shape, adhesion and tissue morphogenesis | [CompuCell3D](https://github.com/CompuCell3D/CompuCell3D) | Cellular Potts modelling and Python model construction |
| Large-scale biological agent systems | [BioDynaMo](https://github.com/BioDynaMo/biodynamo) | Modular high-performance agent-based simulation |
| Intracellular signalling coupled to cell behaviour | [PhysiBoSS](https://github.com/PhysiBoSS/PhysiBoSS) | Stochastic Boolean signalling integrated with PhysiCell |
| Stochastic Boolean signalling | [MaBoSS](https://github.com/maboss-bkmc/MaBoSS) | Markov processes on Boolean networks |
| Biochemical reaction networks | [COPASI](https://github.com/copasi/COPASI) | ODE, SDE and stochastic biochemical simulation |
| Rule-based molecular interactions | [PySB](https://github.com/pysb/pysb) | Modular rule-based systems biology models |
| Survival curves, hazard and censoring | [lifelines](https://github.com/CamDavidsonPilon/lifelines) | Python survival estimators and regression |
| Survival machine learning | [scikit-survival](https://github.com/sebp/scikit-survival) | Censoring-aware estimators integrated with scikit-learn |
| Organism-scale integration exemplar | [OpenWorm](https://github.com/openworm/OpenWorm) | Integrated computational model of *C. elegans*; not a general ageing engine |

## 1. Cell and tissue simulation

### PhysiCell — off-lattice cell agents

Repository: [MathCancer/PhysiCell](https://github.com/MathCancer/PhysiCell) · [Documentation](https://physicell.org/) · BSD 3-Clause.

PhysiCell represents individual cells as off-lattice agents in 2D or 3D tissues. It couples cell mechanics and behaviours to BioFVM, a solver for diffusing substrates. Its cell-behaviour grammar includes cell-cycle progression, damage and repair, death, phagocytosis and interactions with the microenvironment. Upstream release notes describe distinct handling of apoptotic and necrotic states and phagocytosis.

**CX relevance:** a strong reference for cell populations in spatial environments, stress gradients, resource limitation, tissue turnover, cell death and clearance.

**Limit:** not a complete organism simulator, a general theory of ageing, or a model of every cell-death pathway. Its cell agents and mechanics encode specific abstractions.

### Chaste — cell-based modelling and computational physiology

Repository: [Chaste/Chaste](https://github.com/Chaste/Chaste) · [Documentation](https://chaste.github.io/) · BSD 3-Clause.

Chaste is a C++ framework for computational biology and physiology. Its cell-based component supports cell-cycle models, proliferative cell types, cell-killer objects governing apoptosis or necrosis, cell mechanics and reaction–diffusion coupling. It supports lattice-based, centre-based and vertex-based representations.

**CX relevance:** tissue homeostasis, renewal, cell-cycle heterogeneity, programmed cell death and coupling cell rules to tissue mechanics and fields.

**Limit:** a framework rather than a ready-made universal model. Users select and validate the cell-cycle, death, mechanics and continuum formulations.

### CompuCell3D — cellular Potts and virtual tissues

Repository: [CompuCell3D/CompuCell3D](https://github.com/CompuCell3D/CompuCell3D) · [Project documentation](https://compucell3d.org/).

CompuCell3D uses cellular Potts modelling to represent cells as extended domains on a lattice. It is suited to adhesion, cell sorting, shape change, migration, tissue organisation and morphogenesis, with Python scripting and model examples.

**CX relevance:** cell geometry, adhesion, topology and collective tissue organisation.

**Limit:** lattice representation and energy-based update rules are not interchangeable with off-lattice cell mechanics. Death and tissue remodelling must be specified in each model. Verify the licence and third-party notices for the release used.

### BioDynaMo — high-performance biological agents

Repository: [BioDynaMo/biodynamo](https://github.com/BioDynaMo/biodynamo) · [Documentation](https://biodynamo.github.io/) · Apache-2.0.

BioDynaMo is a modular C++ agent-based platform for multidimensional biological systems, with reusable simulation building blocks, visualisation and desktop-to-HPC execution.

**CX relevance:** large populations of heterogeneous agents and exploration of population dynamics at scales beyond small tissue models.

**Limit:** a general agent platform does not automatically supply validated ageing or death mechanisms. Those behaviours must be implemented and justified.

## 2. Intracellular signalling and molecular death mechanisms

### PhysiBoSS — signalling coupled to cell agents

Repository: [PhysiBoSS/PhysiBoSS](https://github.com/PhysiBoSS/PhysiBoSS).

PhysiBoSS 2 integrates stochastic Boolean intracellular signalling, using MaBoSS, with PhysiCell's spatial cell-agent framework. Network states can be mapped to cell phenotypes and behaviours.

**CX relevance:** one of the most direct existing architectures for connecting regulatory signalling to cell fate and multicellular dynamics.

**Limit:** Boolean states are qualitative abstractions. They do not supply concentration-resolved reaction kinetics or a complete molecular account of death. Inspect the current repository and bundled third-party licences before reuse.

### MaBoSS — stochastic Boolean networks

Repository: [maboss-bkmc/MaBoSS](https://github.com/maboss-bkmc/MaBoSS).

MaBoSS simulates continuous- or discrete-time Markov processes over Boolean networks using stochastic trajectories. It is suited to signalling pathways where nodes represent qualitative activity states and transition rates encode switching.

**CX relevance:** regulatory architectures, stress responses and cell-fate decisions under uncertainty.

**Limit:** network topology and transition rates require evidence; a stochastic trajectory is not automatically a biochemical prediction.

### COPASI — biochemical reaction networks

Repository: [copasi/COPASI](https://github.com/copasi/COPASI) · [Documentation](https://copasi.org/) · Artistic License 2.0.

COPASI supports biochemical network simulation and analysis, including deterministic ODEs, stochastic differential equations and Gillespie-style stochastic simulation, parameter estimation and optimisation. It supports SBML workflows.

**CX relevance:** quantitative biochemical models of signalling, metabolism, repair and molecular pathways.

**Limit:** simulation quality depends on reaction topology, kinetic laws, parameters, units and data. COPASI is not a tissue or organism simulator.

### PySB — rule-based systems biology

Repository: [pysb/pysb](https://github.com/pysb/pysb) · [Documentation](https://docs.pysb.org/) · BSD 2-Clause.

PySB provides a Python framework for rule-based biochemical models. It supports modular definitions of molecular interactions and interoperates with scientific Python tools and rule-based simulation backends.

**CX relevance:** molecular interactions and combinatorial complexity in regulatory systems governing stress and cell fate.

**Limit:** molecular specificity and parameter evidence are still required. It does not replace cell mechanics or organismal physiology.

## 3. Organism-scale computational exemplar

### OpenWorm — an integrated *Caenorhabditis elegans* model

Repository: [openworm/OpenWorm](https://github.com/openworm/OpenWorm) · [Project](https://openworm.org/).

OpenWorm coordinates software and data projects towards a comprehensive computational model of the nematode *C. elegans*, integrating anatomy, connectome, physiology and behaviour. The main repository identifies MIT licensing; check each component's own licence.

**CX relevance:** an exemplar of the difficulty of integrating organismal subsystems and coupling cell, neural, biomechanical and behavioural models.

**Limit:** do not cite OpenWorm as a validated general lifespan or ageing simulator. Its scope is integrated organism modelling, not a universal mortality engine; component maturity and validation differ.

## 4. Survival analysis and time-to-event statistics

These packages analyse observed or simulated event-time data. They do not generate biological mechanisms.

### lifelines — Python survival analysis

Repository: [CamDavidsonPilon/lifelines](https://github.com/CamDavidsonPilon/lifelines) · [Documentation](https://lifelines.readthedocs.io/) · MIT.

Provides Kaplan–Meier survival estimation, Nelson–Aalen cumulative hazard, parametric survival models, Cox regression and support for right-, left- and interval-censored observations.

**CX relevance:** a practical first choice for analysing cell, organism and population lifetimes exported from simulations.

### scikit-survival — survival machine learning

Repository: [sebp/scikit-survival](https://github.com/sebp/scikit-survival) · [Documentation](https://scikit-survival.readthedocs.io/) · GPL-3.0-or-later.

Provides censoring-aware statistical and machine-learning estimators integrated with scikit-learn.

**CX relevance:** test whether environmental, physiological or molecular covariates predict survival differences across simulated or empirical cohorts.

**Licence note:** GPL-3.0-or-later has materially different redistribution and combination implications from MIT or BSD. Review compatibility before incorporating it into a distributed CX product.

## 5. Recommended strategy

1. Use the existing literature and software atlas as a discovery layer; preserve upstream attribution.
2. Use PhysiCell and Chaste as primary comparative references for cell-population and tissue-level death, renewal and microenvironment coupling.
3. Use PhysiBoSS/MaBoSS where intracellular decision networks are essential. Use COPASI or PySB where quantitative or rule-based molecular kinetics are required.
4. Use lifelines for survival analysis of event histories. Consider scikit-survival only where predictive modelling adds a justified question.
5. Use OpenWorm as an integration case study, not as an assumed lifespan engine.
6. Do not vendor these frameworks or make them mandatory dependencies without a separate adoption decision.

### Interoperability

Prefer established formats where appropriate:
- **SBML** for biochemical network models.
- **SED-ML** for simulation experiment descriptions.
- **CellML** for mathematical models of physiological processes.
- **MultiCellDS** for multicellular simulation data and metadata.
- **CSV/Parquet plus explicit schemas** for event histories and survival-analysis tables.

A shared format does not make two models semantically compatible. Units, entity identity, time conventions, event definitions, spatial assumptions and provenance still require explicit mapping.

## 6. Adoption checklist

Record upstream repository and release/commit; licence of project and bundled dependencies; represented entities and model scale; spatial representation and time integration; built-in support for division, senescence, death and clearance; whether death is mechanistic, rule-based or phenomenological; parameter sources and units; stochastic algorithm and seed handling; verification and independent validation; output schema and checkpointing; maintenance activity and compatibility constraints.

**Do not infer that a platform supports a biological process merely because it can be programmed to represent it.** Distinguish built-in functionality, published examples, custom extensions and hypothetical use cases.
