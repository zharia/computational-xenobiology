---
title: "Simulating Animal Vocalisation: Mechanisms, Algorithms and Research Frontiers"
description: "A critical synthesis of biomechanical, dynamical, signal-processing and machine-learning approaches to animal vocalisation simulation, with research priorities for computational xenobiology."
---

# Simulating Animal Vocalisation: Mechanisms, Algorithms and Research Frontiers

*How can a computational organism make a sound—and how can we know whether the sound is physically, biologically and communicatively meaningful?*

<div class="cx-article-lede" markdown>
Animal vocalisation is not simply audio. It is the observable consequence of a coupled system: anatomy, material properties, energy supply, fluid motion, motor control, development, behaviour and an acoustic environment. To simulate an unfamiliar vocal organism, one must therefore decide which parts of that causal chain are represented, which are abstracted, and which claims the resulting model can support.

This review synthesises contemporary approaches to vocal production, sound synthesis, acoustic analysis, animal-call detection and audio-language modelling. It distinguishes mechanistic simulation from statistical generation and signal classification, evaluates their respective strengths and limitations, and proposes a research programme for computational xenobiology (CX).
</div>

**Review scope and status.** This is a critical narrative synthesis of selected peer-reviewed reviews, methodological studies, experimental modelling papers and open research software available through December 2026. It is not a preregistered systematic review, meta-analysis or exhaustive census of the literature. Evidence is weighted toward vertebrate vocalisation because the most developed biomechanical and comparative frameworks concern birds and mammals. That emphasis must not be mistaken for a claim that all possible sound-producing organisms are vertebrate-like.

## 1. The central problem: sound is produced, propagated and perceived

A useful starting point is to separate six coupled but analytically distinct stages:

1. **Production:** a physical mechanism converts energy into mechanical vibration or pressure variation.
2. **Shaping:** cavities, ducts, membranes, body structures and resonances modify the emitted spectrum.
3. **Control:** neural, muscular or distributed controllers regulate timing, tension, geometry, airflow, pressure or other inputs.
4. **Propagation:** the environment filters, attenuates, reflects, refracts and delays the signal.
5. **Reception:** a sensory apparatus transduces the incident field into internal signals.
6. **Interpretation and response:** an organism discriminates, learns from or acts upon the signal.

The stages are connected, but a model of one stage does not automatically explain the others. A synthesiser can generate a convincing call without modelling the animal that could produce it. A classifier can recognise a call without explaining its production. An audio-language model can describe a recording without demonstrating that it has recovered the caller's intended meaning.

For CX, this separation is foundational. A xenomorph's vocalisation should be treated as an emergent physical and behavioural phenomenon, not as an arbitrary sound effect decorated with a biological story.

## 2. A taxonomy of contemporary modelling approaches

### 2.1 Mechanistic and biomechanical source models

Mechanistic models represent the physical structures that generate sound. In vertebrate voice research, prominent approaches represent vocal folds or syringeal tissues as oscillating structures coupled to airflow. The myoelastic-aerodynamic family of explanations is especially important: tissue elasticity, muscular configuration and aerodynamic forces interact to sustain oscillation.

Model complexity ranges widely:

- **Lumped-parameter models** represent tissues and flows through a small number of masses, springs, dampers, pressure sources and nonlinear coupling terms. They are comparatively inexpensive and interpretable.
- **Self-oscillating tissue models** represent the onset, stability and modulation of oscillation. They can explore how geometry, tension, stiffness, damping and pressure affect phonation.
- **Continuum and finite-element models** resolve spatially distributed tissue deformation and, in more complete formulations, couple it to fluid dynamics and acoustics.
- **Fluid–structure interaction (FSI)** couples airflow or another working fluid to deformable sound-producing tissue. This is computationally demanding but can capture causal interactions that a prescribed waveform cannot.

The 2023 systematic review of biomechanical vocal-physiology models classifies the literature into source models, filter models, source–filter interaction models and airflow–source interaction models. That taxonomy is useful because it exposes a frequent weakness in simplified simulations: modelling the vibrating source while treating the surrounding flow and acoustic load as irrelevant. [Thomson et al.'s review of biomechanical models](https://doi.org/10.1016/j.jvoice.2021.02.014) identified 53 publications and provides a structured map of this field.

A high-fidelity continuum model of avian voiced sound production demonstrated that anatomically realistic syrinx and vocal-tract geometries, driven by physiologically quantifiable inputs, can predict measured vibration and sound parameters. This is a particularly relevant precedent for CX: it connects internal mechanism to externally measurable acoustic output rather than fitting only the final waveform. [Riede and colleagues, high-fidelity continuum modelling](https://pmc.ncbi.nlm.nih.gov/articles/PMC7060737/).

**Strengths:** causal interpretability, explicit physical parameters, counterfactual experiments, and the possibility of linking morphology to sound.

**Limitations:** anatomical and material data are difficult to obtain; parameter identifiability can be poor; boundary conditions and tissue properties may be uncertain; and high-fidelity fluid–structure simulation can be expensive. A physically elaborate model is not necessarily a well-validated model.

### 2.2 Source–filter models and resonant shaping

Source–filter theory separates an excitation source from a resonant filter. A source may be periodic, noisy, pulsed, chaotic or otherwise structured; a filter represents the frequency-dependent shaping imposed by a tract or cavity. The separation is useful but is an approximation: source and filter can interact, and some anatomies do not admit a clean speech-like decomposition.

In animal bioacoustics, formants and resonances can provide information about vocal-tract dimensions, caller size, configuration and social signals. But human speech assumptions cannot be transferred uncritically. Animal calls may have high-frequency, noisy or nonlinear sources, and their resonances may be difficult to estimate reliably.

The 2025 review by Fitch, Anikin, Pisanski, Valente and Reby surveys achievements and pitfalls in vertebrate formant analysis. It emphasises that source–filter reasoning has been productive while warning that animal vocalisations can differ qualitatively from human speech. [Fitch et al. (2025), *BMC Biology*](https://doi.org/10.1186/s12915-025-02188-w).

For CX, source–filter modelling is a useful *candidate architecture*, not a universal law. An unfamiliar organism might use multiple coupled resonators, a distributed vibrating membrane, a fluid-filled cavity, a rigid resonator, or a mechanism with no close vertebrate analogue.

### 2.3 Dynamical systems and low-dimensional vocal gestures

A vocalisation can be represented as a trajectory through a dynamical system. Rather than specifying every sample of a waveform, a model describes a smaller set of state variables and control parameters whose evolution generates the sound.

This approach is especially well developed in birdsong research. Low-dimensional dynamical systems can represent coordinated changes in syringeal configuration and vocal-tract state. Such models can generate structured syllables and song sequences while retaining interpretable links to vocal biomechanics.

Neurally driven birdsong synthesis has gone further: recorded activity from premotor neural populations was mapped to low-dimensional representations associated with a generative biomechanical model of the syrinx, producing vocalisations resembling the bird's own song. This is a proof of concept for linking neural activity, motor control and peripheral sound production—not a general recipe for decoding vocal intention. [Neurally driven synthesis of learned, complex vocalizations](https://pmc.ncbi.nlm.nih.gov/articles/PMC8375361/).

A complementary review of synthetic birdsong describes how low-dimensional dynamical systems can be used to generate controlled stimuli and test hypotheses about sensorimotor integration. [Synthetic birdsongs and replay activity](https://pmc.ncbi.nlm.nih.gov/articles/PMC8287859/).

**CX implication:** model vocal gestures as control trajectories over physical parameters. This makes it possible to ask whether a call is reachable by a given anatomy, how much control effort it requires, and how the call changes when the organism's material or environmental conditions change.

### 2.4 Nonlinear and stochastic vocal phenomena

Animal vocalisations are not always clean, periodic tones. They can include:

- subharmonics and period-doubling;
- deterministic or intermittent chaos;
- biphonation and interacting oscillators;
- frequency jumps and abrupt regime changes;
- amplitude modulation and irregular pulses;
- turbulent or broadband noise;
- stochastic fluctuations and call-to-call variability.

These features may arise from nonlinear source dynamics, coupled oscillators, unstable airflow, changing tissue configurations or interactions between multiple sound-producing structures. They may also carry communicative or physiological information.

Recent methodological work reviews algorithms for detecting, quantifying and manipulating nonlinear phenomena in voice recordings. It discusses tools such as reassigned spectrograms and phasegrams, acoustic measures including harmonics-to-noise ratio and cepstral peak prominence, nonlinear-dynamics statistics, and parametric synthesis for controlled playback experiments. [How to analyse and manipulate nonlinear phenomena in voice recordings](https://pmc.ncbi.nlm.nih.gov/articles/PMC11966163/).

This is a fertile direction for xenomorphic sound design. An organism need not produce a sequence of stable notes. Its characteristic vocal signature may arise from transitions between oscillatory regimes, coupled resonances or controlled instabilities.

The important distinction is between **nonlinearity as a physical mechanism** and **nonlinearity as a feature measured in a recording**. Detecting a chaotic-looking waveform does not, by itself, identify the mechanism that generated it.

### 2.5 Signal processing and parametric synthesis

Signal-processing methods manipulate recordings or generate signals using mathematical descriptions of their spectral and temporal structure. Common families include:

- filtering and inverse filtering;
- sinusoidal and harmonic-plus-noise models;
- autoregressive and other linear predictive models;
- time–frequency representations and spectrogram-based manipulation;
- granular and concatenative synthesis;
- source–filter resynthesis;
- phase-vocoder and time-scale modification methods;
- parametric manipulation of pitch, amplitude, modulation and spectral envelope.

These methods are valuable for controlled experiments. Researchers can alter one acoustic feature while preserving much of the original signal, then test how listeners respond. They can also create stimulus libraries for perception studies.

However, signal-level synthesis does not necessarily preserve biological plausibility. A waveform may be acoustically convincing but impossible for the proposed organism to generate. Conversely, a physically plausible sound may be unfamiliar or perceptually unlike terrestrial animal calls.

Signal processing should therefore be treated as a complementary layer: useful for analysis, controlled stimulus construction and efficient approximations, but not a substitute for a causal production model.

### 2.6 Data-driven and neural audio generation

Deep learning has expanded the ability to model complex acoustic distributions. Relevant approaches include:

- autoregressive waveform models;
- variational autoencoders;
- generative adversarial networks;
- normalising flows;
- diffusion and score-based generative models;
- transformer-based sequence models;
- neural codecs and latent-token audio models.

These models learn statistical regularities from recordings. Depending on the architecture and data, they can generate new calls, continue sequences, transform one acoustic style into another, or produce latent representations useful for classification.

Their principal advantage is expressive capacity: they can capture complicated structure without requiring every mechanism to be hand-specified. Their principal weakness for CX is causal ambiguity. A neural generator may reproduce the distribution of observed calls while having no explicit representation of the anatomy, energetic cost, control system or environment that makes those calls possible.

A useful distinction is:

- **Acoustic imitation:** generate a waveform resembling examples.
- **Latent generative modelling:** generate samples from a learned representation of call structure.
- **Mechanistically constrained generation:** generate outputs only through a model of a specified sound-producing system.
- **Hybrid generation:** use learned components for uncertain or high-dimensional processes while retaining explicit physical constraints where they matter.

CX should not reject neural generation. It should insist that the scientific claim matches the model. A learned generator is a model of a data distribution unless additional evidence establishes a stronger mechanistic interpretation.

## 3. From making sounds to analysing and recognising them

Vocal production simulation and bioacoustic recognition are related but different disciplines. The latter supplies tools for testing whether a synthetic signal could be detected, distinguished and interpreted by a receiver.

### 3.1 Acoustic features and classical machine learning

Earlier and still useful approaches transform audio into engineered features: spectrograms, mel-frequency cepstral coefficients, pitch tracks, harmonicity, spectral entropy, modulation features, temporal statistics and other descriptors. Classifiers such as support-vector machines, random forests, hidden Markov models and convolutional neural networks can then identify calls or species.

These systems can be effective when the target classes are defined, training data are representative and evaluation is carefully separated from training. They are often easier to inspect than large foundation models, but their performance may degrade when microphones, habitats, distances, seasons or species differ from the training domain.

The Utrecht University [Animal Sounds](https://github.com/UtrechtUniversity/animal-sounds) pipeline is a useful concrete example: it addresses chimpanzee vocalisation classification with preprocessing, feature extraction, synthetic data generation, SVM/CNN training and evaluation across recording environments. It illustrates the importance of domain shift and data augmentation in species-call detection.

### 3.2 Self-supervised acoustic representations

Self-supervised learning attempts to extract useful representations from large audio collections without requiring a human label for every segment. Models learn structure through objectives such as masked prediction, contrastive learning or reconstruction.

The resulting embeddings can be used for classification, clustering, similarity search, anomaly detection, transfer learning and exploratory analysis. They may reveal structure that is not captured by a small hand-designed feature set.

The [AVEX](https://github.com/earthspecies/avex) library provides a common interface to multiple pretrained animal-vocalisation representation models and associated training and evaluation workflows. It is useful infrastructure for comparing representations rather than committing prematurely to one encoder.

An embedding cluster is not automatically a call type, behavioural category or semantic unit. Clusters can reflect species identity, recording equipment, habitat, background noise, caller identity or other confounds. Representation learning creates hypotheses; experimental design tests them.

### 3.3 Bioacoustic foundation models and audio-language systems

Bioacoustic foundation models are trained on broad collections of animal sounds and can transfer to downstream tasks. Audio-language models additionally align audio with text, enabling prompt-based classification, captioning or question-answering interfaces.

[ NatureLM-audio](https://github.com/earthspecies/NatureLM-audio) is an example of a bioacoustics-oriented audio-language foundation model. Its work explores transfer from speech and music representations to bioacoustic tasks and evaluates zero-shot performance using audio–text benchmarks. Its existence is significant: it makes flexible language-conditioned interfaces to animal audio a practical research topic.

But language-shaped output must not be mistaken for language comprehension. A fluent caption may be a useful summary of acoustic patterns, a statistical association with training labels, or a plausible but incorrect inference. The model's wording is not direct evidence of an animal's intention.

The 2024 review *Applying machine learning to primate bioacoustics* surveys the movement from supervised methods toward self-supervised models, passive acoustic monitoring and larger-scale computational analysis, while highlighting data collection and annotation challenges. [Cauzinille et al. (2024)](https://doi.org/10.1002/ajp.23666).

### 3.4 Detection, classification, representation and interpretation are different claims

The following ladder should be kept explicit in CX research records:

| Claim | What the evidence must establish |
|---|---|
| Detection | A signal is present under stated conditions. |
| Segmentation | The temporal boundaries of an event can be estimated. |
| Classification | The event can be assigned to a defined class with measured error. |
| Individual or species attribution | The signal contains reliable identity information. |
| Structural inference | Recurring units, transitions or dependencies are reproducible. |
| Behavioural association | Signal variation covaries with independently measured behaviour or context. |
| Functional interpretation | Controlled evidence supports a role in the sender–receiver system. |
| Semantic or language-like claim | Receiver responses and compositional or referential properties support an interpretation beyond acoustic correlation. |

A classifier can succeed at the third level while offering no evidence for the final levels. CX should preserve this hierarchy in its software catalogue, experimental protocols and public explanations.

## 4. The acoustic environment is part of the organism's communication system

A vocalisation is not transmitted through an abstract, neutral channel. The medium shapes what reaches the receiver.

Relevant phenomena include:

- frequency-dependent absorption and attenuation;
- geometric spreading and near-field effects;
- reflections, reverberation and multipath propagation;
- scattering by vegetation, terrain, structures or suspended particles;
- refraction caused by temperature, pressure, humidity or density gradients;
- frequency-dependent transmission in water and other fluids;
- background noise and competing sound sources;
- source and receiver directivity;
- temporal masking and interference.

The same source can be conspicuous in one environment and effectively inaudible in another. A signal's useful structure may be altered by distance, substrate coupling, water depth, atmospheric conditions or the receiver's sensory bandwidth.

For xenomorphic environments, the medium may be as unfamiliar as the organism. CX should model propagation as a first-class subsystem rather than applying a generic reverb effect after synthesis.

A minimally useful propagation model should declare its medium, boundary conditions, source and receiver positions, relevant frequency range, attenuation assumptions and treatment of reflections. More detailed models can couple fluid or solid mechanics to acoustic propagation where the research question justifies the cost.

## 5. Hearing and perception: the receiver is not a microphone

A microphone records pressure variation at a point. An organism has a sensory apparatus with its own mechanical, physiological and neural transformations.

A receiver model may need to represent:

1. the physical coupling between the medium and the sensory organ;
2. transduction into neural or internal signals;
3. frequency- and amplitude-dependent sensitivity;
4. temporal resolution and adaptation;
5. masking and competing signals;
6. directional or spatial localisation;
7. learning, attention and state-dependent response.

The relevant question is not simply whether a sound is audible to a human or visible in a spectrogram. It is whether a particular receiver can detect and discriminate it under specified conditions.

For CX, this opens a powerful line of inquiry: two organisms may inhabit the same environment yet occupy different *acoustic perceptual worlds*. A signal can be biologically salient to one species and inaccessible to another.

A first implementation need not simulate a complete nervous system. A declared receiver transfer function, detection threshold, temporal integration model and masking model would already be more informative than treating all receivers as identical recording devices.

## 6. What contemporary software contributes

The current research software ecosystem covers complementary parts of this problem. The projects below are examples of research infrastructure, not interchangeable solutions.

| Software | Main contribution | What it does not establish |
|---|---|---|
| [WaveSongs](https://github.com/wavesongs/wavesongs) | Motor-gesture-based birdsong reconstruction and synthesis using a syrinx/vocal-tract model. | General vocal biomechanics across species. |
| [scikit-maad](https://github.com/scikit-maad/scikit-maad) | Quantitative ecoacoustic analysis, acoustic indices and event-oriented workflows. | A causal sound-production mechanism. |
| [OpenSoundscape](https://github.com/kitzeslab/opensoundscape) | Bioacoustic detection, annotation, classification and source-localisation workflows. | Semantic interpretation of animal calls. |
| [Animal Sounds](https://github.com/UtrechtUniversity/animal-sounds) | Chimpanzee call classification, data augmentation and cross-environment evaluation. | A general cross-species call recogniser. |
| [AVEX](https://github.com/earthspecies/avex) | Comparative access to pretrained animal-audio representations and evaluation. | Meaningful call units without independent validation. |
| [NatureLM-audio](https://github.com/earthspecies/NatureLM-audio) | Audio-language modelling and flexible bioacoustic tasks. | Verified translation or recovered intention. |
| [BirdNET-Analyzer](https://github.com/birdnet-team/BirdNET-Analyzer) | Large-scale detection, custom classifiers, embeddings and review workflows. | Reliable performance outside its validated label and recording domains. |
| [DeepSqueak](https://github.com/DrCoffey/DeepSqueak) | Detection and analysis of ultrasonic rodent vocalisations. | A universal ultrasonic communication model. |

The projects expose a conspicuous gap: there is no single, general-purpose, validated framework that begins with arbitrary anatomy and material properties, generates sound through a declared physical mechanism, propagates it through an unfamiliar medium, models a receiver's sensory system, and tests behavioural consequences.

That gap is an opportunity for CX—but it is not a claim that CX can solve every component immediately.

## 7. Synthesis: the most useful modelling architecture

The literature suggests that no single modelling family is sufficient for all questions. The strongest research strategy is a **hierarchical, hybrid architecture** in which physical and behavioural commitments are explicit, while statistical methods are used where they add measurable value.

A proposed architecture has seven layers:

### Layer A — Morphology and material constitution

Represent the sound-producing structures: geometry, mass distribution, elasticity, damping, internal cavities, fluid passages, tissue or membrane properties, and connections to the rest of the organism.

The model must permit non-vertebrate configurations. A syrinx or larynx should be one possible anatomical template, not the ontology of vocalisation.

### Layer B — Energy and actuation

Declare the energy source and actuation mechanism: muscular contraction, elastic recoil, pressurised gas, fluid flow, friction, impact, electrically driven vibration, or other physically specified processes.

The model should account for limits on rate, force, pressure, energy and recovery. If the organism cannot supply the required energy or actuate the mechanism quickly enough, the sound is not a valid output of that model.

### Layer C — Nonlinear sound production

Choose the simplest model capable of representing the relevant phenomena:

- lumped oscillator or coupled-oscillator model;
- source–filter model with declared coupling;
- reduced-order dynamical system;
- finite-element tissue model;
- computational fluid dynamics and fluid–structure interaction;
- hybrid physical and learned surrogate.

A complexity ladder allows CX to start with interpretable models and increase fidelity only when validation or research questions demand it.

### Layer D — Motor control and behavioural context

Represent how the organism selects and controls vocal gestures. Candidate approaches include fixed programmes, coupled oscillators, feedback control, predictive control, adaptive control, reinforcement learning and distributed control.

Control should be conditioned by state and context where evidence or the model hypothesis warrants it: locomotion, feeding, social interaction, threat, fatigue, development or environmental change.

### Layer E — Propagation and acoustic ecology

Simulate how the signal travels through the environment. This layer should expose the channel's transfer characteristics, noise, geometry, boundary conditions and time variation.

### Layer F — Sensory reception and perception

Represent what a receiver can detect and discriminate. Begin with measurable sensitivity and masking models; introduce more elaborate sensory or neural models only where they answer a specific question.

### Layer G — Learning, interaction and communication

Use controlled receiver responses to test whether signal variation predicts or causes behavioural change. This layer should distinguish correlation, discrimination, learned association, functional communication and stronger semantic claims.

**The central design principle:** preserve the causal direction from organism to sound to environment to receiver, while allowing feedback from perception and behaviour to alter subsequent production.

## 8. Validation: how to stop plausible sounds becoming fictional evidence

A simulation can look and sound convincing while being physically impossible. Validation must therefore be organised around independent observables and explicit claims.

### 8.1 Validate the mechanism

Where empirical organisms are available, compare predicted and measured:

- oscillation frequency and stability;
- tissue displacement and phase relationships;
- pressure, flow and energy consumption;
- onset and offset dynamics;
- spectral envelope and nonlinear transitions;
- response to controlled changes in geometry, tension or drive.

### 8.2 Validate the acoustic output

Compare waveforms and perceptually or physically relevant measures, not just one aggregate loss. Possible measures include fundamental frequency trajectories, spectral envelopes, harmonicity, modulation, temporal structure, bandwidth, call duration, sound-pressure level and nonlinear descriptors.

A low waveform error does not guarantee that the mechanism is correct. Multiple mechanisms can generate similar acoustic outputs.

### 8.3 Validate generalisation

Hold out callers, recording devices, locations, environmental conditions and behavioural contexts. Randomly splitting adjacent windows from the same recording can leak caller and background information into both training and test sets, creating overoptimistic performance.

For xenomorphic models, distinguish:
- parameter interpolation within a known model family;
- extrapolation to new geometries or material regimes;
- transfer to a different sound-production mechanism;
- hypothetical worlds for which no empirical ground truth exists.

The last case cannot be validated by comparison to nonexistent observations. It can still be checked for mathematical consistency, conservation constraints, numerical convergence, sensitivity, robustness and compliance with declared physical assumptions.

### 8.4 Validate the receiver and communicative claim

A model of communication requires more than a good classifier. Use controlled playback or simulated interaction to test receiver discrimination and response. Randomise stimuli, control confounds, include negative controls, measure false positives and test whether behavioural changes persist across contexts.

For a claim about signal function, ask whether manipulating the signal while holding other variables fixed changes the predicted receiver behaviour. For a claim about compositional or language-like structure, test generalisation to novel combinations and contexts rather than relying on a model's fluent caption.

## 9. Predictions and research opportunities

The following are reasoned forecasts and proposals, not established findings. Their time horizons are indicative rather than guarantees.

### 9.1 Near term: more useful pretrained representations, but persistent domain shift

**Prediction:** bioacoustic foundation models will become more capable at transfer across taxa, tasks and recording conditions. Their value will increasingly be judged through carefully designed cross-domain benchmarks rather than headline accuracy on familiar datasets.

**Research opportunity:** build CX evaluation suites that hold out species, individuals, environments, sensors and signal mechanisms independently. Test whether a representation captures vocal structure or merely recognises background and recording provenance.

### 9.2 Near term: generative models will become more controllable

**Prediction:** latent audio generators and audio-language systems will gain more explicit control over call structure, duration, modulation and context.

**Research opportunity:** require every controllable dimension to have a declared interpretation. Compare free neural generation with constrained generation from a physical or dynamical model. Test whether a generated call remains reachable by the specified anatomy and energy budget.

### 9.3 Medium term: differentiable hybrid vocal models

**Prediction:** differentiable simulators and learned surrogate models will make it increasingly practical to infer plausible mechanism parameters from acoustic observations.

**Research opportunity:** construct a hybrid model in which a differentiable source–filter or reduced-order physical system is embedded in a learned inference pipeline. Use Bayesian parameter estimation or simulation-based inference to quantify non-identifiability: which internal mechanisms can and cannot be distinguished from sound alone?

The key risk is false certainty. If multiple anatomies produce indistinguishable recordings, the system should return a family of plausible explanations, not one confidently narrated creature.

### 9.4 Medium term: active perception and closed-loop communication experiments

**Prediction:** research will move from static classification toward models that couple sound production, receiver perception and behavioural response.

**Research opportunity:** create virtual organisms that learn to produce signals and virtual receivers that learn to discriminate them. Vary environmental conditions and energetic costs. Ask whether stable signalling conventions emerge, whether they survive noise, and whether receiver feedback changes the producer's repertoire.

Such experiments can investigate the emergence of communication without presuming language.

### 9.5 Medium to long term: acoustic ecology becomes a first-class simulation domain

**Prediction:** more studies will treat propagation, masking, sensory range and spatial context as integral to bioacoustic models rather than post-processing.

**Research opportunity:** develop acoustic environments with configurable atmospheric, aquatic, granular, porous or otherwise unfamiliar media. Study how organisms adapt signal frequency, duration, directionality, repetition and timing to the available channel.

### 9.6 Long term: evolutionary exploration of sound-production mechanisms

**Prediction:** integrated evolutionary and biomechanical models will enable systematic exploration of alternative sound-producing organs and convergent solutions under shared physical constraints.

**Research opportunity:** evolve or optimise morphologies under explicit objectives—communication range, detectability, energetic cost, robustness, secrecy or receiver discrimination—while enforcing material, energetic and actuator constraints. Compare the resulting mechanisms to see whether similar acoustic functions emerge from different anatomies.

This could reveal whether particular sound-production architectures are common consequences of physics, or merely products of terrestrial evolutionary history.

## 10. A proposed CX research programme

A pragmatic programme should proceed from validated terrestrial analogues toward genuinely unfamiliar mechanisms.

| Stage | Research deliverable | Critical test |
|---|---|---|
| 1. Reproduce | Reproduce a published birdsong or mammalian vocal-production model. | Can the implementation reproduce reported outputs and parameter dependencies? |
| 2. Abstract | Create a generic oscillator–resonator model with explicit drive, damping and energy limits. | Does it preserve the intended causal behaviour outside the original species? |
| 3. Diversify | Implement alternative source mechanisms: membrane, coupled oscillators, fluid jet, impact or friction. | Are mechanisms physically specified and numerically stable? |
| 4. Couple | Connect morphology, control, sound production and propagation. | Do changes in anatomy and environment produce predicted changes in output? |
| 5. Receive | Add receiver transfer functions, detection thresholds and masking. | Can receivers discriminate signals under declared conditions? |
| 6. Interact | Couple producers and receivers in closed-loop behavioural experiments. | Do signals cause reproducible changes in receiver behaviour? |
| 7. Explore | Vary anatomy, materials, energy sources and environmental media beyond known species. | Which findings are robust consequences of the model, and which depend on its assumptions? |

### Priority experiment: alternative vocal organs in a shared environment

Construct three organisms with different sound-production mechanisms:

- a tension-controlled vibrating membrane;
- a pressure-driven nonlinear oscillator coupled to a resonant cavity;
- two interacting oscillators whose frequencies and phases can be controlled independently.

Place them in the same simulated medium and give them the same communication objective. Constrain each by energy expenditure, actuator bandwidth, morphology and propagation loss.

Measure:
- attainable frequency and modulation ranges;
- energetic cost per signal;
- robustness under noise and parameter variation;
- signal detectability at different receiver locations;
- receiver discrimination between signals;
- adaptation after a change in environmental conditions.

Then reverse the experiment: hold the desired acoustic task constant while changing the propagation medium. This separates constraints imposed by the source from those imposed by the channel.

The experiment is falsifiable within the model. For example, the hypothesis that a coupled-oscillator organ provides more robust multi-component signals than a single membrane oscillator can be tested across a declared parameter range. The result would be a statement about those model classes and constraints—not proof that such an organism exists.

## 11. Recommendations for CX implementation

The immediate objective should not be a universal alien voice generator. It should be a small, extensible research platform with transparent assumptions.

**Recommended first implementation:**

1. A generic nonlinear oscillator with controllable drive, damping and coupling.
2. A resonator or tract filter with explicit geometry-inspired parameters.
3. A motor-gesture controller that generates parameter trajectories.
4. A simple acoustic propagation layer with attenuation, delay and noise.
5. A receiver model with frequency sensitivity, threshold and temporal integration.
6. A spectrogram and time-series analysis interface.
7. Reproducible experiment records: parameters, seeds, units, model version, evidence class and validation status.

The first model should be computationally inexpensive and interpretable. A full CFD/FSI implementation should be pursued only when a specific hypothesis cannot be addressed by a reduced-order model.

The software catalogue already contains complementary projects for synthesis, bioacoustic analysis, call detection, representation learning and audio-language modelling. CX should integrate their *ideas and data interfaces* before attempting to reproduce every capability. A useful architecture would permit a synthetic call to pass through the same analysis pipeline as a recorded call, with provenance clearly distinguishing simulated from observed audio.

### Research questions worth prioritising

- Which vocal-production mechanisms are physically possible under a given gravity, pressure, medium and material regime?
- How does body size or cavity geometry constrain the signal repertoire?
- Can a non-air-breathing organism produce complex airborne or underwater signals?
- What forms of nonlinear oscillation are stable, controllable and energetically affordable?
- How do receivers adapt when the signal statistics or propagation channel change?
- Can communication emerge between agents that have different sensory bandwidths and different production mechanisms?
- Which acoustic structures are robust across different physical implementations?
- What evidence would distinguish a signal used for communication from a by-product of locomotion, feeding or physiological regulation?

## 12. Conclusions

Contemporary vocalisation research offers a rich set of complementary tools: biomechanical and continuum models for causal sound production; source–filter and dynamical-systems approaches for interpretable synthesis; nonlinear analysis for complex vocal phenomena; signal-processing and neural methods for flexible generation; and machine-learning systems for detection, representation and exploratory interpretation.

The decisive frontier is not simply generating more realistic animal sounds. It is connecting **mechanism, control, environment, perception and behaviour** in models whose claims can be tested.

For computational xenobiology, this is an unusually promising domain. Vocalisation provides a concrete bridge between morphology, physics, information, cognition and ecology. By varying the anatomy and medium while preserving explicit physical constraints, CX can explore how unfamiliar organisms might produce signals, how those signals travel, and what kinds of receivers could make use of them.

The guiding principle is simple:

> Do not ask only what an unfamiliar organism might sound like. Ask what physical system could produce that sound, what it would cost, how it would travel, who could perceive it, and what would change as a result.

---

## References and further reading

### Vocal production and biomechanical modelling

1. **Biomechanical Models to Represent Vocal Physiology: A Systematic Review.** *Journal of Voice*, 37(3), 2023, 465.e1–465.e18. [https://doi.org/10.1016/j.jvoice.2021.02.014](https://doi.org/10.1016/j.jvoice.2021.02.014). A systematic review and taxonomy of source, filter, source–filter interaction and airflow–source interaction models.
2. **High-fidelity continuum modeling predicts avian voiced sound production.** *PNAS* (2020). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7060737/). Experimental comparison of a continuum model with avian vocal-production measurements.
3. Thomson, S. L. (2024). **Synthetic, self-oscillating vocal fold models for voice production research.** *Journal of the Acoustical Society of America*, 156(2), 1283–1308. [https://doi.org/10.1121/10.0028267](https://doi.org/10.1121/10.0028267). Review of synthetic self-oscillating models and their experimental use.

### Animal acoustics, source–filter theory and nonlinear phenomena

4. Fitch, W. T., Anikin, A., Pisanski, K., Valente, D., Reby, D. and colleagues (2025). **Formant analysis of vertebrate vocalizations: achievements, pitfalls, and promises.** *BMC Biology*, 23, 92. [https://doi.org/10.1186/s12915-025-02188-w](https://doi.org/10.1186/s12915-025-02188-w). Critical review of source–filter theory and formant analysis in non-human vocalisations.
5. **How to analyse and manipulate nonlinear phenomena in voice recordings.** (2025). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11966163/). Practical review of nonlinear vocal phenomena, acoustic descriptors, visualisation and controlled signal manipulation.
6. **Nonlinear phenomena in vertebrate vocalizations: mechanisms and communicative functions.** (2025). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11966157/). Special-issue overview spanning production mechanisms, function, pathology and development.

### Vocal control and synthesis

7. **Neurally driven synthesis of learned, complex vocalizations.** (2021). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8375361/). Demonstrates synthesis of birdsong by mapping premotor neural activity to a generative biomechanical model.
8. **Synthetic Birdsongs as a Tool to Induce, and Listen to, Replay Activity in Sleeping Birds.** (2021). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8287859/). Reviews low-dimensional dynamical models and synthetic stimuli for investigating song-related neural activity.
9. **Toward a Computational Neuroethology of Vocal Communication: From Bioacoustics to Neurophysiology, Emerging Tools and Future Directions.** (2022). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8721140/). Connects vocal synthesis, representations, physiology and behaviour; particularly relevant to the requirement that synthesis be interpretable and biologically grounded.

### Machine learning and bioacoustics

10. Cauzinille, J., Favre, B., Marxer, R. and Rey, A. (2024). **Applying machine learning to primate bioacoustics: Review and perspectives.** *American Journal of Primatology*, 86(10), e23666. [https://doi.org/10.1002/ajp.23666](https://doi.org/10.1002/ajp.23666). Review of supervised, deep and self-supervised methods, passive acoustic monitoring and data challenges.
11. Robinson, D., Miron, M., Hagiwara, M. and Pietquin, O. (2024). **NatureLM-audio: an Audio-Language Foundation Model for Bioacoustics.** [arXiv:2411.07186](https://arxiv.org/abs/2411.07186). Audio-language modelling and zero-shot bioacoustic tasks.
12. **Foundation models for bioacoustics – A comparative review.** *Ecological Informatics* (2026), 96, 103765. [https://doi.org/10.1016/j.ecoinf.2026.103765](https://doi.org/10.1016/j.ecoinf.2026.103765). Comparative evaluation of pretrained bioacoustic models and transfer strategies on BEANS and BirdSet. Its reported rankings are benchmark- and protocol-specific, not universal model rankings.

### Research software

- [WaveSongs](https://github.com/wavesongs/wavesongs) — motor-gesture-based birdsong modelling and synthesis.
- [scikit-maad](https://github.com/scikit-maad/scikit-maad) — quantitative ecoacoustic analysis.
- [OpenSoundscape](https://github.com/kitzeslab/opensoundscape) — bioacoustic detection, classification and localisation.
- [Animal Sounds](https://github.com/UtrechtUniversity/animal-sounds) — chimpanzee vocalisation classification.
- [AVEX](https://github.com/earthspecies/avex) — pretrained animal-vocalisation representations.
- [NatureLM-audio](https://github.com/earthspecies/NatureLM-audio) — audio-language modelling for bioacoustics.
- [BirdNET-Analyzer](https://github.com/birdnet-team/BirdNET-Analyzer) — scalable acoustic detection and review.
- [DeepSqueak](https://github.com/DrCoffey/DeepSqueak) — ultrasonic rodent vocalisation analysis.
