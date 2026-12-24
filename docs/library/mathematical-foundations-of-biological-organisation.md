# Mathematical foundations of biological organisation and information

**Collection status:** Curated research map, v0.1. Inclusion identifies potential methodological relevance; it does not imply that every interpretation is settled or that terrestrial mechanisms are universal.

## Purpose

This bibliography supports the CX programme of transferring biologically grounded organisational principles into computational worlds. It prioritises mathematics and scientific methods describing information, stochasticity, dynamics, organisation, physical constraints and evolution.

The literature is used in three distinct ways: **formal machinery** (methods applicable beyond their biological examples); **biological evidence and models** (studies showing how particular terrestrial mechanisms operate); and **conceptual proposals** (frameworks that may formulate questions but require critical assessment). The governing framework is [Biological-to-computational transfer](../foundations/biological-to-computational-transfer.md); method requirements are in [Mathematical foundations for CX](../methods/mathematical-foundations.md).

## 1. Information theory and biochemical information processing

### Tkačik, G. & ten Wolde, P. R. (2025). “Information Processing in Biochemical Networks.” *Annual Review of Biophysics*, 54, 249–274. DOI: [10.1146/annurev-biophys-060524-102720](https://doi.org/10.1146/annurev-biophys-060524-102720).

A modern review of information flow in biochemical networks, including stochasticity, sensing, molecular networks and constraints involving energy, time and crosstalk. **CX use:** a bridge from biological signalling to general models of noisy information processing and resource-constrained computation. **Caution:** biochemical mechanisms and numerical parameters are not universal computational laws.

### Chanda, B. et al. (2020). “Information Theory in Computational Biology: Where We Stand Today.” *Entropy*, 22(6), 627. DOI: [10.3390/e22060627](https://doi.org/10.3390/e22060627).

A broad review of information-theoretic methods in computational biology. **CX use:** entry point to entropy, mutual information, inference and biological data analysis. **Caution:** information measures require explicit random variables, distributions and estimators; they do not automatically measure semantic content.

### Komorowski, M. (2025). “Closed-form information capacity of canonical signaling models.” *Communications Physics*, 8, 496. DOI: [10.1038/s42005-025-02425-2](https://doi.org/10.1038/s42005-025-02425-2).

Derives analytical capacity expressions for canonical signalling distributions including binomial, multinomial, Poisson, Gaussian and Gamma models. **CX use:** tractable channel-capacity calculations and comparison of noise models. **Caution:** capacity depends on the channel family and admissible input constraints; this is not a universal capacity formula.

### Tang, S. & Hoffmann, A. (2022). “Quantifying information of intracellular signaling: progress with machine learning.” *Reports on Progress in Physics*. DOI: [10.1088/1361-6633/ac7a4a](https://doi.org/10.1088/1361-6633/ac7a4a).

Reviews methods for quantifying information in dynamic intracellular signalling, including trajectory data and machine-learning-assisted estimation. **CX use:** temporal and high-dimensional information estimation. **Caution:** estimators require scrutiny for finite-sample bias, data requirements and interpretability.

### de Polavieja, G. G. (2004). “Reliable biological communication with realistic constraints.” *Physical Review E*, 70, 061910. DOI: [10.1103/PhysRevE.70.061910](https://doi.org/10.1103/PhysRevE.70.061910).

Studies communication under noise and realistic energetic and temporal constraints. **CX use:** derive communication performance from constraints rather than assuming ideal channels.

## 2. Multivariate information, synergy and representation

### Williams, P. L. & Beer, R. D. (2010). “Nonnegative Decomposition of Multivariate Information.” arXiv:1004.2515. [arXiv record](https://arxiv.org/abs/1004.2515).

Introduces a framework for partial information decomposition (PID), separating redundant, unique and synergistic information about a target. **CX use:** investigate whether multiple components jointly provide information unavailable from any one component alone. **Caution:** PID is a family of definitions; no single decomposition is universally accepted for every distribution and application.

### Kolchinsky, A. (2022). “A Novel Approach to the Partial Information Decomposition.” *Entropy*, 24(3), 403. DOI: [10.3390/e24030403](https://doi.org/10.3390/e24030403).

Develops an alternative approach to PID. **CX use:** compare definitions rather than treating one decomposition as canonical.

### Bialek, W., Nemenman, I. & Tishby, N. (2001). “Predictability, Complexity, and Learning.” *Neural Computation*, 13, 2409–2463. DOI: [10.1162/089976601753195969](https://doi.org/10.1162/089976601753195969).

Develops predictive information as information shared between past and future, connecting predictability and model complexity. **CX use:** investigate how internal state captures regularities in an environment.

### Tishby, N., Pereira, F. C. & Bialek, W. (1999). “The Information Bottleneck Method.” Proceedings of the 37th Annual Allerton Conference, 368–377. [Author-hosted paper](https://www.cs.huji.ac.il/~tishby/IB.pdf).

Introduces a formal approach to compressing a representation while retaining information relevant to a target variable. **CX use:** model adaptive representations, constrained encoders and task-relevant information. **Caution:** the chosen target variable and distortion criterion encode modelling choices.

### Corominas-Murtra, B., Fortuny, J. & Solé, R. V. (2014). “Towards a mathematical theory of meaningful communication.” *PLoS ONE*, 9(4), e90671. DOI: [10.1371/journal.pone.0090671](https://doi.org/10.1371/journal.pone.0090671).

A theoretical proposal addressing the relation between statistical communication and meaning. **CX use:** formulate questions about receiver-dependent interpretation and functional context. **Caution:** this is a proposal, not a settled mathematical solution to semantics.

## 3. Stochastic channels and environmental propagation

### Egan, M., Akdeniz, B. & Tang, S. (2022). “Stochastic reaction and diffusion systems in molecular communications: Recent results and open problems.” *Digital Signal Processing*, 124, 103117. DOI: [10.1016/j.dsp.2021.103117](https://doi.org/10.1016/j.dsp.2021.103117).

Reviews stochastic reaction-diffusion models, molecular channels, master equations, diffusion approximations and detection. **CX use:** bridge environmental transport and information exchange. **Caution:** molecular communication is one physical channel family, not a universal template.

### Schreiber, T. (2000). “Measuring Information Transfer.” *Physical Review Letters*, 85, 461–464. DOI: [10.1103/PhysRevLett.85.461](https://doi.org/10.1103/PhysRevLett.85.461).

Introduces transfer entropy as a measure of directed predictive information in time series. **CX use:** investigate directional statistical dependence in coupled systems. **Caution:** transfer entropy is not proof of causation; common drivers, hidden variables and estimator bias must be addressed.

### Kaiser, A. & Schreiber, T. (2002). “Information transfer in continuous processes.” *Physica D*, 166, 43–62. DOI: [10.1016/S0167-2789(02)00432-3](https://doi.org/10.1016/S0167-2789(02)00432-3).

Extends information-transfer considerations to continuous processes. **CX use:** relevant where the model is not naturally a discrete symbolic time series.

### Miura, T. & Maini, P. K. (2004). “Periodic pattern formation in reaction–diffusion systems: An introduction for numerical simulation.” *Anatomical Science International*, 79, 112–123. DOI: [10.1111/j.1447-073X.2004.00079.x](https://doi.org/10.1111/j.1447-073X.2004.00079.x).

An introduction to reaction-diffusion pattern formation and numerical simulation. **CX use:** environmental and morphogenetic field models where diffusion and local reaction are justified.

## 4. Coupled dynamics, feedback and control

### Cowan, N. J. et al. (2014). “Feedback control as a framework for understanding tradeoffs in biology.” *Integrative and Comparative Biology*, 54(2), 223–237. DOI: [10.1093/icb/icu050](https://doi.org/10.1093/icb/icu050).

Shows how feedback-control theory can frame biological performance trade-offs. **CX use:** connect sensing, actuation, environmental dynamics and energetic or performance constraints.

### Acebrón, J. A. et al. (2005). “The Kuramoto model: A simple paradigm for synchronization phenomena.” *Reviews of Modern Physics*, 77, 137–185. DOI: [10.1103/RevModPhys.77.137](https://doi.org/10.1103/RevModPhys.77.137).

A major review of coupled phase-oscillator synchronisation. **CX use:** explore collective timing and phase coupling. **Caution:** synchrony does not establish communication, shared representation or collective cognition.

### Dörfler, F. & Bullo, F. (2014). “Synchronization in complex networks of phase oscillators: A survey.” *Automatica*, 50(6), 1539–1564. DOI: [10.1016/j.automatica.2014.04.012](https://doi.org/10.1016/j.automatica.2014.04.012).

Reviews synchronisation in networked oscillator systems. **CX use:** compare topology, coupling and stability in distributed systems.

### Sepulchre, R., Drion, G. & Franci, A. (2019). “Control Across Scales by Positive and Negative Feedback.” *Annual Review of Control, Robotics, and Autonomous Systems*, 2, 89–113. DOI: [10.1146/annurev-control-053018-023708](https://doi.org/10.1146/annurev-control-053018-023708).

Examines feedback across scales. **CX use:** multiscale regulatory architectures and relations between local mechanisms and system-level dynamics.

## 5. Thermodynamics and biological function

### Cao, Y. & Liang, X. (2025). “Stochastic thermodynamics for biological functions.” *Quantitative Biology*, 13(1), e75. DOI: [10.1002/qub2.75](https://doi.org/10.1002/qub2.75).

Reviews stochastic thermodynamics in relation to biological sensing, networks, error correction and collective behaviour. **CX use:** connect information processing to physical energy and entropy production when modelling physical substrates. **Caution:** abstract computational resource budgets are not thermodynamic quantities unless a physical mapping is established.

## 6. Evolution, signalling and strategic interaction

### Huttegger, S. M. (2014). “Some dynamics of signaling games.” *Proceedings of the National Academy of Sciences*, 111(Suppl 3), 10873–10880. DOI: [10.1073/pnas.1400838111](https://doi.org/10.1073/pnas.1400838111).

Reviews evolutionary and learning dynamics in signalling games, including aligned or conflicting interests. **CX use:** model co-adaptation, honest and deceptive signalling, and stable communication conventions.

### Számadó, S. et al. (2023). “Honesty in signalling games is maintained by trade-offs rather than costs.” *BMC Biology*, 21, 4. DOI: [10.1186/s12915-022-01496-9](https://doi.org/10.1186/s12915-022-01496-9).

Investigates conditions supporting signal honesty. **CX use:** cautions against assuming reliable signalling always requires a simple production-cost handicap.

### “The Handicap Principle: how an erroneous hypothesis became a scientific principle” (2020). *Biological Reviews*, 95(1), 267–290. DOI: [10.1111/brv.12563](https://doi.org/10.1111/brv.12563).

A critical review of the handicap principle and its history. **CX use:** include competing explanations and avoid importing an overly simple account of signal reliability.

## 7. Prioritising the literature

- Information processing in noisy networks: Tkačik & ten Wolde; Chanda et al.; Tang & Hoffmann.
- Channel capacity: Komorowski; de Polavieja.
- Synergy and distributed information: Williams & Beer; Kolchinsky.
- Prediction and adaptive representations: Bialek et al.; Tishby et al.
- Stochastic environmental channels: Egan et al.; Miura & Maini.
- Directional dependence: Schreiber; Kaiser & Schreiber.
- Coupled dynamics and feedback: Cowan et al.; Acebrón et al.; Dörfler & Bullo; Sepulchre et al.
- Physical resource constraints: Cao & Liang; Tkačik & ten Wolde.
- Evolutionary signalling: Huttegger; Számadó et al.; the critical handicap-principle review.

The first priority is not the largest possible bibliography. Use a small number of strong sources to derive, implement and validate a transparent mathematical model, then expand the literature as the model raises specific questions.

## 8. Bibliographic verification

Before using any item in a formal publication, verify the full author list, pagination/article number, publication status and DOI metadata against the publisher or Crossref record. This is an annotated starting map, not a completed systematic review.
