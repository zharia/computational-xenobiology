# DCO protocol: resource and energetic accounting

**Protocol ID:** CX-DCO-P-02  
**Status:** Proposed protocol v0.1  
**Applies to:** CX-0012 and CX-DCO Stages 1 and 4  
**Related specification:** [DCO primitive ontology and hybrid semantics](../methods/dco-primitive-ontology-and-hybrid-semantics.md)

## 1. Purpose

This protocol defines how CX-DCO models resource constraints without conflating abstract computational costs with physical thermodynamics.

The system's resource economy is constitutive: acquisition, distribution and expenditure influence which structures can form, operate, persist, communicate and specialise. Resource availability must therefore be represented in the primitive model, even when early experiments deliberately provide abundant uniform supply to isolate structural dynamics.

The protocol separates model-native resource accounting from physical energy accounting and from variational free energy.

## 2. Concepts that must not be conflated

| Concept | Meaning | Required treatment |
|---|---|---|
| Resource | A model-defined stock, flow, capacity or condition that affects admissible processes | Declare type, units, transfer and depletion semantics |
| Energy | A physical conserved quantity, subject to the modelled system boundary and exchanges | Use physical units and a consistent first-law balance |
| Power | Rate of energy transfer or use | Declare time basis and physical unit |
| Available work / exergy | Work obtainable relative to specified environmental conditions | Declare reference environment and assumptions |
| Dissipation | Degradation of work availability, commonly involving heat and entropy production | Do not describe it as destruction of total energy |
| Computational cost | Model or implementation cost, such as operations, memory or latency | Keep distinct from physical energy unless calibrated |
| Variational free energy | Information-theoretic quantity used in variational inference and the Free Energy Principle | Keep distinct from thermodynamic free energy |

The Free Energy Principle is a candidate framework for certain inferential and adaptive behaviours. It is not the primitive physical energy law of CX-DCO. Variational free energy is generally minimised in the relevant formulations; it is not thermodynamic available work and should not be maximised as a synonym for energy supply.

## 3. Resource ontology

### 3.1 Resource kinds

Each resource kind must be classified as one of:

- **Consumable stock:** a quantity that decreases when used and may be replenished or transformed.
- **Transferable stock:** a conserved amount that can move between accounts.
- **Convertible stock:** a resource that can be transformed into one or more other resource kinds under a declared conversion rule.
- **Capacity:** a limit on concurrent operations, storage, rate or occupancy; not necessarily consumed by use.
- **Flow:** a rate of resource acquisition or transfer.
- **Permission/opportunity:** a rule-governed ability to perform an operation, not a physical quantity.
- **Model-native budget:** an abstract accounting unit introduced to constrain simulated development.

A model must not use one number to represent several categories unless the meanings and conversion rules are explicit.

### 3.2 Accounts and compartments

Define a set of resource accounts \(A_t\). An account may belong to an entity, relationship, higher-order structure or declared organisational region. It need not correspond to a spatial volume.

For resource kind \(k\), account \(a\) holds \(B_{a,k}\geq0\). Transfers occur only through declared transfer relations \(T_t\). Resource transfer is not automatically information propagation.

### 3.3 Balance equation

A general model-native stock balance is:

\[
\frac{dB_{a,k}}{dt}
=
I_{a,k}
-
O_{a,k}
+
\sum_b J_{b\rightarrow a,k}
-
\sum_b J_{a\rightarrow b,k}
+
\sum_\ell S_{k\ell}r_{a,\ell}
-
C_{a,k}.
\]

Where:
- \(I\) and \(O\) are boundary inflow and outflow;
- \(J\) are internal transfers between accounts;
- \(S_{k\ell}r_{a,\ell}\) represent declared resource conversions or productions;
- \(C\) is consumption or retirement.

This equation is a general ledger structure, not a licence to invent resources. Use only terms justified by each resource's semantics. Pure internal transfers must cancel when summed over all accounts. Any apparent creation or loss must be represented by an explicit source, sink or conversion.

For discrete resources, use an event-based balance rather than a differential equation. State whether quantities are integer-valued, divisible or probabilistic.

### 3.4 Non-negativity and reservation

A process requiring resources may occur only when its declared preconditions are satisfied. The model should reserve or atomically debit required resources before committing the event, preventing two concurrent events from spending the same available stock.

Resource debt is prohibited unless debt, credit or delayed settlement is explicitly part of the model.

## 4. Physical energy accounting

### 4.1 Declare the control volume

A physically interpreted model must identify its control volume and boundary exchanges. The first-law balance must include the relevant heat, work and material/energy flows across that boundary.

For a closed system with a declared sign convention, internal-energy change is accounted through heat and work. For an open system, the energy carried by entering and leaving matter must also be included. The exact equation depends on the chosen physical boundary and process description.

Do not silently equate:
- internal energy with useful available work;
- energy inflow with power actually available to computation;
- electrical energy supplied at a power pin with energy dissipated in a specific computational element;
- heat rejection with disappearance of energy.

### 4.2 Available work and exergy

Where physical viability and usable energy are relevant, identify the appropriate available-work measure relative to the environment.

Thermodynamic free energy is conditional on thermodynamic constraints and definitions. Helmholtz and Gibbs free energies, for example, apply under different controlled variables. Exergy is defined relative to a reference environment. A generic abstract scalar labelled "free energy" is not sufficient.

The model should separately track:
- total energy within its declared boundary;
- energy available to perform specified work, where that quantity is defined;
- energy converted to heat or otherwise dissipated;
- entropy production or other relevant irreversibility measures;
- boundary inflows and outflows.

### 4.3 Physical and model-native scales

A model-native resource unit may be useful for early experimentation. It becomes a physical quantity only when an implementation mapping defines the corresponding material process and is calibrated or measured.

A dimensional mapping must include:
- quantity kind and physical unit;
- boundary and measurement location;
- operation or process being calibrated;
- operating conditions and uncertainty;
- dependence on hardware, temperature, voltage, clock rate, concurrency or other relevant factors;
- whether the measurement includes memory, communication, cooling and host overhead.

## 5. Structural lifecycle costs

Every model must decide whether the following costs are represented and how:

| Operation or structure | Cost category | Questions |
|---|---|---|
| Entity activation | Execution/work | Is activation costly per event, per duration or both? |
| Relationship formation | Construction | What resource is required to create the relationship? |
| Relationship maintenance | Retention | Does dormant structure cost less than active structure? |
| Relationship use | Communication/propagation | Is cost paid per transmitted influence, per distance/hop or per duration? |
| Relationship modification | Reconfiguration | Is changing a relationship more costly than maintaining it? |
| Relationship dissolution | Teardown/disposal | Is there a cost, recoverable resource or irreversible loss? |
| Higher-order interaction | Coordination | How does cost scale with arity, joint state or participant count? |
| Memory/history | Storage and access | Is storage capacity constrained, and what is the retrieval cost? |
| Structural reorganisation | Reconfiguration | Are there transient costs and temporary losses of capability? |
| Environmental sensing | Acquisition | Does sensing consume a resource or require active movement/configuration? |
| Resource transfer | Transport | Are there capacity, rate, loss or access constraints? |

A cost may be a model-native parameter in the first simulation. Its value must be exposed to sensitivity analysis. Do not assume that higher-order structures have a particular cost law before testing or deriving it from the chosen implementation.

## 6. Energy influences development, not only activity

At least four mechanisms should be distinguished experimentally:

1. **Activity constraint:** low resource availability limits activation or operating frequency.
2. **Formation constraint:** low availability prevents new relationships or higher-order structures from forming.
3. **Maintenance constraint:** persistent scarcity makes existing structures dormant, weaker or unsustainable.
4. **Reorganisation constraint:** resource availability changes the ability to adapt, repair, split, merge or reorganise.

A model in which energy only scales activation rate does not test the programme's stronger claim that resource availability shapes developmental organisation.

Resource gradients may also affect environmental exploration and resource acquisition. Such behaviour must arise through a declared environmental coupling and action mechanism; it must not be assumed from the presence of an energy field alone.

## 7. Viability without an energy-miser objective

A system that minimises consumption without any capability or viability requirement may converge to inactivity. A system that maximises resource acquisition without constraint may consume indiscriminately.

The initial formal approach should therefore use:
- admissibility constraints, such as non-negative accounts and specified viability conditions;
- explicit resource limits and flows;
- declared task or developmental measurements;
- separate reporting of capability, robustness and resource expenditure.

Do not collapse physical viability, task utility, environmental adaptation and developmental flexibility into an arbitrary scalar objective at this stage.

Where later optimisation is introduced, report the trade-off surface or Pareto relation before selecting any scalar weighting. A candidate objective is a research choice, not an axiom of the substrate.

## 8. Free Energy Principle: proper placement

The Free Energy Principle and active inference may provide a framework for some sensory, inferential and adaptive processes. They should be investigated only where a model includes the relevant probabilistic generative model, observations, beliefs and actions.

For variational free energy, define the approximate posterior, generative model and observation variables explicitly. Report the exact formulation being minimised and under what assumptions.

Do not:
- refer to variational free energy as physical energy;
- equate variational free-energy minimisation with minimising power consumption;
- infer that the whole substrate must obey active inference;
- assume thermodynamic free-energy maximisation is the correct developmental objective.

Mann, Pain and Kirchhoff's *Free Energy: A User's Guide* is a useful critical entry point. It should be read alongside thermodynamic treatments of information, not as a substitute for them.

## 9. Experimental design

### 9.1 Baseline conditions

Begin with uniform abundant resource supply, identical account initialisation and declared inflow. This isolates structural behaviour while preserving auditable resource ledgers.

### 9.2 Scarcity conditions

Introduce separately:
- uniform low supply;
- relationally uneven account supply without spatial coordinates;
- local account depletion;
- bottlenecked transfer paths;
- changing inflow over time;
- temporary deprivation followed by restoration.

The assignment procedure for uneven supply must be declared and reproducible.

### 9.3 Comparators

Compare the full resource-dependent model against:
- activity-only energy gating;
- formation-cost-only gating;
- maintenance-cost-only gating;
- a resource-unconstrained model;
- alternative allocation rules under the same global resource envelope.

### 9.4 Measurements

Record:
- account stocks, inflows, outflows and conversion residuals;
- total resource use and distribution inequality;
- activity, dormancy and recovery;
- relationship creation, maintenance, use, modification and dissolution;
- higher-order structure count, arity and persistence;
- structural and dimensionality measurements under the separate dimensionality protocol;
- useful task/developmental capability;
- dissipation and physical entropy production where physically grounded.

## 10. Required accounting tests

A resource implementation is not ready for developmental experiments until it passes:

1. **Account non-negativity:** no account crosses its admissible lower bound.
2. **Transfer cancellation:** internal transfers cancel in the aggregate ledger.
3. **Conversion accounting:** every conversion has a declared source, sink and yield.
4. **Boundary completeness:** inflows and outflows cross a declared model boundary.
5. **Event atomicity:** failed events do not partially spend resources.
6. **Concurrency safety:** simultaneous operations cannot overspend an account.
7. **Lifecycle accounting:** formation, maintenance, use and dissolution costs are recorded separately.
8. **Reproducibility:** identical inputs and deterministic event semantics reproduce the same ledger.
9. **Unit integrity:** physical and model-native resource types cannot be silently added or compared.
10. **Numerical residuals:** continuous integration reports balance residuals under a stated tolerance.

For a physical implementation, these tests must be supplemented by measured energy, power and relevant thermal/entropy quantities.

## 11. Principal literature

- Landauer, R. (1961), [Irreversibility and Heat Generation in the Computing Process](https://doi.org/10.1147/rd.53.0183). The thermodynamic cost associated with logically irreversible computation; a theoretical lower-bound result, not a typical measured hardware cost.
- Parrondo, J. M. R., Horowitz, J. M. and Sagawa, T. (2015), [Thermodynamics of Information](https://doi.org/10.1038/nphys3230). Stochastic thermodynamics, information and the energetic costs of manipulating information.
- Mann, S. F., Pain, R. and Kirchhoff, M. D. (2022), [Free Energy: A User's Guide](https://doi.org/10.1007/s10539-022-09864-z). Critical account of active inference and variational free energy.

The protocol is proposed. An abstract ledger can verify model-resource consistency; it cannot establish thermodynamic validity without an explicit physical mapping and appropriate measurements.
