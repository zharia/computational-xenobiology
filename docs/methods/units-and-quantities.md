# Units, quantities and dimensional consistency

**Status: Proposed standard v0.1.**

A CX model must define what its numerical values mean. Every quantity representing a physical, chemical, biological, spatial, temporal or computational property must have explicit semantics and a declared measurement basis. A number without those semantics is an uninterpreted scalar, not a scientific measurement.

This standard defines the conceptual contract for quantities and units across CX specifications, datasets, simulations, visualisations and model interfaces. It is implementation-independent. A programming-language library may enforce parts of the contract, but cannot define the scientific meaning of the quantities.

## 1. Core distinctions

- **Quantity:** a property expressed as a number and a reference unit, such as length, pressure, temperature or concentration.
- **Quantity kind:** the specific property, such as energy, torque, frequency, radioactive activity or catalytic rate. Different kinds can share dimensions.
- **Dimension:** the algebraic signature of a quantity in terms of base dimensions.
- **Unit:** a defined magnitude used to express a quantity, such as metre, second, kelvin or pascal.
- **Measurement:** a value with unit, uncertainty or precision, method, conditions and provenance.
- **Parameter:** a value used by a model. It may be measured, inferred, fitted, assumed or selected for exploration; its role does not excuse missing units.
- **Coordinate:** a value locating something in a declared coordinate system. Coordinates require a frame, convention, origin and units where applicable.

Dimensional equality does not imply semantic identity. Energy and torque share dimensions of mass × length² × time⁻², but are not interchangeable. Frequency and radioactive activity both have dimensions of inverse time, but describe different things. Quantity kinds therefore require semantic identifiers in addition to dimensional signatures.

## 2. Canonical dimensional basis

CX adopts the seven SI base dimensions as its default physical dimensional basis:

| Base quantity | Dimension symbol | SI base unit | Unit symbol |
|---|---|---|---|
| Length | L | metre | m |
| Mass | M | kilogram | kg |
| Time | T | second | s |
| Electric current | I | ampere | A |
| Thermodynamic temperature | Θ | kelvin | K |
| Amount of substance | N | mole | mol |
| Luminous intensity | J | candela | cd |

A physical quantity's dimension is represented by an exponent vector in this ordered basis:

\[
[L^a M^b T^c I^d \Theta^e N^f J^g]
\]

Examples:

- Velocity: [1, 0, −1, 0, 0, 0, 0].
- Acceleration: [1, 0, −2, 0, 0, 0, 0].
- Force: [1, 1, −2, 0, 0, 0, 0].
- Energy: [2, 1, −2, 0, 0, 0, 0].
- Pressure: [−1, 1, −2, 0, 0, 0, 0].
- Mass concentration: [−3, 1, 0, 0, 0, 0, 0].
- Molar concentration: [−3, 0, 0, 0, 0, 1, 0].
- Diffusion coefficient: [2, 0, −1, 0, 0, 0, 0].

Dimension vectors are invariant under unit conversion. Changing metres to kilometres changes numerical value and unit scale, not dimension.

SI is the default reference system, not a claim that every model must use SI-native units. A model may use another coherent unit system, but must declare its basis and provide an exact or sufficiently precise mapping to SI wherever quantities represent SI-comparable physical properties.

## 3. Derived units and dimensional analysis

| Quantity kind | SI unit | In base units |
|---|---|---|
| Area | m² | m² |
| Volume | m³ | m³ |
| Velocity | m/s | m·s⁻¹ |
| Acceleration | m/s² | m·s⁻² |
| Force | newton (N) | kg·m·s⁻² |
| Energy | joule (J) | kg·m²·s⁻² |
| Power | watt (W) | kg·m²·s⁻³ |
| Pressure | pascal (Pa) | kg·m⁻¹·s⁻² |
| Density | kg/m³ | kg·m⁻³ |
| Dynamic viscosity | Pa·s | kg·m⁻¹·s⁻¹ |
| Diffusivity | m²/s | m²·s⁻¹ |

Every equation and process interface must be dimensionally homogeneous: terms added or equated must have compatible dimensions and quantity kinds. Multiplication and division compose dimensions algebraically. Differentiation and integration alter dimensions according to the independent variable. Numerical solvers do not waive these requirements.

Dimensional consistency is necessary, not sufficient. An equation can be dimensionally correct and physically false, incomplete or inapplicable.

## 4. Quantity-kind registry

CX should maintain stable identifiers for common quantity kinds rather than relying on display labels or unit strings. Initial families include:

- Geometry and kinematics: length, area, volume, position, displacement, velocity, acceleration, curvature.
- Mechanics: mass, momentum, force, stress, pressure, torque, energy, power, density.
- Thermodynamics: temperature, heat, internal energy, entropy, enthalpy, heat capacity, chemical potential.
- Fluid and transport: volumetric flow rate, mass flux, diffusivity, viscosity, permeability, conductivity.
- Chemistry: amount of substance, number concentration, molar concentration, activity, reaction rate, stoichiometric coefficient, pH.
- Electromagnetism: charge, current, potential difference, electric field, magnetic flux density, conductivity, permittivity.
- Radiation and optics: frequency, wavelength, irradiance, radiance, photon flux, absorbed dose, radioactive activity.
- Biology and ecology: population count, biomass, birth rate, mortality rate, growth rate, abundance, metabolic rate, generation time.
- Information and computation: bit count, information rate, memory size, operation count, computational time, algorithmic parameters.
- Model-specific quantities: additional kinds with documented definitions, dimensions, unit system and conversion policy.

This list is not a closed ontology. New kinds may be added through documented definitions and review. A quantity kind must not be inferred solely from its symbol or unit.

## 5. Special cases

### Dimensionless quantities

A dimensionless quantity has a zero dimensional vector, but is not semantically interchangeable with every other dimensionless quantity. Fractions, probabilities, strain, refractive index, Reynolds number, stoichiometric ratios and angular measures retain distinct quantity kinds. Use unit symbol 1 where a data format requires a unit. Do not use an untyped floating-point number to erase semantic distinctions.

### Angles

The SI treats plane angle and solid angle as dimensionless derived quantities, with radian and steradian as named units. CX records angle quantity kinds explicitly to prevent accidental interchange with arbitrary dimensionless scalars.

### Temperature

Thermodynamic temperature is expressed in kelvin. Celsius and Fahrenheit are offset scales, not simple multiplicative prefixes. Temperature differences and absolute temperatures are distinct semantic types; affine conversion rules must be used. Do not add absolute temperatures as ordinary linear quantities.

### Logarithmic quantities

pH, decibel levels and similar logarithmic quantities require a declared reference quantity, logarithm base, scale convention and conversion rule. They must not be treated as ordinary linear units or averaged without a justified transformation.

### Counts and discrete quantities

Counts of organisms, cells, particles, events or operations are discrete quantities. They are not automatically amounts of substance or mass. A count may be dimensionless in dimensional analysis while retaining a distinct count kind and integer-valued domain.

### Information

Bits and bytes measure information capacity or encoded information under a declared convention. They are not SI physical dimensions. Information-theoretic entropy, thermodynamic entropy and semantic information are distinct concepts and must not be conflated merely because they share terminology or logarithmic formulae.

### Model-native and abstract quantities

An abstract model may define quantities with no established physical unit. These must be labelled model-native, given an explicit reference scale and interpretation, and kept distinct from SI quantities. A dimensionless simulation coordinate is not a metre; a field value is not a concentration unless a mapping to concentration is defined and justified.

## 6. Required quantity record

Every state variable, parameter, observable, input, output and process flux must have a quantity record.

| Field | Requirement |
|---|---|
| Stable identifier | Unique within the model or shared registry. |
| Name and symbol | Human-readable name and unambiguous symbol. |
| Quantity kind | Semantic kind, not merely a dimension or unit. |
| Definition | Operational meaning in this model and what it measures. |
| Dimension | Exponent vector, or explicit model-native classification. |
| Unit | Canonical unit and accepted display/input units. |
| Value domain | Real, integer, non-negative, bounded, categorical or other declared domain. |
| Reference frame | Required for spatial, directional or coordinate quantities. |
| Uncertainty | Measurement uncertainty, parameter range, numerical error or explicit unknown. |
| Provenance | Source, method, derivation, calibration or modelling assumption. |

For measured data, additionally record the instrument or method, sampling context, calibration, significant precision, detection limits and relevant environmental conditions. For model outputs, distinguish numerical error from uncertainty in assumptions and parameters.

## 7. Conversion and arithmetic rules

1. Convert values through declared unit definitions and conversion functions; never relabel a number with a different unit.
2. Addition, subtraction and comparison require compatible quantity kinds and units. Where kinds are intentionally related but distinct, define an explicit operation.
3. Multiplication, division, powers, derivatives and integrals must propagate dimensions.
4. Conversion between affine or logarithmic scales must use scale-specific functions.
5. Unit prefixes must follow SI conventions; binary prefixes apply to digital information quantities, not physical units.
6. Preserve the original value, unit and provenance when normalising data to a canonical representation.
7. Do not round during internal conversion unless the numerical method explicitly requires it; record precision and rounding policy.
8. Reject unknown units and ambiguous symbols at ingestion boundaries. Do not silently assume a default unit.
9. A unitless input is admissible only when explicitly dimensionless or model-native and its semantic interpretation is declared.

## 8. Numerical and interchange representation

A numerical value should not travel through a model interface as an unqualified scalar when its meaning is a quantity. Interfaces must carry, directly or by immutable schema reference:

- quantity-kind identifier;
- numerical value or array;
- unit identifier;
- dimension signature or resolvable quantity definition;
- coordinate frame where relevant;
- uncertainty/quality metadata where relevant;
- provenance reference.

For interoperable serialisation, prefer stable unit identifiers and explicit numeric values over parsing free-text strings such as "3.2 kg m-3". Preserve decimal precision when it matters; binary floating-point representation must not be mistaken for exact decimal or measured precision.

Array and field data must declare the unit and quantity kind for the entire array or field, including spatial and temporal axes. Each axis must identify its coordinate system, units, origin, orientation and sampling convention. A GPU texture, voxel grid or tensor does not acquire physical semantics from its storage format.

## 9. Validation requirements

A CX model specification must identify its quantity system and declare units and quantity kinds for every physically meaningful state variable, parameter, process input/output, observable and flux.

Verification should include:

- dimensional checks of equations and process interfaces;
- tests for invalid addition, comparison and conversion;
- unit conversion round-trip tests;
- tests for affine and logarithmic scale handling;
- array-axis and coordinate-frame checks;
- conservation and balance checks using compatible quantities;
- validation of imported unit identifiers and metadata;
- explicit review of model-native quantities and mappings to physical quantities.

Dimensional checking can catch category errors; it cannot establish the correctness of constitutive laws, parameter values, boundary conditions or the model's ontology.

## 10. Relationship to software libraries

[Safe Units](https://github.com/jscheiny/safe-units) is a useful TypeScript implementation reference. It demonstrates compile-time dimensional arithmetic, typed measures, unit conversion, derived quantities, SI-based units and custom unit systems. Its documented dimensional exponents are bounded from −5 to +5. That is a practical library design constraint, not a scientific limit on the dimensions CX models may need.

CX should evaluate such libraries as implementation tools, not adopt their type system as the scientific standard. The scientific contract must remain language-neutral and serialisable so TypeScript, Rust, Python, GPU kernels, data pipelines and external research tools can interoperate. Runtime validation remains necessary at file, network, database and foreign-function boundaries, where compile-time types cannot protect untrusted or dynamically loaded data.

Other relevant standards and resources include the [International System of Units (SI Brochure)](https://www.bipm.org/en/publications/si-brochure), [UCUM](https://ucum.org/) for machine-readable unit expressions, and [QUDT](https://www.qudt.org/) for quantity kinds, units and dimensional data. These resources serve different purposes: SI defines the system of units; UCUM provides codes for units; QUDT provides an ontology and linked-data vocabulary. CX should assess mappings and interoperability rather than assume one resource alone solves scientific semantics.

## 11. Governing principle

**No physical quantity without a declared quantity kind, dimension and unit; no model-native quantity without an explicit definition and declared non-physical status.**

This requirement is foundational to model specification, data ingestion, cross-model coupling, scientific visualisation and reproducibility. It applies equally to familiar terrestrial systems and unfamiliar xenomorphic environments.
