# Life history and mortality

## Three nested but non-equivalent scales

### Cellular life history

Cells have state, age, damage, repair capacity and a post-mortem trajectory. A model should distinguish viable and metabolically active cells; senescent but living cells; regulated or programmed death; damage-associated death; decomposition; and lysis with material release.

Apoptosis and necrosis are biological processes with distinct mechanisms, not synonyms for cell death. A model using these labels without their molecular machinery must identify them as phenomenological approximations.

### Organismal life history

An organism may pass through development, maturity, maintenance, reproduction, ageing, functional failure, death and post-mortem persistence. Organismal death is an operational transition: integrated processes that sustain the organism as an individual cease according to the model's definition. It does not imply that every cell dies simultaneously.

Organismal mortality can be represented by a hazard function \(h(a,z,e)\), where \(a\) is age, \(z\) internal condition and \(e\) environmental state. For a continuous-time hazard, survival is

\[
S(a)=\exp\left(-\int_0^a h(u)\,du\right).
\]

For a discrete interval \(\Delta t\), the corresponding death probability is \(p=1-\exp(-h\Delta t)\). Hazard is not itself a probability; the time interval must be declared.

### Population and ecological persistence

Population persistence depends on recruitment, mortality, migration where relevant, resources, interactions and environmental change. A population can persist despite short individual lifespans; long-lived individuals do not guarantee population persistence. Death also changes the environment through decomposition, scavenging, microbial activity and nutrient return.

## Quantities that must not be conflated

| Quantity | Meaning |
|---|---|
| Cellular lifespan | Time from a defined cell-birth event to a defined cell-death event |
| Organismal lifespan | Time from a defined organism-birth event to organismal death |
| Mortality hazard | Conditional instantaneous rate of death at a given age and state |
| Survival function | Probability of surviving beyond an age under stated conditions |
| Life expectancy | Expected remaining lifespan under a specified survival distribution |
| Cell turnover | Replacement and loss of cells within a tissue or organism |
| Post-mortem persistence | Duration and transformations after death |
| Population persistence | Continued existence under demographic and ecological dynamics |

## Model architecture and limits

The [interactive laboratory](../labs/life-history/index.md) is a compact stochastic individual-based demonstration. It includes cellular age and damage, repair, senescence, apoptosis, necrosis, decomposition and lysis; organismal age, condition, energy maintenance and mortality; reproduction; corpse retention; and simplified resource return.

Its cellular cohort, organismal condition and resource recycling are phenomenological. It does not reproduce molecular apoptosis, immune clearance, tissue architecture, organ failure, infectious disease, predation, species-calibrated life tables or a complete ecosystem nutrient cycle. The model explores causal structure; it does not make empirical predictions.

Every model should define birth and death operationally, state whether time is continuous or discrete, specify competing risks, declare repair and maintenance assumptions, describe the fate of matter and energy after death, and distinguish empirical parameters from illustrative values.
