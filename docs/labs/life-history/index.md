# Life, death and persistence

**Life is not the absence of death. It is the continual maintenance of organisation in the presence of damage, turnover and loss.**

Cells die while organisms live. Organisms die while constituent matter remains active in the environment. Populations may persist through generations even as every individual is replaced. This laboratory explores those linked timescales through a stochastic, individual-based teaching model—not a calibrated model of any terrestrial species.

<div class="cx-life-lab" id="cx-life-history-lab">
<header class="cx-life-hero"><span class="cx-life-kicker">CX FIELD LABORATORY · LIFE-HISTORY DYNAMICS</span><h2>Every living form is <em>temporary.</em></h2><p>Follow cells through senescence and death, an organism through ageing and post-mortem decay, and a population through births, deaths and resource recycling.</p></header>
<section class="cx-life-console"><div class="cx-life-console-head"><div><span class="cx-life-kicker">EXPERIMENT 01 · MORTALITY REGIMES</span><h3>Change the conditions of persistence.</h3></div><p>Alter one parameter, rerun the model and compare the resulting life histories. The same seeded stochastic rules govern each run.</p></div>
<table class="cx-life-parameters" aria-label="Life history simulation parameters"><thead><tr><th>Parameter</th><th>Setting</th><th>Model effect</th></tr></thead><tbody>
<tr><th scope="row"><label for="cx-life-cell-life">Cellular lifespan</label></th><td><output id="cx-life-cell-life-value">100 days</output><input id="cx-life-cell-life" type="range" min="20" max="240" step="5" value="100"></td><td>Age scale at which senescence and age-associated cell death become more likely.</td></tr>
<tr><th scope="row"><label for="cx-life-organism-life">Organismal lifespan</label></th><td><output id="cx-life-organism-life-value">360 days</output><input id="cx-life-organism-life" type="range" min="60" max="900" step="10" value="360"></td><td>Age scale for increasing organism-level mortality hazard.</td></tr>
<tr><th scope="row"><label for="cx-life-stress">Environmental stress</label></th><td><output id="cx-life-stress-value">30%</output><input id="cx-life-stress" type="range" min="0" max="100" step="1" value="30"></td><td>Raises damage accumulation and mortality hazard while increasing maintenance burden.</td></tr>
<tr><th scope="row"><label for="cx-life-repair">Repair capacity</label></th><td><output id="cx-life-repair-value">55%</output><input id="cx-life-repair" type="range" min="0" max="100" step="1" value="55"></td><td>Reduces accumulated cellular and organismal damage.</td></tr>
<tr><th scope="row"><label for="cx-life-fertility">Reproductive capacity</label></th><td><output id="cx-life-fertility-value">55%</output><input id="cx-life-fertility" type="range" min="0" max="100" step="1" value="55"></td><td>Changes reproduction probability among mature, sufficiently healthy organisms.</td></tr>
<tr><th scope="row"><label for="cx-life-seed">Reproducible seed</label></th><td><input id="cx-life-seed" type="number" min="1" max="4294967295" step="1" value="20261215"></td><td>Same seed and parameters reproduce the same run.</td></tr>
</tbody></table><div class="cx-life-actions"><button type="button" class="cx-life-button" id="cx-life-run">Run simulation ↻</button><span id="cx-life-status" role="status" aria-live="polite">Preparing simulation…</span></div></section>
<section class="cx-life-observatory"><div class="cx-life-section-head"><span class="cx-life-kicker">THE THREE SCALES</span><h3>One system, three kinds of time.</h3></div>
<div class="cx-life-metrics" aria-live="polite"><div><span>Living organisms</span><strong id="cx-life-living">—</strong></div><div><span>Organism deaths</span><strong id="cx-life-deaths">—</strong></div><div><span>Births</span><strong id="cx-life-births">—</strong></div><div><span>Cell deaths</span><strong id="cx-life-cell-deaths">—</strong></div><div><span>Median observed age at organism death</span><strong id="cx-life-organism-median">—</strong></div><div><span>Median observed age at cell death</span><strong id="cx-life-cell-median">—</strong></div><div><span>Available resource</span><strong id="cx-life-resource">—</strong></div></div>
<article class="cx-life-instrument"><div class="cx-life-instrument-head"><div><span class="cx-life-kicker">01 · CELLULAR LIFE HISTORY</span><h4>Senescence is not death. Death is not disappearance.</h4></div><p id="cx-life-focal-state">Focal organism state</p></div><canvas id="cx-life-cells" width="720" height="220" role="img" aria-label="Cell-state map showing viable, senescent, apoptotic, necrotic and decomposing cells in a focal organism"></canvas><p>Cells may remain viable, enter senescence, undergo apoptosis or necrosis, decompose and finally lyse. Dead cells remain represented before their material returns to the resource pool.</p></article>
<article class="cx-life-instrument"><div class="cx-life-instrument-head"><div><span class="cx-life-kicker">02 · ORGANISMAL LIFE HISTORY</span><h4>Development, maintenance, ageing and death.</h4></div><span>Condition is a model state, not a clinical measure.</span></div><canvas id="cx-life-organism" width="720" height="220" role="img" aria-label="Focal organism condition over time, with death marked when it occurs"></canvas><p>An organism can remain alive while many cells turn over. At organismal death, cellular regulation ceases; constituent cells enter an accelerated post-mortem trajectory rather than vanishing instantaneously.</p></article>
<article class="cx-life-instrument"><div class="cx-life-instrument-head"><div><span class="cx-life-kicker">03 · POPULATION AND ECOLOGY</span><h4>Individuals end. Populations may persist.</h4></div><span>Living organisms and retained corpses</span></div><canvas id="cx-life-population" width="720" height="220" role="img" aria-label="Population time series showing living organisms and corpses"></canvas><p>Births replenish the population; deaths reduce it; corpses persist before decomposition. Cellular lysis and organismal decomposition return a fraction of material to a shared resource pool.</p></article><p class="cx-life-model-note" id="cx-life-model-note" aria-live="polite"></p></section></div>

## What the model represents

### Cellular life history
- **Viable:** active in the model and eligible for repair or division.
- **Senescent:** alive, but with reduced renewal capacity and elevated damage-associated risk.
- **Apoptotic:** a programmed-death pathway represented as an orderly transition into a post-mortem state.
- **Necrotic:** damage-associated cell death represented as a less regulated transition.
- **Decomposing:** post-mortem breakdown; cellular organisation is progressively lost.
- **Lysed:** the cell has disintegrated and contributes material to the modelled resource pool.

Apoptosis and necrosis are phenomenological categories here; their biochemical machinery is not simulated.

### Organismal life history
Organisms accumulate age and damage, maintain an energy reserve, and experience an age-dependent mortality hazard. Mature organisms may reproduce when condition and resources permit. Death ends organism-level regulation, but the corpse remains while its cells undergo post-mortem change and its material is gradually recycled.

### Population persistence
Population persistence depends on recruitment, mortality, resource availability and post-mortem retention. A run may end with a surviving population, a declining population or extinction. A single run is one stochastic realisation, not an estimate of expected lifespan. The displayed medians are ages among deaths observed within the finite run; individuals still alive at its end are right-censored and are not included. These are not Kaplan–Meier estimates or life-expectancy estimates.

## Scientific boundaries

This is a compact, discrete-time model. It does not reproduce biochemical apoptosis, immune clearance, tissue architecture, stem-cell niches, organ failure, species-specific life tables, infectious disease, predation or a complete nutrient cycle. Cellular cohorts, organismal condition and energy are simplified state variables. The model is useful for exploring causal structure, not making empirical predictions.

**Lifespan, mortality hazard, life expectancy, cell turnover, organismal survival and population persistence are related quantities, not synonyms.**
