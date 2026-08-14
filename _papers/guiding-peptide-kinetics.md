---
layout: paper
title: Guiding Peptide Kinetics via Collective-Variable Tuning of Free-Energy Barriers
subtitle: A CV-FEST and HLDA framework for estimating mutation-dependent changes in peptide conformational kinetics from metastable-state simulations.
kicker: Research Article
authors: Alexander Zhilkin, Muralika Medaparambath, Dan Mendels
venue: Journal of Chemical Theory and Computation
year: 2026
date: 2026-04-20
last_modified_at: 2026-08-14
volume: 22
issue: 9
firstpage: 4573
lastpage: 4580
status: recent paper
system: Chignolin point mutations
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

<div class="key-result" markdown="1">
**Key result in one sentence.** A collective variable learned from short wild-type simulations predicts which Chignolin mutations will accelerate or slow conformational transitions.
</div>

## Abstract

While recent advances in AI have transformed protein structure prediction, protein function is also strongly influenced by the thermodynamic and kinetic features encoded in its underlying free-energy surface. Here, we propose a framework to rationally reshape this landscape in order to control conformational transition rates, built on the Collective Variables for Free Energy Surface Tailoring (CV-FEST) framework, and validate it on point mutations of the miniprotein Chignolin. The framework relies on Harmonic Linear Discriminant Analysis (HLDA)-based collective variables (CVs) constructed from short molecular dynamics trajectories confined to metastable basins, requiring only limited sampling within each basin. Notably, the HLDA CV derived solely from the wild-type system already provides residue-level scores that predict whether mutations at specific positions are likely to accelerate or slow unfolding transitions. Furthermore, we find that the leading HLDA eigenvalue associated with the derived CV, a quantitative measure of the one-dimensional statistical separation between folded and unfolded ensembles, is significantly correlated with transition rates across mutations. Together, these results suggest that kinetic effects of point mutations can be inferred from minimal local sampling, providing a practical route for guiding the engineering of transition rates without exhaustive simulations or large training data sets.

## Overview

This work studies whether mutation-dependent peptide kinetics can be estimated without exhaustively simulating transition events for every candidate mutation. The approach uses molecular dynamics trajectories sampled within folded and unfolded metastable states to construct a collective variable that captures kinetic sensitivity.

The collective variable is constructed with Harmonic Linear Discriminant Analysis (HLDA) and used within the Collective Variables for Free Energy Surface Tailoring (CV-FEST) framework. The central assumption is that local fluctuations inside metastable states contain information about the free-energy barrier separating those states.

## Results

For Chignolin point mutations, the HLDA collective variable derived from the wild-type system produces residue-level scores that identify positions where mutations are expected to accelerate or slow conformational transitions.

The leading HLDA eigenvalue, which measures one-dimensional statistical separation between folded and unfolded ensembles, also correlates with transition rates across mutations. This makes it a compact descriptor of mutation-dependent kinetic behavior.

<figure class="paper-figure">
  <img src="{{ '/assets/img/mfpt-lambda-corr-scatter.png' | relative_url }}" alt="Scatter plot showing the correlation between HLDA lambda and mutation-dependent mean first passage time ratios.">
  <figcaption>
    HLDA λ compared with the logarithm of mutant-to-wild-type mean first passage time ratios. The correlation indicates that the one-dimensional HLDA separation captures mutation-dependent changes in conformational kinetics.
  </figcaption>
</figure>

<figure class="paper-figure">
  <img src="{{ '/assets/img/mean-residue-weight-scatter-plot.png' | relative_url }}" alt="Scatter plot showing residue-level wild-type HLDA scores against mean mutant-to-wild-type mean first passage time ratios.">
  <figcaption>
    Wild-type HLDA residue scores compared with mean mutation effects on transition times. The trend suggests that the wild-type collective variable contains positional information about kinetic sensitivity.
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
- [Dataset snapshot](https://zenodo.org/records/18864706) — version DOI: 10.5281/zenodo.18864706
- [Dataset archive family](https://doi.org/10.5281/zenodo.18864705) — concept DOI: 10.5281/zenodo.18864705

## Reproduction instructions

1. Clone the [code repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics).
2. Create the supplied Conda environment with `conda env create -f environment.yml`, activate `protein-fes`, then run `pip install -e .`.
3. Restore the archived data with `./scripts/unpack_data.sh`.
4. Run the notebooks in `src/paper_plots/` to regenerate the figures. The repository also documents how to regenerate the MFPT inputs from its PLUMED templates.

### Cite the code

For the software and analysis workflow, cite this article and link to the [reproduction repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics). The repository’s `CITATION.cff` specifies the maintainers’ preferred citation.

### Cite the dataset

For the exact archived snapshot used with this work, cite version DOI [10.5281/zenodo.18864706](https://doi.org/10.5281/zenodo.18864706). Concept DOI [10.5281/zenodo.18864705](https://doi.org/10.5281/zenodo.18864705) represents the archive across all versions and is the identifier cited in the published article’s data-availability statement.
