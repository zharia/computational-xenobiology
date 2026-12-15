# Life history, ageing, mortality and death

Life history is the temporal organisation of living systems: development, growth, maintenance, reproduction, ageing, survival and death. CX must distinguish these processes across nested scales. A cell can die while its host remains alive; an organism can lose its integrated organisation while constituent cells remain active; a population can persist through continual replacement; and dead biomass can become an input to the ecology that follows.

## 1. Define the entity before measuring its lifespan

| Scale | Candidate entity | Relevant process |
|---|---|---|
| Molecular | Protein, organelle, complex | Turnover, damage, repair, degradation |
| Cellular | Cell or cell lineage | Division, differentiation, senescence, death |
| Tissue | Renewing or persistent collective | Turnover, homeostasis, remodelling |
| Organismal | Physiologically integrated individual | Development, maintenance, ageing, death |
| Colonial or modular | Colony, ramet, zooid, symbiotic consortium | Module birth/death, fission, fusion |
| Population | Reproductive or ecological population | Recruitment, mortality, migration, extinction |
| Ecosystem | Living and non-living components | Succession, decomposition, nutrient cycling |

Colonial, clonal, modular and symbiotic systems challenge definitions built around a single bounded body. Wilmsen and Kost (2025) review organismality criteria and emphasise physiological integration and functional autonomy ([doi:10.1007/s13752-024-00486-0](https://doi.org/10.1007/s13752-024-00486-0)). For CX, this is a useful operational starting point, not a settled universal definition. A model must declare what it counts as an individual, which processes maintain that entity, and what event constitutes its death.

Loss of reproductive capacity, loss of one organ, death of a module and death of an integrated organism are not interchangeable events.

## 2. Cellular life history and cell death

Cellular states must not be collapsed into a single live/dead switch. Distinguish:
- **Viable and active:** maintaining processes required for cellular function.
- **Quiescent or dormant:** viable but with reduced activity; specify whether recovery is possible.
- **Differentiated:** specialised state, not a synonym for ageing or impending death.
- **Senescent:** a durable cell state, commonly involving stable cell-cycle arrest and altered signalling; senescence is not cell death.
- **Dying:** an active process in which cellular integrity or essential function is being lost.
- **Dead but structurally present:** no longer viable, but material remains available for clearance or degradation.
- **Cleared, lysed or decomposed:** post-mortem removal and transformation.

The Nomenclature Committee on Cell Death (NCCD) recommends classifying death modalities by essential molecular mechanisms rather than superficial morphology ([Galluzzi et al. 2018](https://doi.org/10.1038/s41418-017-0012-4)). Relevant regulated modalities include intrinsic and extrinsic apoptosis, necroptosis, pyroptosis, ferroptosis, mitochondrial permeability transition-driven necrosis, parthanatos, entotic and NETotic cell death, and lysosome-dependent or autophagy-dependent cell death.

Necrosis is often used to describe a morphological outcome; it should not automatically be treated as one molecular pathway. Ordinary autophagy is frequently a survival and recycling process, not a death mechanism. A model using one stochastic death transition can explore aggregate mortality, but cannot claim to reproduce apoptosis or ferroptosis without representing their mechanisms.

Cell persistence may depend on stem-cell renewal, asymmetric division, differentiation, immune surveillance, phagocytic clearance and extracellular-matrix remodelling. A long-lived tissue need not contain long-lived cells. Cell lifespan, lineage persistence and tissue lifespan must be recorded separately.

## 3. Organismal ageing and evolution of lifespan

Senescence commonly denotes age-associated decline in survival, reproduction or physiological performance. Its shape and existence vary among taxa, environments and traits. Some organisms show negligible senescence over measured intervals; some exhibit non-monotonic age-specific patterns. Apparent negligible senescence is not immunity to extrinsic death.

Classical evolutionary explanations include:
1. **Mutation accumulation:** late-acting deleterious effects are less efficiently removed by selection.
2. **Antagonistic pleiotropy:** variants with early-life benefits may carry late-life costs.
3. **Disposable soma:** finite resources create trade-offs between reproduction and somatic maintenance.

These theories offer testable, potentially complementary explanations, not universal laws ([Hughes and Reynolds 2005](https://doi.org/10.1146/annurev.ento.50.071803.130409); [Gavrilov and Gavrilova 2002](https://doi.org/10.1100/tsw.2002.96)). Their predictions depend on age-specific selection, extrinsic mortality, reproductive schedules, ecology and repair costs.

Mechanistic ageing research includes genomic instability, telomere attrition, epigenetic alterations, loss of proteostasis, disabled autophagy, deregulated nutrient sensing, mitochondrial dysfunction, cellular senescence, stem-cell exhaustion, altered intercellular communication, chronic inflammation and dysbiosis. The twelve-hallmark framework is a useful synthesis, not a complete causal theory ([López-Otín et al. 2023](https://doi.org/10.1016/j.cell.2022.11.001)).

A damage variable is not itself a biological mechanism. It is a summary statistic whose interpretation requires a mapping to measurable processes. An age-dependent mortality curve does not explain why mortality changes with age.

## 4. Mortality and survival mathematics

Let (T) be the time from a defined origin event (cell birth, organismal birth or another declared origin) to a defined terminal event. The survival function is

[
S(t)=P(T>t).
]

The hazard is

[
h(t)=lim_{Delta t	o0}
rac{P(tleq T<t+Delta tmid Tgeq t)}{Delta t}
=-rac{d}{dt}log S(t).
]

Hazard has units of inverse time; it is not a probability. For a time-varying hazard, the event probability over an interval is

[
p(t,Delta t)=1-expleft(-int_t^{t+Delta t}h(u),duight).
]

A common descriptive adult-age mortality form is the Gompertz–Makeham model, (h(a)=C+A e^{gamma a}). It is an empirical model family, not a universal law; other organisms or age ranges may require plateaus, mixtures or non-parametric estimates.

| Quantity | Meaning |
|---|---|
| Maximum observed lifespan | Greatest realised lifespan in a specified sample |
| Median lifespan | Age by which half a defined cohort has experienced the event, estimated with censoring handled |
| Life expectancy at birth | Expected lifespan under a specified survival distribution and population conditions |
| Conditional life expectancy | Expected remaining lifespan given survival to a specified age |
| Mortality rate | Events per unit exposure time in a defined population |
| Hazard | Instantaneous conditional event rate at a given time and state |
| Survival probability | Probability of remaining event-free beyond a specified time |
| Cell turnover | Replacement and loss of cells within a tissue |
| Population persistence | Continued existence under demographic and ecological processes |

### Censoring and competing risks

An entity still alive when observation ends has an unknown future lifespan. This is right-censoring, not a death at the observation endpoint. Left truncation and interval censoring require additional treatment. Kaplan–Meier estimates survival; Nelson–Aalen estimates cumulative hazard. Where distinct causes of death preclude one another, competing-risk analysis is needed; treating other causes as ordinary censoring can misstate cause-specific cumulative incidence.

Report the event definition, time origin, censoring mechanism, time units and uncertainty. A median of observed death ages in a finite run is not automatically the cohort median lifespan: survivors are censored and must be included in an appropriate estimator.

## 5. Death of an organism

For a conventional integrated organism, death can be operationalised as irreversible loss of the capacity for organism-level self-maintenance and physiological integration. This definition must be adapted for distributed physiology, modular bodies, symbioses, colonies, dormancy or reversible states.

Loss of fertility, loss of a limb, temporary inactivity, dormancy with recoverable viability, or death of many constituent cells need not constitute organismal death. For hypothetical organisms, the criterion should follow from the proposed architecture rather than be copied uncritically from terrestrial vertebrates.

## 6. Post-mortem ecology

Death does not make matter disappear. Post-mortem processes may include autolysis, microbial colonisation, scavenging, detritivore activity, tissue breakdown, mineralisation and nutrient redistribution. Rates depend on temperature, moisture, oxygen, chemistry, substrate, body architecture and decomposer communities.

The **necrobiome** framework treats decomposers and their interactions with dead biomass as an ecological community. Research on mammalian corpse decomposition documents microbial succession and biogeochemical consequences, including nitrogen cycling ([Metcalf et al. 2016](https://doi.org/10.1126/science.aad2646)); the necrobiome framework extends this perspective across plant- and animal-derived necromass ([Barton et al. 2019](https://doi.org/10.1002/bes2.1454)).

Distinguish necromass, scavenging, decomposition, mineralisation, nutrient recycling and post-mortem persistence. Matter is transformed, not annihilated. Energy is dissipated and redistributed; it is not recycled in the same sense as chemical elements.

## 7. Implications for computational xenobiology

A xenomorphic organism may have unfamiliar cell analogues, distributed physiology, multiple reproductive units, symbiotic dependence, modular replacement, extreme dormancy, regeneration or non-terrestrial chemistry. These possibilities make the definition of an individual and the event of death research questions in their own right.

CX models should:
1. declare the entity and its boundary;
2. define birth, division, fission, fusion, senescence and death operationally;
3. distinguish regulated cell death from accidental damage and loss of viability;
4. represent repair, replacement, dormancy and recovery where justified;
5. specify age-, state- and environment-dependent hazards with units;
6. include competing causes and censoring in survival analysis;
7. describe what persists after death and how matter is transformed;
8. separate empirical, inferred, illustrative and speculative parameters;
9. validate each scale against evidence appropriate to that scale;
10. avoid inferring organismal death from cell death or extinction from individual mortality.

The question is not merely how long a hypothetical organism lives. It is what constitutes that organism, what maintains its organisation, how it fails, what remains after failure, and how those transformations alter the environment in which other forms persist.

## Further reading

- [NCCD cell-death nomenclature](https://doi.org/10.1038/s41418-017-0012-4).
- [Hallmarks of aging: An expanding universe](https://doi.org/10.1016/j.cell.2022.11.001).
- [Evolutionary and mechanistic theories of aging](https://doi.org/10.1146/annurev.ento.50.071803.130409).
- [Defining Organismality](https://doi.org/10.1007/s13752-024-00486-0).
- [Necrobiome framework](https://doi.org/10.1002/bes2.1454).
- [Microbial community assembly during corpse decomposition](https://doi.org/10.1126/science.aad2646).
