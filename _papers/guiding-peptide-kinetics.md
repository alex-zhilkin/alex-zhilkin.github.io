---
layout: paper
title: Guiding Peptide Kinetics via Collective-Variable Tuning of Free-Energy Barriers
subtitle: Chignolin (CLN025) unfolding kinetics from short molecular dynamics simulations using CV-FEST and HLDA, with code, PLUMED inputs and raw trajectories.
reader_question: What can short simulations tell us about Chignolin unfolding?
reader_summary: In CLN025, a Chignolin variant, a score derived from wild-type simulations tracked the average effect of mutations at each residue. Across individual variants, the separation between folded and unfolded states also correlated with changes in unfolding time.
bibtex: /assets/bib/guiding-peptide-kinetics.bib
authors: Alexander Zhilkin, Muralika Medaparambath, Dan Mendels
venue: Journal of Chemical Theory and Computation
year: 2026
date: 2026-04-20
last_modified_at: 2026-12-17
volume: 22
issue: 9
firstpage: 4573
lastpage: 4580
status: recent paper
system: Chignolin (CLN025) point mutations
trajectory_index: https://doi.org/10.5281/zenodo.21933093
plumed_inputs: https://doi.org/10.5281/zenodo.18866322
methods:
  - CV-FEST
  - HLDA
  - molecular dynamics
  - free-energy surfaces
doi: 10.1021/acs.jctc.6c00418
paper: https://pubs.acs.org/doi/10.1021/acs.jctc.6c00418
arxiv: "2602.19936"
pmcid: PMC13173532
pmid: "42007551"
pmc: https://pmc.ncbi.nlm.nih.gov/articles/PMC13173532/
pubmed: https://pubmed.ncbi.nlm.nih.gov/42007551/
code_name: Guiding peptide kinetics reproduction code
code_repository: https://github.com/MendelsResearchGroup/guiding-peptide-kinetics
dataset_name: Guiding peptide kinetics reproduction dataset
dataset_archive: https://zenodo.org/records/18864706
dataset_doi: 10.5281/zenodo.18864706
dataset_concept_doi: 10.5281/zenodo.18864705
og_image: /assets/img/mfpt-lambda-corr-scatter.png
og_image_alt: Correlation between the HLDA eigenvalue and mutation-dependent mean first passage time ratios.
abstract: >-
  While recent advances in AI have transformed protein structure prediction, protein function is also strongly influenced by the thermodynamic and kinetic features encoded in its underlying free-energy surface. Here, we propose a framework to rationally reshape this landscape in order to control conformational transition rates, built on the Collective Variables for Free Energy Surface Tailoring (CV-FEST) framework, and validate it on point mutations of the miniprotein Chignolin. The framework relies on Harmonic Linear Discriminant Analysis (HLDA)-based collective variables (CVs) constructed from short molecular dynamics trajectories confined to metastable basins, requiring only limited sampling within each basin. Notably, the HLDA CV derived solely from the wild-type system already provides residue-level scores that predict whether mutations at specific positions are likely to accelerate or slow unfolding transitions. Furthermore, we find that the leading HLDA eigenvalue associated with the derived CV, a quantitative measure of the one-dimensional statistical separation between folded and unfolded ensembles, is significantly correlated with transition rates across mutations. Together, these results suggest that kinetic effects of point mutations can be inferred from minimal local sampling, providing a practical route for guiding the engineering of transition rates without exhaustive simulations or large training data sets.
---

## Overview

This work studies whether mutation-dependent peptide kinetics can be estimated without exhaustively simulating transition events for every candidate mutation. The approach uses molecular dynamics trajectories sampled within folded and unfolded metastable states to construct a collective variable that captures kinetic sensitivity.

The collective variable is constructed with Harmonic Linear Discriminant Analysis (HLDA) and used within the Collective Variables for Free Energy Surface Tailoring (CV-FEST) framework. The central assumption is that local fluctuations inside metastable states contain information about the free-energy barrier separating those states.

## Results
{: #results }

The paper reports two comparisons. [Figure 2a]({{ page.pmc }}#fig2) compares residue averages (Pearson’s r = 0.96 at a first-passage threshold of 0.38). [Figure 3a]({{ page.pmc }}#fig3) compares individual variants (r = −0.68 at 0.36). The plots below illustrate the two analyses. For the exact data selections and reported statistics, see the published panels.

[Download the reported correlations and thresholds (CSV)]({{ '/assets/data/chignolin-reported-correlations.csv' | relative_url }}) · [Browse the analysis notebooks](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics/tree/main/src/paper_plots)

<figure class="paper-figure">
  <img loading="lazy" decoding="async" src="{{ '/assets/img/mfpt-lambda-corr-scatter.png' | relative_url }}" alt="Scatter plot showing the correlation between HLDA lambda and mutation-dependent mean first passage time ratios.">
  <figcaption>
    <strong>Individual variants.</strong> The horizontal axis shows how well the collective variable separates folded and unfolded states. The vertical axis shows the log of the wild-type unfolding mean first-passage time (MFPT) divided by the variant’s MFPT. Positive values indicate faster unfolding in the variant.
  </figcaption>
</figure>

<figure class="paper-figure">
  <img loading="lazy" decoding="async" src="{{ '/assets/img/mean-residue-weight-scatter-plot.png' | relative_url }}" alt="Wild-type HLDA score for each residue versus the mean log ratio of wild-type to mutant unfolding times.">
  <figcaption>
    <strong>Residue averages.</strong> Each point represents one position in CLN025. The vertical axis averages the log ratios over the substitutions studied at that position, so a single point can represent several variants.
  </figcaption>
</figure>

## Significance

Protein function is shaped not only by structure, but also by thermodynamics and kinetics: the relative stability of states, the height of free-energy barriers, and the rates of conformational transitions.

By estimating mutation effects from limited metastable-state sampling, the method supports a more efficient simulation-driven design loop: propose mutations, estimate their likely kinetic effect, and prioritize candidates before running more expensive rare-event simulations.

## Technical Takeaways

The main technical point is not only that HLDA separates folded and unfolded states, but that this separation is predictive. The same low-dimensional description that distinguishes metastable ensembles also carries information about transition-rate changes under mutation.

That connects three things that are often treated separately:

- local equilibrium fluctuations inside metastable states
- free-energy barrier shaping through collective variables
- mutation-dependent conformational kinetics

## Links

- [Published paper](https://pubs.acs.org/doi/10.1021/acs.jctc.6c00418)
- [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13173532/) — PMCID: PMC13173532
- [PubMed record](https://pubmed.ncbi.nlm.nih.gov/42007551/) — PMID: 42007551
- [arXiv preprint](https://arxiv.org/abs/2602.19936)
- [DOI](https://doi.org/10.1021/acs.jctc.6c00418)
- [Code repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics)
- [Code and processed data, v1.0](https://zenodo.org/records/18864706) — analysis notebooks, inputs and archived results
- [Raw molecular dynamics trajectories]({{ page.trajectory_index }}) — index, checksums and links to the eight component archives
- [PLUMED files for CLN025]({{ page.plumed_inputs }}) — HLDA collective variables for the Chignolin variants
- [Dataset archive family](https://doi.org/10.5281/zenodo.18864705) — concept DOI: 10.5281/zenodo.18864705

## PLUMED inputs for all 38 systems

[Download the full HLDA input collection (ZIP)]({{ '/assets/data/chignolin-plumed-hlda-38.zip' | relative_url }}) for wild type and all 37 mutants listed in [Table S1 and its continuation](https://doi.org/10.1021/acs.jctc.6c00418.s001). Each folder pairs the PLUMED input with its reference structure. The ZIP includes a checker, expected single-frame results and the original templates. The README documents three atom-range adjustments in the runnable copies.

### Try the wild-type example

[Download the one-frame PLUMED example (ZIP)]({{ '/assets/data/chignolin-plumed-wt.zip' | relative_url }}). With PLUMED installed, unzip the folder and follow the README to evaluate the collective variable on a single CLN025 reference frame. The example includes the expected output so you can check your setup. Estimating unfolding times requires the full analysis.

## Reproduction instructions

1. Clone the [code repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics).
2. Create the supplied Conda environment with `conda env create -f environment.yml`, activate `protein-fes`, then run `pip install -e .`.
3. Restore the archived data with `./scripts/unpack_data.sh`.
4. Run the notebooks in `src/paper_plots/` to regenerate the figures. The repository also documents how to regenerate the MFPT inputs from its PLUMED templates.

### Cite the code

For the software and analysis workflow, cite this article and link to the [reproduction repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics). The repository’s `CITATION.cff` specifies the maintainers’ preferred citation.

### Cite the dataset

For the exact archived snapshot used with this work, cite version DOI [10.5281/zenodo.18864706](https://doi.org/10.5281/zenodo.18864706). Concept DOI [10.5281/zenodo.18864705](https://doi.org/10.5281/zenodo.18864705) represents the archive across all versions and is the identifier cited in the published article’s data-availability statement.
