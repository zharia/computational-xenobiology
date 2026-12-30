# Methods

Methods must be selected to answer the research question, not because a tool is fashionable. Every method record should state its domain of validity, assumptions, inputs, outputs, uncertainty and reproducibility requirements.

## Scientific representation

The methods layer now defines three complementary contracts:

- [Scientific Knowledge Model](knowledge-model.md) — how CX represents concepts, claims, architectures, substrates, models, evidence and their relationships.
- [Computational Model Specification](computational-model-specification.md) — how a computational model declares its semantics, assumptions, scales, boundaries, transformations and validation requirements.
- [Machine-readable biological-organisation ontology](biological-organisation-interchange.md) — versioned interchange vocabulary, JSON Schema and cross-substrate validation contract.
- [Units, Quantities and Dimensional Consistency](units-and-quantities.md) — how quantities are defined, dimensioned, expressed, converted and checked across models and data.
- [Mathematical notation](mathematical-notation.md) — site-wide LaTeX authoring conventions and MathJax rendering.

The knowledge model describes scientific records; the computational model specification describes the models those records may reference; the units standard governs the meaning and interoperability of numerical quantities. None mandates a particular database, simulator or programming language.

## Mathematical foundations and transfer

- [Mathematical foundations for Computational Xenobiology](mathematical-foundations.md) — algebraic, logical, probabilistic, dynamical, informational, thermodynamic and evolutionary formalisms, selected according to the research question.
- [CX-DCO primitive ontology and hybrid semantics](dco-primitive-ontology-and-hybrid-semantics.md) — provisional formal ontology, hybrid transition semantics, causal locality, structural rewriting and composition requirements.
- [Biological-to-computational transfer](../foundations/biological-to-computational-transfer.md) — the method for separating biological phenomena, organisational principles, mechanisms, constraints and substrates before computational realisation.

## Control, learning and feedback

- [Adaptive control, learning and feedback](adaptive-control-learning-feedback.md) — closed-loop behaviour, predictive correction, reinforcement learning, biological inspiration and validation requirements.

## Computational methods

- [Computational methods](computational-methods.md)
- [Model validation](validation.md)
- [Reproducibility](reproducibility.md)

These contracts are provisional and will be revised against real research records and model examples. Their schemas check structure, not scientific correctness.
