# Life, ageing, death and the ecology of persistence

**Review status:** critical research synthesis. Source selection and scientific interpretation are explicit; software capabilities are assessed separately from evidence.

This review joins four literatures often treated separately: cellular death and senescence, organismal ageing and life history, survival statistics, and decomposition ecology.

## 1. Cell death is a family of mechanisms

The Nomenclature Committee on Cell Death (NCCD) recommends classifying death modalities through essential molecular mechanisms rather than treating every dying morphology as a distinct pathway. Its 2018 recommendations cover intrinsic and extrinsic apoptosis, mitochondrial permeability transition-driven necrosis, necroptosis, ferroptosis, pyroptosis, parthanatos, entotic and NETotic cell death, lysosome-dependent and autophagy-dependent cell death, immunogenic cell death, and mitotic catastrophe ([Galluzzi et al., 2018](https://doi.org/10.1038/s41418-017-0012-4)).

This nomenclature matters computationally. A model that represents all cell death with one stochastic draw can explore aggregate mortality, but cannot claim to reproduce molecular apoptosis, ferroptosis or pyroptosis. Those require explicit pathway components, state variables, transition rules and parameter evidence.

**Senescence is not death.** Senescent cells remain viable, though they commonly exhibit stable cell-cycle arrest and altered signalling and secretion. Quiescence and dormancy are also not death when the state is reversible. Differentiation is a change of function and identity, not a synonym for senescence or death.

## 2. Ageing is both evolutionary and mechanistic

Classical evolutionary theories explain why age-related decline may persist under natural selection. Mutation accumulation, antagonistic pleiotropy and disposable-soma theory describe different routes by which late-life costs can remain despite selection. They are testable hypotheses, not mutually exclusive universal laws ([Hughes and Reynolds, 2005](https://doi.org/10.1146/annurev.ento.50.071803.130409); [Gavrilov and Gavrilova, 2002](https://doi.org/10.1100/tsw.2002.96)).

Mechanistic research identifies interacting processes such as genomic instability, telomere attrition, epigenetic alterations, loss of proteostasis, disabled autophagy, deregulated nutrient sensing, mitochondrial dysfunction, cellular senescence, stem-cell exhaustion, altered intercellular communication, chronic inflammation and dysbiosis. The twelve-hallmark framework is a useful synthesis, but not a closed causal theory ([López-Otín et al., 2023](https://doi.org/10.1016/j.cell.2022.11.001)).

## 3. Lifespan is a statistical quantity, not a slider

A lifespan observation requires a defined entity, time origin and terminal event. Survival analysis distinguishes survival function, hazard, cumulative hazard, median survival and expected lifespan. Right-censoring matters: a cell or organism still alive at the end of observation has an unknown future lifespan, not a lifespan equal to the observation window.

For CX, [lifelines](https://github.com/CamDavidsonPilon/lifelines) offers non-parametric and regression methods; [scikit-survival](https://github.com/sebp/scikit-survival) adds censoring-aware machine-learning methods. Neither package supplies the biological mechanism that generated the event times.

## 4. Death changes the environment

Dead biomass remains material and becomes an input to scavengers, detritivores and decomposer communities. The necrobiome framework treats these interacting communities as part of decomposition ecology ([Barton et al., 2019](https://doi.org/10.1002/bes2.1454)). Empirical work on mammalian corpse decomposition has shown structured microbial community assembly and biogeochemical consequences, including nitrogen cycling ([Metcalf et al., 2016](https://doi.org/10.1126/science.aad2646)).

A post-mortem model should distinguish autolysis, microbial succession, scavenging, decomposition, mineralisation and nutrient return. It should also distinguish matter conservation from energy dissipation.

## 5. The organism is not always an obvious unit

Colonial, modular, symbiotic and clonal life forms complicate organismal boundaries. Wilmsen and Kost (2025) review organismality criteria and emphasise physiological integration, cooperation and evolutionary individuality. For CX, define what is being counted as an individual before measuring its lifespan or declaring its death.

A modular organism may lose modules while persisting as an integrated individual. A symbiotic unit may depend on several organisms. A dormant entity may appear inactive while retaining viability. These cases test whether the ontology is sufficiently general.

## 6. Existing software and its appropriate role

- **Cell and tissue simulation:** [PhysiCell](https://github.com/MathCancer/PhysiCell), [Chaste](https://github.com/Chaste/Chaste), [CompuCell3D](https://github.com/CompuCell3D/CompuCell3D) and [BioDynaMo](https://github.com/BioDynaMo/biodynamo).
- **Intracellular fate signalling:** [PhysiBoSS](https://github.com/PhysiBoSS/PhysiBoSS) and [MaBoSS](https://github.com/maboss-bkmc/MaBoSS).
- **Biochemical reaction and rule-based modelling:** [COPASI](https://github.com/copasi/COPASI) and [PySB](https://github.com/pysb/pysb).
- **Survival analysis:** [lifelines](https://github.com/CamDavidsonPilon/lifelines) and [scikit-survival](https://github.com/sebp/scikit-survival).
- **Organism-scale integration exemplar:** [OpenWorm](https://github.com/openworm/OpenWorm), whose scope is broader organism modelling rather than a general lifespan engine.

The detailed [life-history and mortality software guide](../software/life-history-mortality.md) compares modelling scales, capabilities, limitations and licences. These projects should be studied and, where appropriate, used as external tools. Inclusion does not imply that CX has integrated or validated them.

## 7. Research questions for CX

1. What operational criterion defines an individual in a modular or symbiotic system?
2. Which processes are necessary to maintain that individual's organisation?
3. Is mortality age-dependent, condition-dependent, environmentally driven, or a mixture?
4. Does the system exhibit senescence, negligible senescence, rejuvenation or reversible dormancy?
5. What are the competing causes of cellular and organismal death?
6. What persists after death, and which environmental processes transform it?
7. How do cell turnover, organismal survival and population persistence interact?
8. Which predictions can be validated against empirical analogues, and which remain constrained extrapolations?

## References

- Galluzzi, L. et al. (2018). Molecular mechanisms of cell death: recommendations of the Nomenclature Committee on Cell Death 2018. *Cell Death & Differentiation*, 25, 486–541. [doi:10.1038/s41418-017-0012-4](https://doi.org/10.1038/s41418-017-0012-4).
- López-Otín, C. et al. (2023). Hallmarks of aging: An expanding universe. *Cell*, 186(2), 243–278. [doi:10.1016/j.cell.2022.11.001](https://doi.org/10.1016/j.cell.2022.11.001).
- Hughes, K. A. & Reynolds, R. M. (2005). Evolutionary and mechanistic theories of aging. *Annual Review of Entomology*, 50, 421–445. [doi:10.1146/annurev.ento.50.071803.130409](https://doi.org/10.1146/annurev.ento.50.071803.130409).
- Gavrilov, L. A. & Gavrilova, N. S. (2002). Evolutionary theories of aging and longevity. *TheScientificWorldJournal*, 2, 339–356. [doi:10.1100/tsw.2002.96](https://doi.org/10.1100/tsw.2002.96).
- Metcalf, J. L. et al. (2016). Microbial community assembly and metabolic function during mammalian corpse decomposition. *Science*, 351(6269), 158–162. [doi:10.1126/science.aad2646](https://doi.org/10.1126/science.aad2646).
- Barton, P. S. et al. (2019). Necrobiome Framework for Bridging Decomposition Ecology of Autotrophically and Heterotrophically Derived Organic Matter. *Ecological Monographs*, 89(1), e01454. [doi:10.1002/bes2.1454](https://doi.org/10.1002/bes2.1454).
- Wilmsen, S. & Kost, C. (2025). Defining Organismality. *Biological Theory*, 20, 54–70. [doi:10.1007/s13752-024-00486-0](https://doi.org/10.1007/s13752-024-00486-0).
