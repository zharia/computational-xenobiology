# Software and computational infrastructure

Software is both a research instrument and a scholarly output. Each project should have its own directory, README, licence, dependency specification, tests, versioning policy and reproducibility instructions.

Catalogue each project's purpose, research questions supported, maturity, maintainer, release status and validation evidence. The source projects are maintained in the repository's [software directory](https://github.com/zharia/computational-xenobiology/tree/main/software).

## CX-DCO-M0 — minimal relational developmental substrate

The first executable CX-DCO reference model is available in the [implementation guide](https://github.com/zharia/computational-xenobiology/blob/main/software/dco_m0/README.md), with [source](https://github.com/zharia/computational-xenobiology/blob/main/software/dco_m0/dco_m0.py) and [contract tests](https://github.com/zharia/computational-xenobiology/blob/main/scripts/test_dco_m0.py). It is a bounded Stage 1 research prototype, not a validated model of life, a physical nervous system or a scientifically specified xenomorphic world.

## Related research software

CX draws on a wider scientific software ecosystem rather than presuming that one simulator can represent every scale or process. The projects below are independently maintained and are included as research references: their methods, architecture and limitations can inform CX investigations.

<div class="cx-software-index-feature">
  <div><span>ILLUSTRATED COLLECTION / 001</span><h2>Research software atlas</h2><p>Explore the research software atlas spanning planetary climate, multicellular organisation, gene regulation, morphogenesis, evolutionary history, agent-based systems, vocal biomechanics, animal hearing, bioacoustics, communication analysis, molecular simulation and numerical methods. Each entry introduces the scientific problem, the project's distinctive contribution and its relevance to CX.</p><a href="related-research-software/">Enter the research software gallery ↗</a></div>
  <div class="cx-software-index-mark" aria-hidden="true"><i></i><b></b><em></em></div>
</div>

### Developmental genetics, morphology and phenotype

- [Research software for genetic networks, development, morphology and phenotype](developmental-genetics-and-phenotype.md) — comparative guide to gene-regulatory network modelling and inference, morphogenesis, cell lineage, population genetics, genealogical simulation and phylogenetic reconstruction.

### CX-COM: communication and information coupling

- [Xenomorphic communication and information coupling](../research/xenomorphic-communication-and-information-coupling.md) — the environment-centred research programme connecting physical channels, biological transduction, adaptive decoding, ecological evolution and reciprocal collective processing. The neural-interface guide below is one comparative toolset within this wider programme.

### Neural communication and biological interfaces

- [Research software for neural communication and biological interfaces](neural-communication-and-interfaces.md) — neural coding, information theory, cross-individual representation alignment, adaptive decoding, brain-to-brain interfaces, neural simulation and electromagnetic tissue modelling.

### Life history, mortality and death

- [Research software for life history, mortality and death](life-history-mortality.md) — comparative guide to cell-population simulators, intracellular signalling frameworks, organism-scale exemplars and survival-analysis libraries.

### Existing CX-related project

- [CerebRL](cerebrl.md) — biologically inspired reinforcement learning, predictive action refinement and cerebellar feedback. Research prototype; MIT-licensed. [Source repository](https://github.com/zharia/CerebRL).

### How inclusion should be interpreted

These projects are maintained independently of CX. Inclusion does not imply endorsement, integration, or validation. Software maturity and scientific validity are separate questions: a mature implementation can encode assumptions that are inappropriate for a particular research question.

For each candidate, inspect its governing models, numerical methods, parameter provenance, verification and validation evidence, uncertainty treatment, maintenance status and licence before reuse.
