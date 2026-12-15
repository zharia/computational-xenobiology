# Research software for genetic networks, development, morphology and phenotype

This guide extends the CX software atlas from the dynamics of existing cells and organisms into the processes that generate biological form, inherited variation and observable phenotype. It identifies established software for regulatory-network modelling, gene-expression network inference, tissue morphogenesis, cell lineage, population-genetic genealogy and phylogenetic reconstruction.

These are related but distinct tasks. A gene regulatory network (GRN) is not a genealogy; a gene tree is not a species tree; a developmental simulation is not automatically a genotype-to-phenotype model. The distinction matters when combining tools or interpreting their outputs.

## Selection guide

| Research question | Software | What it does |
|---|---|---|
| How can a regulatory network behave over time? | [GINsim](https://github.com/GINsim/GINsim), [BoolNet](https://github.com/cran/BoolNet), [MaBoSS](https://github.com/maboss-bkmc/MaBoSS) | Logical, Boolean and stochastic network dynamics |
| Can GRNs be inferred from expression data? | [SCENIC](https://github.com/aertslab/SCENIC), [pySCENIC](https://github.com/aertslab/pySCENIC), [GRNBoost2](https://github.com/aertslab/arboreto) | Candidate transcription-factor/regulon inference from single-cell expression data |
| How do cells and tissues acquire shape? | [Morpheus](https://github.com/morpheus-project/morpheus), [VirtualLeaf](https://github.com/VirtualLeaf/VirtualLeaf), [Artistoo](https://github.com/ingewortel/artistoo), [tyssue](https://github.com/DamCB/tyssue) | Multiscale, cellular-Potts and vertex-based morphogenesis |
| How can cell ancestry be represented? | [Morpheus](https://morpheus.gitlab.io/), [tskit](https://github.com/tskit-dev/tskit) | Cell-division histories in tissue models; compact genealogical tree sequences |
| How do populations evolve and generate genealogies? | [msprime](https://github.com/tskit-dev/msprime), [SLiM](https://github.com/MesserLab/SLiM) | Coalescent and forward-time population-genetic simulation |
| How can quantitative traits be simulated on genealogies? | [tstrait](https://github.com/tskit-dev/tstrait) | Quantitative-trait simulation over tree sequences |
| How are evolutionary trees inferred? | [IQ-TREE](https://github.com/iqtree/iqtree2), [BEAST 2](https://github.com/CompEvol/beast2) | Maximum-likelihood phylogenetics and Bayesian evolutionary inference |
| How can regulatory states affect cell phenotype? | [PhysiBoSS](https://github.com/PhysiBoSS/PhysiBoSS), [PhysiCell](https://github.com/MathCancer/PhysiCell) | Intracellular signalling coupled to spatial cell behaviours |

## 1. Gene regulatory networks and cell-state dynamics

### GINsim — qualitative regulatory-network modelling

Repository: [GINsim/GINsim](https://github.com/GINsim/GINsim) · [Documentation](https://ginsim.github.io/).

GINsim constructs and analyses Boolean and multilevel logical models of genetic and cellular regulatory networks. It supports asynchronous and other update policies, state-transition graphs, stable states, regulatory circuits, perturbations and interoperability through SBML-qual. It can export models for complementary tools including MaBoSS.

**CX relevance:** model regulatory architectures that govern differentiation, stress response, developmental transitions, metabolic state and cell fate. Its logical formalism is useful where network topology is better supported than precise kinetic parameters.

**Limit:** a logical model abstracts molecular concentrations and reaction kinetics. Stable states and attractors are properties of the encoded model, not proof that a biological cell will occupy those states.

### BoolNet — Boolean network analysis in R

Repository: [CRAN/BoolNet](https://github.com/cran/BoolNet).

BoolNet provides methods for synchronous, asynchronous and probabilistic Boolean networks. It supports network generation, attractor analysis, perturbation and robustness studies, and inference of Boolean networks from time-series data.

**CX relevance:** a useful R-based counterpart for exploring regulatory-network topology, attractors, perturbation sensitivity and alternative update assumptions.

**Limit:** Boolean node states and inferred interactions depend on discretisation, data quality and modelling assumptions. Do not treat an inferred network as a uniquely determined causal circuit.

### MaBoSS — stochastic Boolean dynamics

Repository: [maboss-bkmc/MaBoSS](https://github.com/maboss-bkmc/MaBoSS).

MaBoSS assigns transition rates to Boolean regulatory nodes and simulates a continuous-time Markov process over network states. It is useful where asynchronous switching and stochastic cell-fate decisions matter.

**CX relevance:** probabilistic differentiation, regulatory noise, stress response and competing cellular fates. It complements GINsim and can be coupled to PhysiCell through PhysiBoSS.

**Limit:** stochasticity in the simulator does not compensate for an unsupported network or arbitrary transition rates.

### SCENIC / pySCENIC — regulon inference from single-cell expression

Repositories: [SCENIC](https://github.com/aertslab/SCENIC) · [pySCENIC](https://github.com/aertslab/pySCENIC).

SCENIC workflows infer candidate transcription-factor regulons from expression data, refine them using motif information and score regulon activity in individual cells. pySCENIC provides a scalable Python implementation and supports single-cell expression workflows.

**CX relevance:** derive candidate cell-state regulatory signatures from empirical transcriptomic datasets, then use these as evidence for constructing or constraining mechanistic GRN models.

**Limit:** expression correlation and motif enrichment do not establish direct regulatory causation. Results depend on the input matrix, genome annotation, motif databases, sampling and parameter choices. This is primarily an inference/analysis workflow, not a forward developmental simulator.

### GRNBoost2 / Arboreto — scalable network inference

Repository: [aertslab/arboreto](https://github.com/aertslab/arboreto).

Arboreto implements scalable gene regulatory network inference, including GRNBoost2, using tree-based regression to estimate candidate regulator-to-target relationships from expression matrices.

**CX relevance:** candidate GRN reconstruction from high-dimensional expression data, including single-cell datasets, as an upstream hypothesis-generation step.

**Limit:** inferred edge weights are not equivalent to experimentally verified regulatory interactions. Validate candidates with independent evidence and distinguish network inference from dynamic simulation.

## 2. Morphogenesis, tissue mechanics and morphology

### Morpheus — multiscale multicellular modelling

Project: [Morpheus](https://morpheus.gitlab.io/) · [Source repository](https://gitlab.com/morpheus.lab/morpheus).

Morpheus integrates cell-based models with ODEs, PDEs and reaction–diffusion systems in a graphical modelling environment. It supports Cellular Potts Model simulations, multiscale coupling, SBML import and export, and export of cell-division histories for external lineage analysis.

**CX relevance:** a strong reference for coupling gene/protein dynamics, cell behaviours, cell geometry, tissue mechanics and chemical fields during development and morphogenesis.

**Limit:** model components and rules remain abstractions chosen by the modeller. A plausible shape or pattern is not by itself evidence that the simulated mechanism matches a real developmental process.

### VirtualLeaf — plant tissue growth and morphogenesis

Repository: [VirtualLeaf/VirtualLeaf](https://github.com/VirtualLeaf/VirtualLeaf).

VirtualLeaf is a cell-based modelling framework for plant tissue growth and pattern formation. Its vertex-style tissue representation can be coupled to intracellular reaction networks and regulatory rules.

**CX relevance:** useful for studying how local cell geometry, growth, division, mechanics and chemical signalling produce tissue-scale form. It is a valuable comparison for organisms whose morphology is strongly constrained by cell walls and tissue geometry.

**Limit:** plant-specific assumptions, especially cell-wall mechanics and growth rules, should not be transferred uncritically to animal or hypothetical xenobiological tissues.

### Artistoo — browser-based Cellular Potts modelling

Repository: [ingewortel/artistoo](https://github.com/ingewortel/artistoo).

Artistoo is a JavaScript implementation of Cellular Potts modelling that runs in browsers and Node.js. It supports interactive experiments involving cell shape, adhesion, migration, sorting and tissue organisation.

**CX relevance:** accessible exploratory models for cell morphology and emergent tissue patterns; useful for teaching, rapid hypothesis exploration and visual demonstrations.

**Limit:** browser accessibility does not imply biological validation or high-performance suitability for every scale. A Cellular Potts model is not a finite-element model of tissue mechanics.

### tyssue — vertex models of epithelial tissues

Repository: [DamCB/tyssue](https://github.com/DamCB/tyssue).

tyssue is a Python library for representing and simulating epithelial tissues using mesh and vertex-model approaches. It provides tools for tissue geometry, topology and mechanical modelling.

**CX relevance:** epithelial packing, cell shape, neighbour exchange, tissue curvature and the mechanics of morphogenesis.

**Limit:** vertex models encode specific assumptions about tissue topology and mechanical energy. Their applicability depends on the tissue type and the biological question.

### CompuCell3D and Chaste — complementary tissue frameworks

Repositories: [CompuCell3D](https://github.com/CompuCell3D/CompuCell3D) · [Chaste](https://github.com/Chaste/Chaste).

These are already included in the wider CX atlas. CompuCell3D offers cellular-Potts tissue modelling; Chaste provides cell-based, vertex and continuum modelling components. They should be compared with Morpheus, VirtualLeaf, Artistoo and tyssue rather than treated as identical implementations.

## 3. Genealogy, lineage and evolutionary history

The word *genealogy* is used at several levels in biology. A cell lineage records descent through cell division within an organism. A gene genealogy records the ancestry of sampled genetic copies. A species phylogeny represents hypotheses about lineage divergence among taxa. Population-genetic genealogies are often reticulate or recombining rather than simple bifurcating trees.

### tskit and msprime — genealogies and ancestral recombination graphs

Repositories: [tskit](https://github.com/tskit-dev/tskit) · [msprime](https://github.com/tskit-dev/msprime) · [tstrait](https://github.com/tskit-dev/tstrait).

tskit provides data structures and algorithms for tree sequences: compact representations of correlated genealogical trees along a genome. msprime simulates ancestry and genetic variation under population-genetic models, including recombination, migration and demographic change. tstrait simulates quantitative traits on tree sequences, providing a useful bridge from inherited genealogical structure to trait variation.

**CX relevance:** simulate inherited variation, population divergence, gene genealogies, recombination and the genomic consequences of demographic histories. Tree sequences can represent large populations efficiently and support downstream population-genetic analysis; tstrait can add quantitative-trait simulations over these genealogies.

**Limit:** these are population-genetic abstractions, not cell-lineage or developmental simulators. Their conclusions depend on demographic, recombination, mutation and selection assumptions.

### SLiM — forward-time evolutionary simulation

Repository: [MesserLab/SLiM](https://github.com/MesserLab/SLiM).

SLiM is a genetically explicit forward-time simulator for population genetics and evolutionary biology. It supports individual-based models, selection, mutation, recombination, demography, spatial structure and ecological interactions.

**CX relevance:** explore how heritable variation, selection, drift, migration, population structure and ecological pressures shape genomes and phenotypes across generations. It can complement coalescent simulation when explicit forward-time processes are central.

**Limit:** a population-genetic simulation does not automatically model development, organismal physiology or morphology. Phenotypic effects must be specified in the model or coupled to other systems.

### IQ-TREE — phylogenetic inference

Repository: [iqtree/iqtree2](https://github.com/iqtree/iqtree2) · [Project site](https://www.iqtree.org/).

IQ-TREE infers phylogenetic trees using maximum-likelihood methods, with model selection, partitioning, support estimation and phylogenomic workflows.

**CX relevance:** infer and compare evolutionary relationships from sequence alignments, including hypothetical organismal datasets generated by evolutionary simulations.

**Limit:** a phylogenetic tree is an inference under chosen sequence-evolution models and sampling assumptions. It is not a direct record of every ancestral population, and gene trees can differ from species trees.

### BEAST 2 — Bayesian evolutionary analysis

Repository: [CompEvol/beast2](https://github.com/CompEvol/beast2) · [Documentation](https://www.beast2.org/).

BEAST 2 is a platform for Bayesian phylogenetic and evolutionary inference using time-calibrated trees, molecular-clock models, population processes and related extensions.

**CX relevance:** estimate uncertainty in evolutionary histories and divergence times, and compare alternative evolutionary models for empirical or simulated xenobiological datasets.

**Limit:** inference is conditional on priors, likelihood models, calibrations and sampling. Posterior precision should not be mistaken for certainty that the model class is correct.

## 4. Connecting genotype, regulatory state and phenotype

No single package in this list provides a universal genotype-to-phenotype engine. A credible workflow is assembled from distinct layers:

1. **Genetic variation:** represent alleles, mutations, recombination and inheritance using population-genetic or sequence-level models.
2. **Regulatory architecture:** infer candidate regulators from data with SCENIC/GRNBoost2, then encode explicit qualitative or quantitative networks with GINsim, BoolNet, MaBoSS, COPASI or PySB.
3. **Cell state and behaviour:** map regulatory states to proliferation, differentiation, motility, secretion, adhesion, stress response or death. PhysiBoSS demonstrates one existing bridge between intracellular networks and cell agents.
4. **Tissue formation:** represent cell geometry, mechanics, division and local fields using Morpheus, VirtualLeaf, Artistoo, tyssue, CompuCell3D or Chaste.
5. **Organismal phenotype:** define measurable traits—shape, size, locomotion, sensory performance, metabolism, reproductive output or survival—and specify how they emerge from lower-level states.
6. **Evolution across generations:** pass heritable variation and fitness consequences into forward-time or population-genetic models such as SLiM and msprime; use tstrait for quantitative-trait simulations on tree sequences, while keeping the mapping between organismal phenotype and reproductive success explicit.

The interfaces between these layers are the hard part. A gene expression value is not a phenotype; a regulon score is not a causal mechanism; a cell shape is not an organismal morphology; and a fitness value is not an explanation of the traits that produced it.

## 5. Recommended CX research strategy

- **For regulatory dynamics:** start with GINsim and MaBoSS; compare BoolNet for Boolean-network analysis. Use COPASI or PySB when concentrations, reaction kinetics or molecular binding details are essential.
- **For empirical GRN discovery:** use SCENIC/pySCENIC or Arboreto as hypothesis-generation tools. Preserve the source data, gene identifiers, genome build, motif database and inference parameters.
- **For morphogenesis:** compare Morpheus, VirtualLeaf, Artistoo and tyssue across Cellular Potts, vertex and multiscale modelling. Select according to the tissue representation and mechanics required.
- **For cell genealogy:** retain division events and parent identifiers in cell-based models; Morpheus explicitly supports exporting division histories. Do not substitute population-genetic tree sequences for a cell lineage.
- **For evolutionary genealogy:** use msprime/tskit for coalescent and ancestral recombination histories, SLiM for forward-time evolution, and IQ-TREE or BEAST 2 for phylogenetic inference from sequences.
- **For genotype–phenotype research:** define explicit, testable mappings between genotype, regulatory state, cell behaviour, tissue morphology, organismal traits and reproductive consequences. Record which mappings are empirical, fitted, assumed or speculative.

## 6. Interoperability and evidence discipline

Prefer established standards where suitable:
- **SBML / SBML-qual** for biochemical and qualitative regulatory models.
- **SED-ML** for simulation experiment descriptions.
- **CellML** for mathematical models of physiological processes.
- **AnnData** for annotated single-cell expression matrices.
- **TSV/CSV/Parquet plus explicit schemas** for lineage events, trait measurements and simulation outputs.
- **tskit tree-sequence formats** for population-genetic genealogies.

Formats do not guarantee semantic compatibility. Entity identity, gene nomenclature, genome assembly, units, time conventions, spatial assumptions, parent-child relationships, uncertainty and provenance must still be reconciled.

For every candidate project, record the exact upstream repository, release or commit, licence, maintenance status, represented entities, model scale, numerical method, parameter provenance, verification and validation evidence, stochastic seed handling, output schema and known limitations.

**Do not infer that a platform supports a biological process merely because it can be programmed to represent it.** Distinguish built-in functionality, published examples, custom extensions, inference pipelines and hypothetical use cases.
