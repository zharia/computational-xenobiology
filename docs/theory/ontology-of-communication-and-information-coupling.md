# Ontology of communication and information coupling

**Status:** Proposed domain module v0.1. **Maturity:** conceptual specification integrated with the CX biological-organisation interchange vocabulary; not yet externally reviewed or empirically validated as a universal account of communication.

## 1. Purpose and scope

This module extends the [ontology of computationally realised biological organisation](ontology-of-computational-biological-organisation.md). It formalises communication as an organised, potentially adaptive process linking source systems, signals, channels, receiver systems and task-relevant consequences.

Its purpose is not to define communication by reference to speech, nervous systems, radio, neurons or any terrestrial sensory modality. A computational organism may communicate through graph rewrites, state transitions, shared memory protocols, field perturbations or mechanisms not yet represented in terrestrial biology. A physical organism may communicate through chemical, mechanical, acoustic, electrical, photonic, magnetic or hybrid mechanisms. The abstract roles may be comparable while the mechanisms and constraints remain different.

The ontology distinguishes:
- information-bearing variation from a communication process;
- transmission from reception;
- reception from transduction;
- transduction from decoding;
- decoding from functional interpretation;
- one-way signalling from reciprocal coupling;
- reciprocal coupling from distributed processing;
- statistical dependence from causal influence;
- task performance from shared meaning, agency or consciousness.

No universal life criterion, semantic theory or cognitive architecture is imposed.

## 2. Core communication entities

The following types extend the parent ontology. They are conceptual roles, not mandatory software classes or physical structures.

| Type | Definition | Do not assume |
|---|---|---|
| `Signal` | A source-dependent, potentially distinguishable pattern or perturbation available to propagate | A discrete message, symbol, waveform or intentional utterance |
| `Channel` | A specified propagation relation or medium connecting signal production and reception under declared conditions | A physical wire, spatial path or fixed medium |
| `Encoding` | A mapping from source states/features into signal patterns or perturbations | A conscious code or shared symbolic language |
| `Transduction` | Conversion of received variation into receiver-accessible states or dynamics | Neural receptors, one-to-one conversion or lossless conversion |
| `Representation` | A receiver-accessible state or structure that carries distinctions relevant to inference or action | A proposition, linguistic symbol or representation identical to the sender's |
| `Decoder` | A process or mechanism mapping receiver-accessible patterns into inferred distinctions or hypotheses | A fixed decoder or a human-like cognitive module |
| `Interpretation` | The receiver's use of decoded distinctions for a declared task, regulation, prediction or action | Shared meaning, consciousness or correct inference |
| `CommunicationProcess` | A temporally and causally scoped source-to-receiver process involving some or all stages below | Completion of every stage or successful communication |
| `CapacityMeasure` | A measure attached to a specified channel, transduction or interpretation boundary | A universal scalar called bandwidth |
| `FeedbackLoop` | A closed causal cycle in which receiver-side changes can alter later source-side or channel activity | Symmetry, stability or collective cognition |
| `Task` | A declared outcome, decision, regulation or behaviour against which functional use is assessed | A fixed optimisation objective |

The same entity may occupy multiple roles in different models. Source and receiver are relational roles for a particular communication event, not intrinsic ontological species.

## 3. The communication chain

A complete model should identify the applicable stages and may omit stages only with an explicit explanation:

1. **Source state:** a source system has a state, feature or process that may influence another system.
2. **Encoding:** a source-side mapping selects or transforms aspects of that state into a signal.
3. **Emission:** a signal or perturbation is produced or made available to a channel.
4. **Propagation:** the signal interacts with a channel, medium, environment, boundaries, other signals and noise.
5. **Reception:** a receiver is exposed to or detects some aspect of the propagated signal.
6. **Transduction:** the received variation is converted into receiver-accessible states or dynamics.
7. **Decoding:** the receiver maps those states to inferred distinctions, estimates or hypotheses.
8. **Interpretation and use:** the receiver uses the distinctions in a declared task, regulation, prediction or action.
9. **Response and feedback:** receiver activity may alter the source, channel or future communication conditions.
10. **Learning and evolution:** source, channel and receiver mappings may change through within-lifetime adaptation, development, ecological interaction or lineage-level evolution.

The chain is compositional but need not be a simple linear pipeline. Stages may be distributed, recurrent, parallel, multiplexed, many-to-many or absent. A shared substrate may implement multiple stages; one stage may be spread across several components.

A useful abstract composition is:

\[
X_S \xrightarrow{E} X_{sig} \xrightarrow{P_{ch}} X_{rec}
\xrightarrow{T} X_{int} \xrightarrow{D} X_{dec}
\xrightarrow{I_\tau} A_R
\]

where source state space \(X_S\), signal space \(X_{sig}\), received variation \(X_{rec}\), transduced state \(X_{int}\), decoded distinction \(X_{dec}\), and receiver action or task state \(A_R\) are model-defined. \(E\), \(P_{ch}\), \(T\), \(D\) and \(I_\tau\) denote encoding, propagation, transduction, decoding and task-relative interpretation. They may be deterministic maps, stochastic kernels, differential operators, graph transformations, rewrite relations or hybrid processes. This notation is a compositional scaffold, not a claim that all communication has these exact mathematical spaces.

## 4. Communication is not mere correlation

A candidate communication claim requires a source-dependent signal pathway that causally influences a receiver-side state or process. Correlation or mutual information may identify dependence, but cannot alone distinguish direct signalling from:
- a shared environmental cause;
- common input or common stimulus;
- synchronised dynamics;
- behavioural feedback through an unmeasured route;
- leakage or measurement artefact;
- selection effects or conditioning on a collider;
- an observer or experimenter cue.

Where meaningful, specify source variable \(S\), receiver variable \(R\), measured context/confounders \(C\), and intervention or perturbation protocol. Conditional mutual information,

\[
I(S;R\mid C),
\]

can quantify residual statistical dependence under the chosen variables and estimator. It is not, by itself, proof of a communication mechanism, causal direction, semantic content or consciousness.

Causal support may require controlled interventions on source states or signal pathways, direct measurement of intermediate stages, ablation, timing analysis and exclusion of alternative routes. In an intervention-capable model, compare receiver outcomes under controlled changes to the source or channel, for example \(P(R\mid do(S=s))\), while stating the causal assumptions. For observational systems, state the limits of identification.

**Communication criterion:** a model may classify a process as communication when (a) a source-dependent variation is generated or selected, (b) a pathway/channel makes that variation available to a receiver, and (c) the variation causally changes receiver-accessible state or transition possibilities. A stronger claim of *functional communication* additionally requires evidence that the receiver uses the resulting distinction in a specified task or organisational process. Intentional signalling is a still stronger, optional claim and must not be inferred from the basic criterion.

## 5. Three non-equivalent capacities

CX must not compress communication into a single bits-per-second figure. At minimum, distinguish three measurement boundaries.

### 5.1 Physical or channel capacity

Channel capacity concerns the maximum information rate supported by a specified channel model under declared constraints. For a discrete memoryless channel, a familiar expression is:

\[
C_{ch}=\max_{p(x)} I(X;Y)
\]

in bits per channel use, with conversion to bits per second requiring an explicit use rate and time definition. For continuous, stateful, nonlinear or non-stationary channels, the relevant capacity definition and constraints must be stated.

The channel model must declare its input/output variables, bandwidth or transition opportunities, geometry or topology where relevant, power/resource constraints, noise, interference, delay, boundary conditions and environmental state. In a computationally native world these may be model-native quantities rather than physical units.

### 5.2 Transduction capacity

Transduction capacity concerns the rate and fidelity with which the receiver's transduction machinery detects, discriminates and converts channel variation into receiver-accessible internal states.

It depends on sensitivity, selectivity, dynamic range, adaptation, kinetics, saturation, cross-talk, noise, resource cost and the receiver's own state. It is not necessarily a Shannon capacity and may be better reported as a rate–distortion, detection, confusion, latency or information-transfer profile across the transduction boundary.

### 5.3 Functional interpretive capacity

Functional interpretive capacity concerns the rate, reliability and task-relevant value with which the receiver identifies, integrates and uses distinctions. It depends on learned mappings, internal architecture, memory, attention or their non-terrestrial analogues, task demands, prior state and error costs.

It should be operationalised against a declared task, for example through decision accuracy, expected loss, calibration, response latency, control performance or task-relevant information. It is not a universal cognitive throughput limit.

### 5.4 Reporting rule

These capacities are measured at different boundaries and may have different units. They are not automatically directly comparable, multiplicative or ordered in every architecture. A model may find that channel capacity is high while transduction is poor, or that transduction is rich while task-level use is narrow. Report each measure, estimator, operational boundary, observation window, uncertainty and task separately.

Raw bit rate is not necessarily selected for. Evolution may favour reliable task-relevant information per unit of energy, material, time, risk, developmental complexity or exposure to adversaries.

## 6. Adaptive calibration and representational incompatibility

Source and receiver need not begin with matching internal representations. Let \(Z_S\) and \(Z_R\) be source and receiver representational spaces. A learned or adaptive mapping

\[
\Phi_{S\rightarrow R}: Z_S \rightarrow Z_R
\]

may be partial, noisy, context-dependent, non-invertible, time-varying or many-to-many. It need not preserve the sender's representational geometry or subjective structure. Its success is measured by receiver-side prediction, discrimination or task performance under declared conditions.

Calibration may be:
- pre-established by shared development or common environmental exposure;
- learned independently by the receiver;
- negotiated through interaction;
- jointly co-adapted by source and receiver;
- partner-specific and context-dependent;
- continually updated to track drift or changing channel conditions.

A credible model should consider misalignment, ambiguity, drift, negative transfer, adversarial inputs, false confidence and catastrophic misinterpretation. It should distinguish fixed-code, sender-adapted, receiver-adapted and jointly co-adapted regimes where applicable.

Successful calibration does not establish that source and receiver share concepts, experiences or meanings. It establishes a reliable mapping for the measured distinctions and tasks.

## 7. Reciprocal coupling and distributed processing

One-way communication changes a receiver. Reciprocal coupling exists when the receiver's response can alter later source or channel dynamics, closing a causal loop. A minimal discrete-time description may be:

\[
s_{t+1}=F_S(s_t,r_t,e_t), \qquad
r_{t+1}=F_R(r_t,\mathcal{C}(s_t),e_t)
\]

where \(s_t\) and \(r_t\) are source and receiver states, \(e_t\) is environmental context, and \(\mathcal{C}\) represents the relevant communication pathway. This is only a scaffold; asynchronous, continuous-time, multi-party and event-driven systems require suitable alternatives.

Distinguish:
- **H1 — Extended sensing:** a receiver detects information about another system while remaining independently organised.
- **H2 — Adaptive representational coupling:** source and receiver mappings co-adapt so that source-side patterns become reliably interpretable by the receiver.
- **H3 — Reciprocal distributed processing:** coupled systems alter one another's ongoing computation in a closed loop and jointly contribute to a task or system-level capability.

H1 does not entail H2; H2 does not entail H3. Evidence for H3 requires operational measures of joint contribution, counterfactual dependence on the coupling, and comparison against independent systems responding to shared inputs. Synchrony, correlation, cooperation or high information rate alone is insufficient.

Distributed processing does not automatically imply a new organism, unified agent, shared cognition, consciousness or loss of individual identity. Those are separate hypotheses requiring separate criteria.

## 8. Environmental and substrate neutrality

The channel is part of the communication system. A model must specify the environmental and substrate properties that materially affect propagation and reception. These may include medium composition, phase, geometry, topology, conductivity, permittivity, density, viscosity, elasticity, refractive properties, background fields, chemical gradients, noise, interference, delay, resource availability and boundary conditions.

Do not impose a terrestrial channel family on a computational world. A graph-rewrite channel may have graph topology and rewrite contention; a shared-state channel may have access-control and update-order semantics; a cellular automaton may have neighbourhood and transition constraints. These are not physical electromagnetic or chemical properties unless a mapping is explicitly supplied.

Conversely, do not remove physical constraints from a model claiming a physical signal. Use appropriate field, transport, reaction, mechanical or other governing equations, preserve dimensional consistency and state uncertainty. Distinguish world-internal limits from algorithmic, implementation, hardware and host-physics limits.

## 9. Formal vocabulary and typed relations

The machine-readable vocabulary extends the parent biological-organisation vocabulary with stable identifiers for communication, signal, encoding, channel, transduction, decoding, functional interpretation, three capacity measures, adaptive calibration, reciprocal coupling and distributed processing.

Candidate relations include:
- \(encodes: (System\cup Component\cup Process)\times(Signal\cup Encoding)\);
- \(emits: (System\cup Component\cup Process)\times Signal\);
- \(propagatesThrough: Signal\times Channel\);
- \(receivedBy: Signal\times(System\cup Component\cup Process)\);
- \(transduces: Transduction\times(Signal\cup Channel)\);
- \(changesStateOf: (Transduction\cup Signal)\times(System\cup Component)\);
- \(decodes: (System\cup Component\cup Process)\times(Signal\cup Representation)\);
- \(interprets: (System\cup Component\cup Process)\times(Representation\cup InformationStructure)\);
- \(usesFor: (System\cup Component\cup Process)\times(Task\cup Process\cup State)\);
- \(calibratesWith: (System\cup Component)\times(System\cup Component)\);
- \(feedsBackTo: (System\cup Component\cup Process)\times(System\cup Component\cup Process)\);
- \(hasCapacityMeasure: (Channel\cup Transduction\cup Decoder\cup Interpretation)\times CapacityMeasure\);
- \(couplesWith: (System\cup Component\cup Collective)\times(System\cup Component\cup Collective)\).

These are minimal binary projections for interchange and validation. Richer cases may require n-ary event records with participants, roles, temporal intervals, conditions, directionality, confidence and provenance. A binary edge must not erase those semantics; use an explicit event or context entity when needed.

## 10. Required model declaration

A communication model should declare, where applicable:

1. source and receiver identities, roles and state variables;
2. signal variables and the encoding/emission mechanism;
3. channel and environmental dynamics, boundary conditions and resource constraints;
4. reception and transduction mechanisms;
5. decoder and interpretation mappings;
6. the task or organisational outcome used to assess functional value;
7. physical channel, transduction and functional interpretive capacity measures separately;
8. noise, interference, latency, loss, uncertainty and alternative causal pathways;
9. calibration, learning, drift and partner specificity;
10. whether interaction is one-way, reciprocal or distributed;
11. the evidence class of each claim: defined by model, observed in run, inferred, hypothesised, not represented or unresolved;
12. the distinction between world, formal model, implementation and execution substrate.

A missing stage is not automatically a defect. It must be marked as not represented, unresolved or outside scope rather than silently assumed.

## 11. Boundary and counterexample tests

A communication ontology should survive at least these distinctions:

- Two systems synchronise because of a shared clock but do not signal to one another: synchrony is not communication.
- A receiver detects an environmental cue emitted by another system but does not use it: reception without demonstrated functional interpretation.
- A signal propagates successfully but the receiver cannot transduce it: channel transmission without reception at the relevant internal boundary.
- A receiver transduces a signal but cannot decode it: detection without successful decoding.
- A receiver decodes a pattern but it has no demonstrated task consequence: decoding without established functional use.
- Two systems use a fixed shared code: communication without adaptive calibration.
- Two systems learn a partner-specific code: adaptive calibration without requiring identical internal representations.
- Two systems exchange signals in one direction only: communication without reciprocal coupling.
- Two systems close a feedback loop but each contributes no indispensable capability: reciprocal coupling without demonstrated distributed processing.
- A receiver's response tracks a common environmental driver: apparent source-receiver dependence without identified source-to-receiver communication.
- A graph-rewrite process sends a structured token through rule-mediated transformations: candidate computationally native communication without a physical carrier.
- A biological signal is high-bandwidth at the channel boundary but heavily filtered by receptor kinetics and task demands: high channel capacity without equivalent interpretive capacity.

## 12. Relationship to CX-COM and maturity

The [CX-COM research programme](../research/xenomorphic-communication-and-information-coupling.md) remains the environment-centred research specification and experimental programme. This ontology provides its reusable conceptual vocabulary. The [critical review of neural communication and direct coupling](../library/neural-communication-and-direct-coupling.md) remains a terrestrial comparative case study, not a universal communication template.

This module does not validate any speculative communication organ, direct neural transfer, shared subjective experience or collective consciousness. It formalises the distinctions needed to design models and tests that could support or reject such claims.

Next validation should add communication-specific interchange fixtures on at least two materially different substrates, test relation signatures and stage omission semantics, and externally review the distinction between causal communication, functional use and semantic interpretation.
