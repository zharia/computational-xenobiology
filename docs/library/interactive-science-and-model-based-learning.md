# Interactive science and model-based learning

**Source type:** Educational platform and practice exemplar, supported by a separately cited research literature  
**Primary exemplar:** [PEEBEDU](https://peebedu.com/)  
**Assessment status:** Initial desk review; individual interactives and the platform's pedagogical claims have not been independently evaluated.

## Why this belongs in the CX library

PEEBEDU demonstrates a useful way to make scientific ideas explorable through interactive simulations, virtual laboratories, games and supporting learning materials. Its strongest relevance to Computational Xenobiology is not its subject coverage or educational branding. It is the design proposition that a model should be something a person can interrogate: change conditions, observe consequences, compare outcomes and think about what the representation does—and does not—show.

This is compatible with CX's aim to make unfamiliar computational worlds investigable. It suggests that a simulation should not merely look alive or scientifically impressive. It should expose meaningful relationships in a way that invites questions.

PEEBEDU describes its approach through engagement, evidence-informed practice, accessibility, interactive learning and explicit evaluation of model strengths and limitations. Its aquarium example connects population dynamics, food webs, predator–prey relationships, nutrient cycling and environmental conditions, and provides different supporting materials for different learner levels. These are useful design patterns, not evidence that every PEEBEDU activity has been independently validated.

## Principles worth adopting

### 1. Interaction should reveal causal structure

A control is useful when it changes a meaningful model variable and the resulting behaviour can be observed. Controls should not be decorative sliders attached to arbitrary visual effects.

For CX, prefer interventions such as changing gravity, viscosity, temperature, resource availability or organism morphology where the model actually represents the relevant relationship. The interface should make it possible to distinguish the intervention from the response.

### 2. Move from observation to investigation

A strong interactive sequence can invite the visitor to:

1. Observe a baseline system.
2. Change one condition.
3. Predict what may happen.
4. Run or advance the model.
5. Compare the outcome with the prediction or baseline.
6. Consider why the result occurred.

This is a design pattern, not a mandatory lesson script. CX explorations may be open-ended and research-oriented rather than classroom exercises.

### 3. Make relationships visible

The PEEBEDU aquarium description foregrounds interactions among populations, food webs, nutrients and environmental conditions. The transferable lesson is to show relationships and feedback, not merely display a collection of entities.

For CX, this favours coupled systems: organisms and their environments should affect one another where the underlying model supports that coupling. A creature moving through a current is less informative than a creature whose propulsion, wake and energetic cost alter its subsequent movement and local environment.

### 4. Treat the model as an object of scrutiny

A model is not the phenomenon itself. Users should be able to discover its purpose, assumptions, scope and limitations. PEEBEDU explicitly encourages model evaluation and describes providing evaluation forms alongside interactives.

CX should make this principle more rigorous: identify the represented system, included mechanisms, omitted processes, boundary conditions, parameter ranges, numerical method, evidence class and validation status. The level of detail can be layered so that the public experience remains inviting while deeper model notes remain available.

### 5. Scaffold complexity without concealing it

PEEBEDU's range of interactives and audience-specific supporting materials suggests a useful progression from accessible exploration to more demanding investigation.

For CX, this can mean:
- **First encounter:** a clear scene and one meaningful interaction.
- **Guided exploration:** a small number of interpretable controls and prompts.
- **Model inspection:** assumptions, variables, mechanisms and limitations.
- **Research mode:** parameter sweeps, data export, diagnostics, provenance and reproducibility.

These are proposed CX interface layers, not a claim that PEEBEDU uses this exact structure.

### 6. Accessibility is part of scientific usability

A simulation that only works for a narrow device, input method or sensory modality limits who can investigate it. CX should consider responsive layouts, keyboard access, readable contrast, reduced-motion preferences, clear labels and non-colour-only distinctions as part of the instrument's design—not as late-stage decoration.

### 7. Close the loop between interaction and evidence

Where appropriate, an interactive should preserve experimental conditions and make outcomes comparable. A reset should restore a known baseline; repeated runs should be interpretable; and any displayed result should be traceable to the model state and its assumptions.

For research-grade CX work, this implies recording parameter values, model version, initial conditions, random seeds where applicable, and relevant solver settings. A polished animation without such provenance remains a demonstration, not a reproducible experiment.

## Implications for current CX work

The Locomotion Laboratory already has intuitive controls, reset behaviour and short explanations. The next design improvements should be chosen against the principles above:

- Let visitors compare baseline and altered conditions, rather than only manipulate a single running scene.
- Make organism–environment coupling perceptible through consequences, not merely additional visual effects.
- Add concise, optional explanations of what a control changes and what the scene demonstrates.
- Offer a deeper model note for each demonstration: purpose, mechanism, assumptions, omissions and evidence class.
- Keep research instrumentation separate from the public-facing experience.

The current locomotion sketches remain simplified illustrations. Their interactivity should not imply that their dynamics have been empirically validated.

## Critical appraisal and limits

PEEBEDU is a useful design exemplar, not a substitute for primary research in scientific modelling, learning science, interface design or simulation validation.

Its About page lists research on interactive teaching and model-based learning, but a platform's summary of a paper is not the paper itself. CX should cite and assess the underlying publications directly. In particular:

- Wilson et al. (2020) discuss model-based instruction as a way to develop scientific and systems thinking, and emphasise goals, scaffolding and feedback.
- Chittleborough and Treagust (2009) highlight that learners may misunderstand the purpose, role and limitations of scientific models.
- Neither publication establishes that any particular interactive website, including PEEBEDU, produces a specified learning gain in every context.
- PEEBEDU refers to a model-evaluation framework based on “MAPP” criteria, but the public page reviewed does not expand the acronym or provide enough detail to reproduce that framework. CX should not adopt or cite an assumed expansion.

The public Research Hub page was marked “Coming Soon” during this review. This assessment therefore draws on the site's public About page and interactive catalogue, not on a comprehensive PEEBEDU research programme.

## Sources

### Platform exemplar

- PEEBEDU. [About Peebedu](https://peebedu.com/about/). Describes its stated principles, interactive learning approach, model evaluation and listed references. Accessed 15 December 2026.
- PEEBEDU. [Aquarium Simulator](https://peebedu.com/interactive/aquarium-simulator/). Example of an ecosystem interactive framed around population dynamics, food webs, predator–prey relationships, nutrient cycling and environmental conditions. Accessed 15 December 2026.
- PEEBEDU. [Interactive catalogue](https://peebedu.com/). Illustrates the breadth of simulation, virtual-lab, game, quiz and 3D formats. Accessed 15 December 2026.
- PEEBEDU. [Research Hub](https://peebedu.com/research/). Marked “Coming Soon” at the time of review. Accessed 15 December 2026.

### Research cited by the platform and independently located

- Wilson, K. J., Long, T. M., Momsen, J. L., & Bray Speth, E. (2020). [Modeling in the Classroom: Making Relationships and Systems Visible](https://doi.org/10.1187/cbe.19-11-0255). *CBE—Life Sciences Education*, 19(1), fe1. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8697646/).
- Chittleborough, G. D., & Treagust, D. F. (2009). [Why Models are Advantageous to Learning Science](https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0187-893X2009000100001). *Educación Química*, 20(1), 12–17. DOI: [10.1016/S0187-893X(18)30003-X](https://doi.org/10.1016/S0187-893X(18)30003-X).
- O'Loughlin, V. D., & Griffith, L. M. (2020). [Assessing the Effects of Using Interactive Learning Activities in a Large Science Class](https://celt.miamioh.edu/index.php/JECT/article/view/797). *Journal of Effective Teaching in Higher Education*.
- El-Hmoud, B., & Al-Adwan, A. (2021). Science Learning Through Interactive Teaching Method: An Experimental Study. *International Journal of Information and Education Technology*, 11(3), 127–132.
- Hassane, I. A., & Larabi, A. (2022). The Effectiveness of Using Interactive Simulations in the Teaching and Learning of Science. *Journal of Educational and Social Research*, 12(1), 265–275. [Full text](https://files.eric.ed.gov/fulltext/EJ1331043.pdf).

**Review note:** The last three references are listed by PEEBEDU. They are included here as leads for subsequent critical review, not as independently assessed evidence. Bibliographic details should be checked against the publisher record before promotion into the canonical BibTeX bibliography.
