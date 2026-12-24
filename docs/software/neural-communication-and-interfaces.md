# Research software for neural communication and biological interfaces

This guide surveys biological mechanisms, computational methods and research software relevant to communication between nervous systems. It is intended to support comparative xenobiology and speculative organism design without treating a plausible mechanism as an established biological capability.

The central distinction is between **signal transport**, **neural transduction**, **neural decoding** and **shared interpretation**. A channel can carry a large physical signal while conveying little usable information to its receiver. Conversely, a low-rate channel can communicate a highly consequential command if the receiver already knows the code.

## Selection guide

| Research question | Methods and software | What they contribute |
|---|---|---|
| What information is present in neural activity? | Shannon entropy, mutual information, point-process models, population decoding; [Elephant](https://github.com/NeuralEnsemble/elephant) | Quantify spike-train and population information, with explicit estimators and assumptions |
| How do neural populations encode shared variables? | GLMs, latent-variable models, PCA, factor analysis, demixed PCA, CCA | Extract task, stimulus or partner-related structure from high-dimensional activity |
| How can two neural code spaces be aligned? | Canonical correlation analysis, orthogonal Procrustes, manifold alignment, transfer learning, domain adaptation | Learn mappings between different sensors, subjects or neural populations |
| How can a receiver adapt online? | Co-adaptive BCI, recursive least squares, Kalman filters, Bayesian state-space models, online system identification | Update decoders and mappings as the sender, receiver or interface changes |
| How do neurons respond to local fields and stimulation? | Cable models, volume-conductor models, Hodgkin–Huxley-type models; [NEURON](https://github.com/neuronsimulator/nrn), [Brian 2](https://github.com/brian-team/brian2), [NEST](https://github.com/nest/nest-simulator) | Simulate membrane dynamics, neural populations and stimulation effects |
| How does tissue couple to electromagnetic fields? | Frequency-dependent dielectric models, finite-element and FDTD electromagnetics | Estimate field distribution, attenuation, heating and electrode/interface behaviour |
| How can a brain-to-brain link be tested? | Closed-loop encoder–decoder experiments, psychophysics, information-theoretic channel analysis | Separate physical transfer, decoding accuracy, receiver perception and task-level utility |

## 1. What biology already demonstrates

### Electrical synapses

Electrical synapses use gap-junction channels, commonly built from connexin proteins in vertebrates, to couple adjacent cells. They can support rapid, bidirectional current flow and synchronisation. Their coupling strength and functional contribution are regulated; they are not merely passive wires.

**Research reference:** Alcamí and Pereda (2019), [Beyond plasticity: the dynamic impact of electrical synapses on neural circuits](https://doi.org/10.1038/s41583-019-0133-5), *Nature Reviews Neuroscience*, 20, 253–271.

**CX interpretation:** gap junctions are a precedent for direct cellular electrical coupling, not evidence that two separate organisms could simply connect their brains by touching. A cross-organism interface would require an evolved transduction and decoding architecture.

### Ephaptic coupling

Ephaptic coupling occurs when extracellular electric fields alter membrane potentials and neuronal firing without a conventional synapse. Anastassiou et al. (2011) demonstrated field-mediated effects between nearby cortical neurons in vitro, including entrainment under particular conditions.

**Research reference:** Anastassiou et al. (2011), [Ephaptic coupling of cortical neurons](https://doi.org/10.1038/nn.2727), *Nature Neuroscience*, 14, 217–223.

**CX interpretation:** ephaptic effects are a plausible local interaction mechanism to include in tissue-scale models. Their measured existence does not establish a robust, high-bandwidth inter-brain channel. Geometry, conductivity, distance, synchrony and noise must be modelled.

### Electroreception and electric communication

Weakly electric fish provide a useful comparative case because they both sense electric fields and, in some lineages, use electric organ discharges in social communication. Their signals propagate through conductive water and are detected by specialised electroreceptors. This is not equivalent to far-field radio: it is a near-field electric communication system in a conductive medium, with receiver organs adapted to the signal.

**Research references:** Caputi (2023), [Living life with an electric touch](https://doi.org/10.1242/jeb.246060), reviews electric fields as sensory images, identity cues and social signals; Walz et al. (2013), [The neuroethology of electrocommunication](https://doi.org/10.1016/j.jphysparis.2012.07.001), examines how signal background changes neural encoding and behaviour; Gómez-Sena et al. (2014), [Computational modeling of electric imaging in weakly electric fish](https://doi.org/10.1016/j.jphysparis.2014.08.009), reviews computational field modelling.\n\n**CX interpretation:** this is a stronger biological analogue for specialised field-based communication than magnetoreception. It suggests studying emitter–medium–receptor co-evolution, signal waveform diversity, interference, active sensing and receiver discrimination. It does not demonstrate transmission of complex neural representations.

### Inter-brain synchrony is not direct neural transmission

Hyperscanning studies find correlated or aligned neural activity during speech, cooperation and joint attention. Such synchrony can arise through shared sensory input, turn-taking, prediction and coordinated behaviour. It is not evidence that one brain is directly reading another brain's neural state.

**Research reference:** [Systematic review of hyperscanning in spoken communication](https://pubmed.ncbi.nlm.nih.gov/33022298/).

## 2. Human brain-to-brain interfaces: a useful engineering precedent

Experimental brain-to-brain interfaces demonstrate a rudimentary encoder–channel–decoder architecture. They do not demonstrate mind-reading or transfer of unprocessed thoughts.

- **Rao et al. (2014):** EEG decoded motor imagery in a sender and TMS stimulated a receiver's motor cortex, enabling a cooperative visuomotor task. [PLOS ONE](https://doi.org/10.1371/journal.pone.0111332).
- **Stocco et al. (2015):** an EEG–TMS interface supported a real-time, interactive question-and-answer task resembling Twenty Questions. [PLOS ONE](https://doi.org/10.1371/journal.pone.0137303).
- **Jiang et al. (2019), BrainNet:** a three-person interface combined EEG decoding and transcranial stimulation for collaborative decision-making. [Scientific Reports](https://doi.org/10.1038/s41598-019-41895-7).

These systems transmitted task-defined signals through computational decoding and stimulation. The receiver interpreted the induced percept or response using their existing neural machinery. This is a critical distinction for the proposed architecture: the demonstrated precedent is *coded information transfer*, not direct copying of a sender's subjective experience.

## 3. The calibration problem: algorithms worth adopting

The proposed “self-tuning interface cortex” is best treated as an adaptive encoder–decoder system. Its biological implementation is speculative, but its computational functions have close analogues in neural decoding and brain–computer interfaces.

### A. Establish a shared latent representation

Raw neural activity is high-dimensional, noisy and non-stationary. First estimate a lower-dimensional state that preserves information relevant to the task.

Candidate methods:

- **PCA / factor analysis:** simple baselines for population structure and shared variance.
- **Demixed PCA:** separates population activity associated with multiple task variables.
- **CCA:** finds maximally correlated projections between two populations or modalities.
- **Latent dynamical systems:** infer evolving low-dimensional states rather than treating each time bin independently.

Do not assume that a latent dimension corresponds to a concept, emotion or subjective quality. That interpretation requires independent behavioural and physiological validation.

### B. Align sender and receiver code spaces

For paired observations, compare:

- **Canonical correlation analysis (CCA):** aligns correlated dimensions across two activity spaces.
- **Orthogonal Procrustes alignment:** estimates a rotation/reflection between corresponding representations while preserving geometry.
- **Manifold alignment:** maps related low-dimensional structures where a simple linear transformation is insufficient.
- **Domain adaptation / transfer learning:** transfers a decoder between subjects, sessions or recording configurations while controlling for distribution shift.

The critical requirement is paired calibration data or another defensible source of correspondence. An algorithm cannot infer a shared semantic code from unrelated activity alone.

### C. Decode dynamically and adapt online

Candidate decoders include:

- **Linear discriminant analysis and regularised linear models:** transparent baselines for discrete state decoding.
- **Generalised linear models (GLMs):** model spike counts or event probabilities as functions of stimuli, states and history.
- **Kalman filters and Bayesian state-space models:** estimate continuous latent states while accounting for noise and temporal dynamics.
- **Point-process filters:** decode event timing directly rather than relying only on binned firing rates.
- **Recursive least squares and online gradient updates:** adapt mappings as the interface and participants change.
- **Co-adaptive BCI:** allow both the user and decoder to learn, while monitoring whether performance gains reflect genuine shared-code adaptation or merely task-specific compensation.

A robust design should compare a fixed decoder, receiver-only adaptation, sender-only adaptation and joint co-adaptation.

### D. Measure information, not just classification accuracy

Recommended measures:

- **Mutual information** between sender state, transmitted code and receiver response.
- **Conditional mutual information** to test whether the link adds information beyond shared stimuli or task context.
- **Information rate** in bits per second, with estimator bias, temporal dependence and finite-sample uncertainty reported.
- **Rate–distortion analysis** to quantify how much a representation can be compressed while preserving task-relevant or perceptually relevant features.
- **Calibration error and confusion matrices** to measure reliability and systematic misinterpretation.
- **End-to-end task utility** to establish whether transmitted information improves behaviour.

Accuracy alone can conceal severe class imbalance, low information rate or a receiver that succeeds by exploiting task regularities rather than decoding the intended signal.

### E. Add reliability and graceful degradation

A biological channel would face noise, drift, intermittent contact and changing tissue properties. Candidate engineering principles include:

- redundant population codes;
- confidence-weighted decoding;
- error-detecting and error-correcting codes;
- adaptive modulation or code-rate reduction;
- explicit synchronisation and framing;
- acknowledgement and retransmission where latency permits;
- fallback to a low-rate, well-calibrated channel when high-dimensional decoding becomes unreliable.

These are design analogies, not claims that a nervous system must implement digital packets or conventional error-correcting codes.

## 4. Software for computational investigation

### Neural dynamics and network simulation

- [NEURON](https://github.com/neuronsimulator/nrn) — detailed compartmental modelling of neurons and networks, including morphology, membrane mechanisms and extracellular stimulation extensions.
- [Brian 2](https://github.com/brian-team/brian2) — flexible simulator for spiking neural networks and custom neuron models; useful for rapid algorithmic experiments.
- [NEST](https://github.com/nest/nest-simulator) — large-scale spiking-network simulation, especially for population and network dynamics.
- [Elephant](https://github.com/NeuralEnsemble/elephant) — analysis of electrophysiology data, including spike trains, firing statistics, synchrony and information-theoretic measures.

These packages model neural dynamics or analyse neural recordings. None is a turnkey simulator of cross-organism neural communication.

### Electromagnetic and tissue-interface modelling

- [openEMS](https://github.com/thliebig/openEMS) — open-source 3D electromagnetic field solver based on the finite-difference time-domain (FDTD) method. It can support field-propagation experiments when tissue dielectric parameters and geometries are supplied.
- [Gabriel et al. (1996)](https://doi.org/10.1088/0031-9155/41/11/003) — measured dielectric properties of biological tissues over 10 Hz–20 GHz.
- [Gabriel et al. (1996), parametric models](https://doi.org/10.1088/0031-9155/41/11/003) — frequency-dependent tissue-property modelling is foundational for dosimetry and field calculations.

For detailed biological tissue simulations, the modeller must supply appropriate tissue-specific conductivity and permittivity, geometry, boundary conditions and thermal assumptions. An EM solver does not establish that an organism possesses an antenna, receptor or viable signalling mechanism.

### Neural data and model interoperability

- **Neurodata Without Borders (NWB):** standardised storage for neurophysiology data, including units, electrodes, trials and time series.
- **BIDS:** conventions for organising neuroimaging and electrophysiology datasets.
- **NeuroML:** declarative exchange of neuronal and network model descriptions.
- **SONATA:** formats and conventions for large-scale neuronal network models and simulation outputs.

Interoperability requires preserving units, coordinate systems, sampling rates, timestamps, subject/session identity, electrode geometry, preprocessing and provenance.

## 5. Reframing the proposed contact organ

A plausible speculative architecture should be decomposed into five independently testable subsystems:

1. **Contact mechanics:** compliant, interdigitating surfaces establish repeatable geometry and stable contact without tearing or obstructing movement.
2. **Barrier and transduction:** a protected epithelial interface maintains immune separation while specialised cells or embedded structures convert mechanical, ionic, capacitive or other local signals into receptor activity.
3. **Parallel afferent access:** many independently addressable receptor populations provide spatial and temporal channels. Parallelism increases potential capacity, but usable bandwidth depends on noise, correlation, receptor dynamics and decoding.
4. **Adaptive encoding and decoding:** dedicated neural circuits learn partner-specific mappings, maintain confidence estimates and detect changes in the partner's signal distribution.
5. **Perceptual integration and decoupling:** incoming patterns are first represented as tagged, externally sourced signals; only after learning and validation are they integrated into existing perceptual or affective systems.

The “papillae” should not be presumed to form thousands of direct electrical wires. They could instead create a large, mechanically stable array of short-range transducers. That is more consistent with known sensory epithelia and avoids assuming that two nervous systems can form a shared synapse.

## 6. Experiments and falsifiable predictions

A staged research programme can test the architecture without presupposing cognitive merging.

| Stage | Experiment | Primary outcome |
|---|---|---|
| 1. Physical interface | Model tissue geometry, dielectric properties, contact pressure and interface noise | Coupling efficiency, spatial selectivity, heating and signal-to-noise ratio |
| 2. Receptor array | Simulate or culture a multi-receptor surface with known stimulus patterns | Receptor bandwidth, cross-talk, adaptation and damage thresholds |
| 3. Neural encoding | Encode controlled patterns into a spiking population model | Mutual information and robustness under noise |
| 4. Cross-code calibration | Train two independently parameterised neural models to exchange task-relevant latent states | Sample efficiency, generalisation and partner-specific decoding accuracy |
| 5. Closed-loop exchange | Couple sender and receiver models bidirectionally | Stability, latency, information rate and recovery after channel disruption |
| 6. Perceptual integration | Test whether receiver representations become behaviourally useful without confusing source attribution | Transfer, misattribution, interference and decoupling performance |

Essential controls include a random-code partner, a shuffled-time partner, a fixed decoder, a no-contact condition and a channel with matched energy but no task-relevant information. These distinguish genuine partner-specific communication from synchrony, common input, learning effects and nonspecific stimulation.

## 7. Limitations and open biological problems

- **Immune protection:** mucosal epithelia combine physical barriers, mucus, antimicrobial molecules and immune surveillance. A contact organ would need to preserve barrier integrity; “wet” should not mean immunologically exposed.
- **Mechanical durability:** dense sensory surfaces must tolerate repeated deformation, shear, abrasion and contamination.
- **Signal ownership:** the receiver needs mechanisms to distinguish partner-derived activity from self-generated activity and environmental input.
- **Plasticity versus stability:** adaptation must not overwrite essential host representations or permit uncontrolled interference.
- **Decoupling:** the system should be able to gate, attenuate and terminate incoming signals, with recovery from adaptation and clear source attribution.
- **Evolutionary cost:** a specialised contact organ is likely to be favoured only where repeated close contact yields substantial reproductive, ecological or social benefit that simpler communication cannot provide.

The most defensible near-term hypothesis is therefore not literal mind-merging. It is **a specialised, adaptive, bidirectional sensory communication system that learns a partner-specific code and can deliver increasingly rich perceptual or affective information**. Whether such a system could evolve, and how much information it could usefully exchange, remain open questions.

## Further reading

- Coupé et al. (2019), [Different languages, similar encoding efficiency](https://doi.org/10.1126/sciadv.aaw2594), *Science Advances* — spoken-language information rate.
- Zheng & Meister (2025), [The unbearable slowness of being: Why do we live at 10 bits/s?](https://doi.org/10.1016/j.neuron.2024.11.008), *Neuron* — conscious behavioural information throughput.
- Sauerbrei & Pruszynski (2025), [The brain works at more than 10 bits per second](https://doi.org/10.1038/s41593-025-01997-0), *Nature Neuroscience* — critique emphasising unconscious sensorimotor throughput.
- Alcamí & Pereda (2019), [Beyond plasticity: the dynamic impact of electrical synapses on neural circuits](https://doi.org/10.1038/s41583-019-0133-5), *Nature Reviews Neuroscience*.
- Anastassiou et al. (2011), [Ephaptic coupling of cortical neurons](https://doi.org/10.1038/nn.2727), *Nature Neuroscience*.
- Gabriel et al. (1996), [The dielectric properties of biological tissues: II. Measurements in the frequency range 10 Hz to 20 GHz](https://doi.org/10.1088/0031-9155/41/11/002), *Physics in Medicine & Biology*.
- Gabriel et al. (1996), [The dielectric properties of biological tissues: III. Parametric models for the dielectric spectrum of tissues](https://doi.org/10.1088/0031-9155/41/11/003), *Physics in Medicine & Biology*.
- Rao et al. (2014), [A Direct Brain-to-Brain Interface in Humans](https://doi.org/10.1371/journal.pone.0111332), *PLOS ONE*.
- Stocco et al. (2015), [Playing 20 Questions with the Mind](https://doi.org/10.1371/journal.pone.0137303), *PLOS ONE*.
- Jiang et al. (2019), [BrainNet: A Multi-Person Brain-to-Brain Interface](https://doi.org/10.1038/s41598-019-41895-7), *Scientific Reports*.
