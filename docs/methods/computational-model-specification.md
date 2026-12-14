# Computational Model Specification

**Status: Proposed specification v0.2.**

A computational model is a scientific representation with declared semantics, assumptions, boundaries, scales, transformations and validation criteria. It is not merely a software package or a collection of equations. In CX, computational models ultimately serve the construction and exploration of realistic xenomorphic environments, as defined by the [CX mandate](../foundations/mandate.md).

The Computational Model Specification (CMS) defines the minimum information required to understand, compare, reproduce and criticise a CX model independently of the implementation that executes it.

## Core rule

**Specify the scientific model before specifying its implementation.**

A model may have multiple implementations. Conversely, one software package may implement multiple models. The specification is the semantic contract against which implementations and results are assessed.

## Required sections

### 1. Identity and purpose

Record a stable model identifier, title, version, authorship, date, domain, intended use and research question. State whether the model is explanatory, descriptive, predictive, exploratory, generative or methodological. These purposes may overlap, but the primary purpose must be explicit.

### 2. Target system and ontological commitments

Describe the system being represented and distinguish:

- the target system, if one exists;
- the abstract entities used by the model;
- the physical substrate assumed or deliberately left open;
- the computational representation used by the implementation.

A virtual organism is not thereby a physical organism. A graph node named molecule is not evidence that a chemically real molecule with the represented properties exists.

### 3. System boundary and environment

Declare what is inside and outside the modelled system. Identify exchanges of matter, energy, charge, information or other relevant quantities across the boundary. State whether the environment is dynamic, externally prescribed, closed, open or selectively coupled.

Boundary choices are part of the model, not incidental implementation details.

### 4. Scales and resolution

For each relevant spatial, temporal, organisational or informational scale, declare:

- the meaning of the scale in this model;
- resolution or discretisation;
- temporal horizon and integration step, where applicable;
- aggregation or coarse-graining;
- coupling to other scales;
- assumptions introduced when crossing scales.

Do not imply that a model spans multiple scales merely because it contains variables with different units.

### 5. State, parameters and transformations

Define state variables, parameters, units, domains, initial conditions and admissible states. Specify each process or transition with its inputs, outputs, mathematical rule, applicable substrate assumptions and conditions of applicability.

Every physically meaningful state variable, parameter, observable, input, output and process flux must declare its quantity kind, dimension and unit in accordance with the [CX Units, Quantities and Dimensional Consistency standard](units-and-quantities.md). Model-native quantities must be explicitly identified as such and must not be presented as physical measurements without a justified mapping.

Distinguish state variables from parameters, observables, derived quantities and control inputs. Identify whether parameters are measured, inferred, fitted, assumed or selected for exploration.

### 6. Physical and chemical admissibility

Declare applicable constraints rather than assuming that every model requires the same set. Depending on the system, these may include:

- elemental and mass balance;
- charge balance;
- energy accounting;
- redox/electron balance;
- stoichiometric consistency;
- thermodynamic constraints;
- kinetic constraints;
- boundary fluxes and reservoir exchanges;
- information inheritance or replication constraints.

For each asserted invariant, state its domain, assumptions, boundary treatment, units and tolerance. A residual should be reported where a numerical implementation only approximately satisfies a constraint. An inapplicable constraint should be marked as such with a reason, not silently omitted.

This section is a contract for declaring and checking constraints. It does not yet prescribe a universal CX thermodynamic theory.

### 7. Numerical and computational method

Record the mathematical formulation and numerical method, discretisation, solver, convergence criteria, approximation scheme, stochastic method, random seed policy and known sources of numerical error. Link the implementation and version separately.

Formal verification, software testing and empirical validation are different activities and must be reported separately.

### 8. Inputs, outputs and observables

Specify input data, environmental conditions, parameter sources and expected output structures. Define observables and derived metrics sufficiently to permit independent calculation. Identify outputs that are latent model states rather than directly measurable quantities. Declare units and quantity kinds for all physical inputs and outputs, including array axes and coordinate frames.

### 9. Verification and validation plan

State how the model will be evaluated:

- mathematical and dimensional consistency, including process-interface checks;
- implementation tests and numerical convergence;
- conservation or admissibility residuals;
- sensitivity and uncertainty analysis;
- comparison with analytical, benchmark or null models;
- calibration against relevant observations;
- prospective predictions and experimental tests, where appropriate.

A model should not be labelled validated without naming the validation target, evidence, domain and limits. Validation for one task does not confer universal validity.

### 10. Reproducibility and provenance

Record source revision, implementation version, dependencies, configuration, input-data versions and checksums, execution environment, random seeds, run identifiers, preprocessing, analysis steps and nondeterminism. Preserve a machine-readable run manifest where possible.

For stochastic or evolutionary simulations, preserve enough information to distinguish initial conditions, random streams, event histories and derived outputs. A seed alone may be insufficient if execution order or parallelism changes.

### 11. Limitations and failure conditions

State known failure modes, excluded phenomena, parameter regimes outside the domain of validity, untested assumptions, numerical limitations and interpretations the model does not support.

## Environment-level models in CX

An environment model is a model whose target is an integrated xenomorphic world or a bounded environmental subsystem. Its specification must make the environment class, governing physical assumptions, composition, boundary conditions, external context, coupled processes, spatial and temporal scales, evidence grounding and intended scientific question explicit. The general model contract in this document applies to each component and to the integrated environment. CX is developing a dedicated [Xenomorphic Environment Specification work item](https://github.com/zharia/computational-xenobiology/blob/main/project/work-items/CX-0008-xenomorphic-environment-specification.md) work item (CX-0008) to formalise these environment-level requirements. Not every environment model must include life, and not every model must represent an entire planet; completeness is judged against the declared research question.

## Model chain and composability

CX models may be composed into multi-stage research workflows, for example:

substrate representation → reaction dynamics → information processing → inheritance → population dynamics

Each stage must declare the semantics of its inputs and outputs. A downstream model must not silently reinterpret an upstream quantity. Coupling requires an explicit interface contract: quantity kinds, units, dimensions, types, scale, timing, conservation assumptions and uncertainty transfer.

A chain of individually implemented components is not automatically a scientifically coherent integrated model. The composed system needs its own boundary, coupling assumptions and validation plan.

## Suggested model lifecycle

1. **Conceptual** — target, question and intended explanation are described.
2. **Specified** — semantics, assumptions, variables and transformations are explicit.
3. **Implemented** — executable implementation exists.
4. **Verified** — implementation has been checked against the specification and relevant numerical properties.
5. **Validated** — performance has been evaluated against stated observations or predictive targets.
6. **Retired** — superseded or no longer maintained; retained for provenance.

A model can move backwards when defects or invalid assumptions are discovered. Status changes must be documented.

## Machine-readable contract and template

The JSON Schema is [cx-computational-model.schema.json](https://github.com/zharia/computational-xenobiology/blob/main/data/schemas/cx-computational-model.schema.json). The starting specification is [computational-model-specification.yaml](https://github.com/zharia/computational-xenobiology/blob/main/templates/computational-model-specification.yaml).

## Relationship to UEWS

The specification adapts UEWS's useful emphasis on semantic/implementation separation, explicit scales, declared conservation contracts and traceable transitions. The relevant design precedents are UEWS's [Thermodynamic Field Invariants](https://github.com/zharia/UEWS/blob/main/docs/specs/101_definitions/001_core_definitions/101_definitions/101_definitions/204_field-thermodynamic-invariants.md) and [Universal Causal Transition and Authoritative State Contract](https://github.com/zharia/UEWS/blob/main/hugo/specs/LUCID/Universal_Causal_Transition_and_Authoritative_State_Contract/spec.md). They are precedents to examine, not specifications to adopt. CX does not adopt UEWS's temporal manifold, tensor framework, morphogenetic engine, LUCID architecture or theoretical claims. CX constraints must be derived from the particular modelled chemistry and system boundary.

## Open design questions

- Which scale descriptors should be shared across model classes, and which must remain domain-specific?
- What is the smallest useful interoperable process interface?
- Which conservation checks can be generated automatically from stoichiometric or network representations?
- How should uncertainty propagate when models are coupled across scales?
- Which provenance details are necessary for exact replay, and which support scientifically meaningful reconstruction when exact replay is impossible?
