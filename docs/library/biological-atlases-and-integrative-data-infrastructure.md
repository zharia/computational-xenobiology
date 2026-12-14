# Biological atlases and integrative data infrastructure

**Collection status:** Foundational infrastructure strand, v0.1  
**Primary mapping:** CX-DAT and CX-MOD; supporting relevance to CX-WLD, CX-ENV, CX-LIF and CX-EXP.  
**Purpose:** Identify projects that show how heterogeneous observations of complex systems can be made spatially coherent, semantically queryable, traceable and reusable.

## Why this belongs in Computational Xenobiology

Computational Xenobiology needs more than generative models. It also needs reliable ways to describe, integrate and interrogate the systems against which models are built and tested. An unfamiliar environment may be represented by observations from many instruments, scales, modalities and research groups: imagery, spatial reconstructions, chemical measurements, sequence data, connectivity, temporal observations, taxonomies and experimental metadata.

These data are not integrated merely by placing them in one database. Their entities must be identified, their coordinate systems related, their terminology reconciled, their provenance retained and their relationships made queryable. A useful atlas therefore functions as a scientific knowledge infrastructure, not simply as a visualisation.

The central methodological lesson is that **integration requires explicit identity, semantics, spatial correspondence and provenance**. A visually impressive composite without those properties may conceal incompatibilities rather than resolve them.

## Case study: Virtual Fly Brain

[Virtual Fly Brain (VFB)](https://virtualflybrain.org/) is a particularly strong exemplar. It is a FAIR, queryable knowledge resource for the nervous system of *Drosophila melanogaster*. It integrates neuroanatomical knowledge and images from multiple sources, including registered 3D imagery, neuron morphologies, connectomics, single-cell transcriptomics and reagent-expression information. Its data are organised using the Drosophila Anatomy Ontology and made accessible through a web application and programmatic interfaces.

The 2023 technology-and-code paper by Court and colleagues describes the system and its integration approach: [“Virtual Fly Brain—An interactive atlas of the Drosophila nervous system”](https://doi.org/10.3389/fphys.2023.1076533).

### Architectural ideas worth studying

1. **Shared spatial reference.** Images from distinct studies are registered to standard template brains. This permits spatial comparison across datasets that were not originally collected in the same coordinate system. Registration is a transformation with error and assumptions, not proof that the underlying observations are identical or perfectly aligned.
2. **Ontology-backed identity.** Anatomy terms, neuron classes, synonyms and relationships provide a shared semantic layer. This lets users retrieve records across differences in terminology and publication history. An ontology is a maintained model of a domain, not a neutral or exhaustive copy of nature.
3. **Cross-modal integration.** Anatomical images, connectivity, transcriptomic profiles and expression patterns can be explored together. Their co-location in an atlas does not mean they were measured in the same specimen, at the same developmental stage, or under equivalent experimental conditions; those distinctions must remain queryable.
4. **Persistent identifiers and provenance.** VFB assigns resolvable identifiers and retains links to source data and literature. This makes claims and images traceable, supports citation and reuse, and reduces ambiguity when upstream resources use colliding local identifiers.
5. **Multiple routes into the data.** Search, anatomical navigation, property-based queries, connectivity queries, similarity search and linked 2D/3D views allow users to approach the same knowledge graph from different scientific questions.
6. **Programmatic access.** APIs and Python tooling make the atlas usable as research infrastructure rather than confining it to a graphical interface. The current documentation describes Neo4j-backed graph data, OWL reasoning services and SOLR search, alongside programmatic and agent-facing access.

### What CX should take from it

VFB is not a xenomorphic-world simulator and does not itself investigate alien life. Its relevance is methodological and architectural. It demonstrates how a complex biological system can be represented as a coherent, queryable body of evidence assembled from distributed observations.

For CX, the transferable pattern is:

- establish persistent identities for environmental entities, regions, samples, observations, models and derived objects;
- define ontologies or controlled vocabularies for the concepts that must be queried consistently;
- preserve native coordinates while recording transformations into shared reference frames;
- represent relationships explicitly rather than burying them in prose or application-specific conventions;
- retain source, method, specimen, instrument, time, uncertainty, licence and processing provenance;
- distinguish direct observations from registrations, annotations, inferred relations and model-derived quantities;
- expose the resulting knowledge through both human-facing visual exploration and stable machine-readable interfaces.

The target need not be a single universal ontology. A modular set of interoperable domain ontologies, explicit mappings and versioned crosswalks may be more maintainable than one monolithic vocabulary. Where concepts do not map cleanly, the mismatch should remain visible rather than being erased by forced equivalence.

## A caution about biological atlases

A reference atlas is a structured representation of evidence, not the organism itself. Template registration can introduce spatial error; annotations can be incomplete or disputed; datasets can differ in preparation, resolution, developmental stage and experimental conditions; and ontologies can lag behind new discoveries. Cross-modal proximity is not automatically causal or functional evidence.

CX should preserve these distinctions in its own data model. Every integrated object should carry enough metadata to identify whether it is an observation, annotation, transformation, inference, reconstruction or simulation output. Uncertainty and provenance should travel with the data through queries, exports and visualisations.

## Research questions for CX infrastructure

1. How should an environment atlas represent entities whose boundaries and identities change over time?
2. How can observations at molecular, cellular, organismal, geological and planetary scales be linked without assuming that one scale is ontologically privileged?
3. What reference-frame strategies support comparison between observations, reconstructions and simulations?
4. How should uncertainty in segmentation, registration, classification and measurement propagate into downstream analyses?
5. How can ontologies evolve while preserving stable identifiers, historical assertions and reproducible queries?
6. What is the minimum provenance required for a derived spatial field or inferred interaction to remain scientifically auditable?
7. How can a knowledge graph connect environmental conditions, organisms, material flows, interactions and temporal events without flattening them into a single undifferentiated graph?
8. How can visual interfaces expose the evidence behind a rendered object rather than allowing visual coherence to imply evidential certainty?

## Related projects and infrastructure to investigate

Virtual Fly Brain should be treated as the first case study in a wider comparative survey, not as the sole template. Further candidates should be assessed for their actual data model, governance, provenance, interoperability and scientific use:

- [Allen Brain Atlas](https://brain-map.org/) — large-scale, multimodal reference resources for brain anatomy, gene expression and cell types.
- [FlyWire](https://flywire.ai/) — community-supported connectomic reconstruction and annotation of the *Drosophila* brain.
- [neuPrint](https://neuprint.janelia.org/) — connectome data exploration and query infrastructure.
- [EMBL-EBI BioStudies](https://www.ebi.ac.uk/biostudies/) — data and study-level metadata infrastructure.
- [Open Biological and Biomedical Ontology (OBO) Foundry](https://obofoundry.org/) — principles and practices for interoperable domain ontologies.

These projects solve different problems and should not be assumed to share one architecture or evidential scope. Their inclusion here identifies candidates for comparative technical study.

## Primary reference

Court, R., Costa, M., Pilgrim, C., Millburn, G., Holmes, A., McLachlan, A., Larkin, A., Matentzoglu, N., Kir, H., Parkinson, H., Brown, N. H., O’Kane, C., Armstrong, J. D., Jefferis, G. S. X. E., and Osumi-Sutherland, D. (2023). “Virtual Fly Brain—An interactive atlas of the *Drosophila* nervous system.” *Frontiers in Physiology*, 14, 1076533. [https://doi.org/10.3389/fphys.2023.1076533](https://doi.org/10.3389/fphys.2023.1076533).

## Editorial judgement

Virtual Fly Brain is a high-value exemplar for CX's scientific data and knowledge infrastructure. Its central lesson is not “build a fly brain”; it is to make heterogeneous evidence spatially and semantically interoperable while retaining provenance and uncertainty. That is directly transferable to the construction and scientific exploration of xenomorphic environments.
