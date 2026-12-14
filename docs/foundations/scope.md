# Scope and disciplinary boundaries

**Status: Proposed scope standard v0.1.** Read this page together with the [CX mandate](mandate.md), which defines the field's governing purpose.

This document exists to prevent disciplinary drift. It specifies what constitutes central CX research, what may support it, and what remains outside the field.

## The inclusion rule

A research activity is within the central scope of CX only when its primary contribution does at least one of the following:

1. **Constructs** a scientifically constrained xenomorphic environment.
2. **Characterises** the physical, chemical, environmental or organisational conditions of such an environment.
3. **Explores** its dynamics through simulation, computational experimentation or systematic search.
4. **Investigates** phenomena, transitions, structures or systems arising within it.
5. **Develops or validates** methods, models, data or instruments whose principal purpose is to enable one of the preceding activities.

The environment must be more than a decorative setting or incidental dataset. It must be a substantive part of the scientific question and model.

## Core research domains

### 1. Xenomorphic world and environment construction

- Planetary, exoplanetary, satellite, oceanic, subsurface, atmospheric and other environmental models, including Earth-analogue worlds where inaccessibility or unfamiliar context makes them scientifically valuable.
- Reconstructed past environments and scientifically bounded future or counterfactual environments.
- Environmental composition, structure, boundary conditions, energy sources and material reservoirs.
- Environments with unfamiliar combinations of temperature, pressure, radiation, gravity, chemistry, solvents, phases or resource gradients.
- Multi-scale world models where interactions between environmental subsystems materially affect the research question.

### 2. Environmental and geochemical dynamics

- Climate, atmospheric, oceanic, geological and geophysical processes as components of integrated environments.
- Geochemical cycles, mineral interactions, phase transitions, transport and reaction networks.
- Energy and matter flows, gradients, disequilibria and environmental stability.
- Coupled abiotic systems and the emergence of complex environmental behaviour.

### 3. Possible life and ecological systems

- Origins-of-life questions where situated within a modelled environment.
- Alternative biochemistries and molecular architectures under declared environmental conditions.
- Possible metabolisms, heredity, replication, adaptation and evolutionary dynamics.
- Ecological interactions, coexistence, competition, symbiosis and ecosystem dynamics.
- Abiotic/biotic coupling and the environmental conditions for emergence, persistence or extinction.

Life-related work is a major application domain, not a compulsory feature of every CX model.

### 4. Computational exploration and virtual experimentation

- Mechanistic, numerical, statistical and hybrid environmental simulation.
- Parameter-space exploration, sensitivity analysis, uncertainty quantification and optimisation.
- Scenario construction, ensemble experiments, model comparison and surrogate models.
- AI-assisted hypothesis generation, search, model construction and analysis where outputs remain scientifically accountable.
- Virtual instruments, observables and experimental designs for investigating modelled worlds.

### 5. Scientific infrastructure for possible worlds

- Environment and process ontologies, model contracts and interoperable interfaces.
- Provenance, data standards, reproducible experiments and validation frameworks.
- Coupling methods for physical, chemical, geological, biological and ecological models.
- Benchmarks and reference environments used to compare model fidelity and exploratory capability.

Infrastructure belongs to CX when its design is driven by the scientific requirements of xenomorphic environment construction and exploration. Generic infrastructure does not become CX merely by being hosted in this repository.

## Supporting disciplines and methods

The following may be essential sources of theory, data or methods, but are not independently CX research merely by being used:

- physics, chemistry, thermodynamics and statistical mechanics;
- planetary science, astronomy, geology, oceanography and atmospheric science;
- biology, biochemistry, ecology, evolutionary theory and origins-of-life research;
- computational science, numerical analysis, high-performance computing and scientific visualisation;
- machine learning, artificial intelligence, optimisation and statistical inference;
- mathematics, information theory, systems science and network theory.

CX integrates these disciplines around its own research object: realistic xenomorphic environments.

## Explicit exclusions

The following are outside the central scope unless they are materially integrated into a qualifying CX environment study:

| Activity | Why it is outside central CX |
|---|---|
| General AI or machine-learning research | AI is an instrument, not the field's subject. |
| Generic software engineering, cloud infrastructure or GPU optimisation | Engineering alone does not investigate xenomorphic environments. |
| Conventional computational biology on familiar terrestrial organisms | It studies known biological systems without a substantive xenomorphic environment question. |
| Routine medical, agricultural or industrial biotechnology | These have their own research objectives and are not made CX by computational methods. |
| Synthetic biology or laboratory construction of organisms as an end in itself | Physical construction is not the defining purpose of CX; it may validate a prediction arising from CX. |
| Artificial-life systems with no defensible environmental or physical constraints | Life-like computation alone does not meet the environmental realism mandate. |
| Standalone origins-of-life chemistry | It belongs centrally only when the environmental context is a substantive modelled object of investigation. |
| General astronomy, planetary cataloguing or remote sensing | Observation and data collection support CX, but do not alone constitute xenomorphic environment construction or exploration. |
| Pure speculative fiction, aesthetic worldbuilding or game-world design | Narrative or visual plausibility is not scientific model realism. |
| Arbitrary rule systems or unconstrained alternate physics | These may be useful thought experiments, but are not core CX unless framed as explicitly bounded theoretical investigations with defensible scientific questions. |
| Generic philosophical speculation about possible worlds | Philosophy may clarify concepts, but speculation without modelled environments or testable inquiry is not central CX. |

Exclusion from central CX does not imply that an activity is unimportant or scientifically invalid. It means that it belongs to another discipline or serves as a supporting capability.

## Treatment of hypothetical physics

CX may investigate environments with unusual parameter values, boundary conditions, phases, materials or regimes while retaining established physical laws. This is a central and productive form of xenomorphic exploration.

A study that alters fundamental laws or mathematical structures is more speculative. It may be retained as an explicitly labelled exploratory extension when it asks a rigorous question about consequences, consistency or observability. It must not be presented as an empirically grounded realistic environment unless the altered assumptions have independent justification.

## Environment classes and evidential labels

Every environment record must identify which class it represents:

1. **Observed or empirically anchored:** grounded in measurements of a real environment, even if the model extends beyond direct observations.
2. **Reconstructed:** inferred from historical, geological, astronomical or other indirect evidence.
3. **Physically plausible extrapolation:** not yet observed, but constructed using established physical principles and declared parameter ranges.
4. **Constrained hypothetical:** a deliberately hypothetical environment whose assumptions are explicit and whose internal and physical implications can be assessed.
5. **Speculative theoretical sandbox:** explores assumptions beyond currently established physical grounding; clearly separated from empirically anchored and physically plausible work.

These classes are not a simple quality ranking. Each model must state its evidence, assumptions, uncertainties and intended inferential reach.

## Boundary test for proposed work

Before accepting a project as central CX, ask:

- What is the xenomorphic environment being represented?
- In what consequential respects does it differ from familiar environments?
- What scientific question requires this environment to be modelled?
- Which physical, chemical or other constraints govern it?
- What will be explored or learned from the model?
- How will results be distinguished from artefacts of assumptions, algorithms or numerical methods?
- What is the project's principal contribution to CX rather than to a supporting discipline?

If these questions cannot be answered, the work should not be classified as central CX. It may be retained as background research, a supporting tool or an explicitly speculative proposal.

## Scope-change control

The mandate and scope are disciplinary controls, not marketing language. A proposal to add a new research domain must:

1. identify the xenomorphic-environment research need it serves;
2. demonstrate that it is not merely a neighbouring discipline being relabelled;
3. state its scientific contribution and boundary with existing domains;
4. identify implications for the mandate, taxonomy and research programmes;
5. receive a recorded scientific decision before becoming a core domain.

The mandate may evolve, but it must not expand by accumulation of unrelated technologies or interests.
