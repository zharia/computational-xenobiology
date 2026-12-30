# DCO protocol: measuring emergent relational geometry and dimensionality

**Protocol ID:** CX-DCO-P-01  
**Status:** Proposed protocol v0.1  
**Applies to:** CX-0012 and CX-DCO Stage 3  
**Related specification:** [DCO primitive ontology and hybrid semantics](../methods/dco-primitive-ontology-and-hybrid-semantics.md)

## 1. Purpose

This protocol defines how to investigate whether effective geometry or dimensionality emerges from an evolving relational computational substrate.

The protocol prevents four common errors:
1. interpreting increased entity or relationship count as increased dimensionality;
2. confusing higher-order interaction arity with geometric dimension;
3. treating one estimator as a universal measurement of dimension;
4. inferring causal significance merely because a dimension estimate and task performance change together.

The target is not to make the substrate occupy a chosen number of spatial coordinates. It is to determine whether its evolving organisation supports additional, independently variable and distinguishable modes of organisation or propagation, and whether these modes affect subsequent dynamics.

## 2. Definitions that must remain distinct

| Quantity | Operational object | What it does not establish |
|---|---|---|
| Relational geometry | Distances, paths and neighbourhoods induced by the current typed relationship structure | Euclidean space or a unique global geometry |
| Graph/relational metric growth | Scaling of the number of entities reachable within a declared relational radius | A unique dimension when scaling is absent or heterogeneous |
| Spectral dimension | Scaling of return probability for a specified diffusion/random-walk operator | The topological dimension of the underlying representation |
| Dynamical/propagation dimension | Number of independently excitable and observable response modes over a specified scale and process | The full dimension of every latent state variable |
| Intrinsic dimension | Estimated dimension of a sampled state/trajectory distribution | A guaranteed count of true generative degrees of freedom |
| Topological/combinatorial dimension | A property of a selected topological representation, such as simplex dimension | Spatial or propagation dimension |
| Fractal dimension | Scaling of structural detail under a declared covering or resolution method | A general dimension independent of scale and procedure |

No single number should be labelled simply "the system's dimension" without an operational qualifier.

## 3. Measurement principles

Every measurement record must state:
- the exact structure or process being measured;
- the time window and developmental stage;
- whether measurement is global, local or region-specific;
- the scale or resolution range;
- the metric or propagation operator;
- the estimator and parameter choices;
- sample size and finite-size limitations;
- uncertainty and sensitivity analysis;
- the null models and comparison systems;
- whether the value is directly measured, estimated or inferred.

Dimensionality may be heterogeneous across regions, scales, time windows and propagation processes. A global average must not conceal local regimes.

## 4. Measurement family A — relational metric growth

### 4.1 Construct the metric explicitly

Derive a graph or relational distance from the current causal or interaction structure. The default unweighted distance is the minimum number of admissible relationship steps between two entities.

If edge strengths are used to construct distances, define the transformation from strength to length and justify it. A strong relationship is not automatically a long distance, and a weak relationship is not automatically a short distance.

Hyperedges require an explicit path convention. For example, a hyperedge may permit movement between all participants in one transition, or it may encode a role-dependent transition operator. The convention must be fixed for the measurement run.

### 4.2 Volume-growth estimate

For an entity \(v\), let \(N_v(r)\) be the number of distinct entities reachable within relational distance \(r\). Where a scaling regime exists,

\[
N_v(r) \propto r^{d_g}
\]

provides a local or sampled estimate \(d_g\) of metric-growth dimension.

Report the fitting interval and residuals. Do not fit a power law where there is no defensible scaling window. Finite systems necessarily saturate; small-world structures may have short scaling ranges.

### 4.3 Required controls

Compare against structures matched, as appropriate, for:
- entity count;
- relationship count;
- degree or arity distribution;
- component count;
- density and activity;
- developmental time and update opportunity.

A change in volume growth may result from densification, degree distribution or disconnected components rather than a new independent propagation mode.

## 5. Measurement family B — spectral dimension

### 5.1 Diffusion operator

Declare the diffusion or random-walk operator over the current relational system. For ordinary graphs this may be a declared graph Laplacian or transition matrix. For hypergraphs or simplicial structures, state the chosen higher-order Laplacian and the interpretation of its state variables.

Different operators can yield different dynamics and therefore different spectral dimensions. Operator choice is part of the measurement definition.

### 5.2 Return probability

Let \(P_{\mathrm{return}}(\tau)\) be the probability that a declared diffusion process, started at an entity or sampled set of entities, returns to its starting location after process time or step \(\tau\).

Where an appropriate scaling interval exists, define the scale-dependent spectral dimension:

\[
d_s(\tau) =
-2\,\frac{d\log P_{\mathrm{return}}(\tau)}
{d\log \tau}.
\]

This may vary with \(\tau\). Report the curve or local estimate, not only a single fitted value.

### 5.3 Limitations

- Finite graphs produce short-time and long-time effects.
- Disconnected components and trapping can alter return probabilities.
- Different normalisations of the Laplacian can alter the result.
- A changing structure requires clarity about whether diffusion is run on a frozen snapshot or a co-evolving graph.
- Hypergraph/simplicial diffusion is not uniquely defined by the data structure alone.

Use frozen-snapshot analysis first to isolate structure. Study co-evolving diffusion separately.

## 6. Measurement family C — independent dynamical/propagation modes

This is the principal operational test for the programme's claim that new effective dimensions correspond to additional independent modes of organisation or propagation.

### 6.1 Perturbation-response design

At a declared developmental state, apply controlled perturbations to a set of independently addressable entities, relationships or environmental ports. Record responses over a declared time horizon at an explicitly selected set of observables.

Construct a response matrix \(R(\tau)\), whose columns describe the observable response to each independent perturbation at horizon \(\tau\). Repeat over seeds and perturbation magnitudes to test local linearity or nonlinear response regimes.

### 6.2 Response modes

Use singular-value decomposition or an appropriate system-identification method to identify response directions that are:
- independently excitable by a permitted perturbation;
- distinguishable at the observable boundary;
- reproducible across repeated runs;
- not explained by measurement noise or a shared confounder.

A provisional effective response rank is:

\[
d_{\mathrm{resp}}(\tau;\varepsilon)
=
\#\{i:\sigma_i(R(\tau))>\varepsilon\}
\]

where \(\varepsilon\) is determined using noise-floor, null and cross-validation procedures. Report sensitivity to \(\varepsilon\); it is not a universal threshold.

Where a covariance-based description is more appropriate, the participation ratio

\[
d_{\mathrm{PR}} =
\frac{\big(\operatorname{tr} C\big)^2}
{\operatorname{tr}(C^2)}
\]

may be reported as an effective rank of response variance. It is not necessarily an integer and is not interchangeable with a topological or spectral dimension.

### 6.3 Interpretation

An additional response mode is evidence for an additional effective degree of organisation only when it is independently excitable and observable, persists under appropriate controls, and is attributable to the system's organisation rather than to added input channels, additional entities or changed measurement capacity.

A response mode may arise from ordinary added complexity. Therefore, compare against matched null and baseline systems with the same entity budget, input/observation ports and comparable state capacity.

## 7. Measurement family D — intrinsic dimension of trajectories

Intrinsic-dimension estimators may be used as a secondary diagnostic on sampled states or trajectories. They must not be the sole basis for a claim of dimensional emergence.

The 2026 study by Schulte and Rügamer, [Rethinking Intrinsic Dimension Estimation in Neural Representations](https://proceedings.mlr.press/v300/schulte26a.html), shows theoretically and empirically that common estimators can fail to track the true underlying intrinsic dimension of neural representations. The lesson for CX-DCO is direct: agreement with intuition or visualisation does not validate an estimator.

For every estimator:
- state the sampling assumptions and distance metric;
- test known-dimensional synthetic controls;
- test sensitivity to noise, sample size and temporal dependence;
- report uncertainty and estimator disagreement;
- compare results across independent trajectory segments and seeds;
- retain the raw state/observable definitions needed for reanalysis.

## 8. Higher-order and topological measures

For a simplicial complex, the dimension of a simplex with \(k+1\) vertices is \(k\), and the dimension of the complex is the maximum simplex dimension. This is a combinatorial/topological property of that representation.

For a general hypergraph, maximum hyperedge arity is a measure of interaction order. It is not automatically a topological dimension.

Record higher-order arity, simplex/complex dimension, homology or other topological diagnostics separately from metric, spectral and dynamical dimension. Do not combine unlike measures into one index without a justified theory.

## 9. Criteria for a dimensional-emergence claim

A claim that an effective dimension has emerged should satisfy all of the following:

1. **Operational definition:** the claimed dimension is named and defined with its process, scale, region and measurement operator.
2. **Independent mode:** at least one additional independent and reproducible mode of organisation or propagation is demonstrated through controlled perturbation-response testing.
3. **Measurement triangulation:** at least one complementary structural or dynamical diagnostic supports the same qualitative transition. The diagnostics need not return the same numerical value because they measure different properties.
4. **Uncertainty:** the transition exceeds the measurement uncertainty and is robust across reasonable estimator settings.
5. **Matched controls:** the result is not explained solely by more entities, more relationships, larger arity, denser connectivity, more input ports or altered observation capacity.
6. **Developmental history:** the timing and structural changes associated with the transition are recorded.
7. **Reproducibility:** the result recurs across independent initial conditions and declared environment conditions.

If these conditions are not met, report the measured structural change without calling it a new dimension.

## 10. Testing whether emergent organisation affects later dynamics

Correlation between a dimensionality estimate and task performance is insufficient. Use a causal intervention.

### 10.1 Feedback-coupled condition

Allow the evolving relational structure and its declared operators to govern subsequent propagation and interaction. For example, paths, incidence, local relational neighbourhoods or a diffusion kernel may affect the later interaction process.

Do not insert an estimated scalar dimension into the transition rule merely to make the model dimension-aware. The hypothesised geometry must act through the structural mechanism being tested.

### 10.2 Measurement-only ablation

Run an otherwise matched condition in which the same structural properties are measured and logged but are not allowed to alter the relevant subsequent interaction mechanism. Preserve structural rewrite rules and all other parameters where possible.

### 10.3 Outcome

Compare propagation, task performance, robustness, latency, resource use and developmental trajectories. If the feedback-coupled and measurement-only conditions do not differ beyond uncertainty, the claim that emergent geometry has causal computational significance is weakened for that model and task.

## 11. Dimensional collapse and reorganisation

The protocol must also test loss of effective dimensions. Remove or perturb selected relationships, alter resource availability, or change environmental coupling and measure whether response modes disappear, merge or become inaccessible.

A reduction in entity count is not itself dimensional collapse. It must be demonstrated as a loss of independent organisational or propagation modes under the same measurement contract.

## 12. Reporting template

Each experiment must report:
- model revision and configuration;
- initial relational structure and developmental history;
- observation and perturbation ports;
- selected dimension concept(s);
- measurement operator and estimator;
- scale, horizon and region;
- control models and matching procedure;
- numerical values, curves, uncertainty and estimator sensitivity;
- matched null results;
- structural events associated with the transition;
- intervention result for feedback significance;
- limitations and alternative explanations.

## 13. Principal methodological references

- Boguñá, M. et al. (2021), [Network Geometry](https://doi.org/10.1038/s42254-020-00264-4). Distinguishes metric, latent and dynamical geometry of networks.
- Schulte, R. and Rügamer, D. (2026), [Rethinking Intrinsic Dimension Estimation in Neural Representations](https://proceedings.mlr.press/v300/schulte26a.html). Demonstrates serious limitations of common intrinsic-dimension estimators.
- Battiston, F. et al. (2026), [Collective Dynamics on Higher-Order Networks](https://doi.org/10.1038/s42254-025-00916-3). Reviews higher-order collective dynamics and their distinct analytical requirements.
- Abiad, A. et al. (2026), [Hypergraphs and Simplicial Complexes in Focus: A Roadmap for Future Research](https://doi.org/10.1088/2632-072X/ae3c4e). Identifies current open problems in higher-order structures and dynamics.

The protocol is proposed. Its estimators, thresholds and comparison classes require validation against known synthetic structures before being used to support claims about a developmental substrate.
