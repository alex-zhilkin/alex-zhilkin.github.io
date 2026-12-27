---
layout: paper
title: Guiding Peptide Kinetics via Collective-Variable Tuning of Free-Energy Barriers
subtitle: How substitutions at seven positions in CLN025 affected unfolding times, with our analysis code, PLUMED inputs and archived trajectories.
reader_question: Which substitutions sped up unfolding?
reader_summary: The largest average speedup was at Tyr9, the last residue in CLN025. We could identify that site from short simulations of the wild type alone.
bibtex: /assets/bib/guiding-peptide-kinetics.bib
authors: Alexander Zhilkin, Muralika Medaparambath, Dan Mendels
venue: Journal of Chemical Theory and Computation
year: 2026
date: 2026-04-20
last_modified_at: 2026-12-27
volume: 22
issue: 9
firstpage: 4573
lastpage: 4580
status: recent paper
system: CLN025 point mutations
trajectory_index: https://doi.org/10.5281/zenodo.21933093
plumed_inputs: https://doi.org/10.5281/zenodo.18866322
dataset_license: https://creativecommons.org/licenses/by/4.0/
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
code_doi: 10.5281/zenodo.18864706
code_concept_doi: 10.5281/zenodo.18864705
code_license: https://spdx.org/licenses/MIT.html
code_languages: [Python, Jupyter Notebook, Shell]
og_image: /assets/img/mfpt-lambda-corr-scatter.png
og_image_alt: Correlation between the HLDA eigenvalue and mutation-dependent mean first passage time ratios.
license: https://creativecommons.org/licenses/by/4.0/
abstract: >-
  While recent advances in AI have transformed protein structure prediction, protein function is also strongly influenced by the thermodynamic and kinetic features encoded in its underlying free-energy surface. Here, we propose a framework to rationally reshape this landscape in order to control conformational transition rates, built on the Collective Variables for Free Energy Surface Tailoring (CV-FEST) framework, and validate it on point mutations of the miniprotein Chignolin. The framework relies on Harmonic Linear Discriminant Analysis (HLDA)-based collective variables (CVs) constructed from short molecular dynamics trajectories confined to metastable basins, requiring only limited sampling within each basin. Notably, the HLDA CV derived solely from the wild-type system already provides residue-level scores that predict whether mutations at specific positions are likely to accelerate or slow unfolding transitions. Furthermore, we find that the leading HLDA eigenvalue associated with the derived CV, a quantitative measure of the one-dimensional statistical separation between folded and unfolded ensembles, is significantly correlated with transition rates across mutations. Together, these results suggest that kinetic effects of point mutations can be inferred from minimal local sampling, providing a practical route for guiding the engineering of transition rates without exhaustive simulations or large training data sets.
---

## What can we learn before the peptide unfolds?
{: #overview }

Waiting for a folded peptide to unfold once can take a long time. To estimate a mean unfolding time, we need many such events. We wanted to know how much we could infer about a mutation from the much shorter stretches of motion within each state.

We started with short simulations of folded and unfolded CLN025. Harmonic linear discriminant analysis (HLDA) gave us a weighted combination of distances that separates the two sets of structures. We then checked what those weights told us about unfolding times, which we estimated separately using short-time infrequent metadynamics.

## Unfolding times across mutants
{: #results }

For each mutant, we measured how well the HLDA collective variable separated its folded and unfolded structures. Mutants with a clearer separation generally took longer to unfold. In [Figure 3a]({{ page.pmc }}#fig3), the correlation with the log ratio of unfolding times was −0.68 at a first-passage threshold of 0.36 nm.

<figure class="paper-figure">
  <img loading="lazy" decoding="async" src="{{ '/assets/img/mfpt-lambda-corr-scatter.png' | relative_url }}" alt="Scatter plot showing the correlation between HLDA lambda and mutation-dependent mean first passage time ratios.">
  <figcaption>
    <strong>One point per mutant.</strong> The vertical axis shows log(MFPT<sub>WT</sub> / MFPT<sub>mutant</sub>), where MFPT is the mean first-passage time. A point above zero means the mutant unfolded faster.
  </figcaption>
</figure>

We also tried using just the wild type. For each residue, we took the mean absolute HLDA weight of the distances involving it. We compared that score with the average log ratio for substitutions at the same position. The correlation across the seven positions was 0.96 at a threshold of 0.38 nm ([Figure 2a]({{ page.pmc }}#fig2)).

<figure class="paper-figure">
  <img loading="lazy" decoding="async" src="{{ '/assets/img/mean-residue-weight-scatter-plot.png' | relative_url }}" alt="Wild-type HLDA score for each residue versus the mean log ratio of wild-type to mutant unfolding times.">
  <figcaption>
    <strong>One point per position.</strong> We calculated the horizontal coordinate entirely from simulations of wild-type CLN025. Each vertical coordinate averages several substitutions.
  </figcaption>
</figure>

The plots here illustrate the two comparisons. The [reported correlations and thresholds (CSV)]({{ '/assets/data/chignolin-reported-correlations.csv' | relative_url }}) refer to the published panels. The [analysis notebooks](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics/tree/main/src/paper_plots) show which data went into each panel.

## What the average leaves out
{: #interpretation }

Every substitution at Tyr9 gets the same wild-type score. To distinguish two substitutions at that site, we needed the short trajectories of the individual mutants.

The position that mattered most also depended on what we measured. [Pro3](/research/chignolin/) had the largest average drop in [melting temperature](/papers/collective-variable-guided-engineering/), whereas Tyr9 had the largest average acceleration of unfolding. We looked at the equilibrium side of this question in more detail in [our work on folding free energies](/papers/mt-dg/).

## Links

- [Published paper](https://pubs.acs.org/doi/10.1021/acs.jctc.6c00418)
- [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13173532/) — PMCID: PMC13173532
- [PubMed record](https://pubmed.ncbi.nlm.nih.gov/42007551/) — PMID: 42007551
- [arXiv preprint](https://arxiv.org/abs/2602.19936)
- [DOI](https://doi.org/10.1021/acs.jctc.6c00418)
- [Code repository](https://github.com/MendelsResearchGroup/guiding-peptide-kinetics)
- [Code and processed data, v1.0](https://zenodo.org/records/18864706) — analysis notebooks, inputs and archived results
- [Raw molecular dynamics trajectory index]({{ page.trajectory_index }}) — checksums and links to the eight component archives ([CC BY 4.0]({{ page.dataset_license }}))
- [PLUMED files for CLN025]({{ page.plumed_inputs }}) — HLDA collective variables for the variants ([CC BY 4.0]({{ page.dataset_license }}))
- [All versions of the code archive](https://doi.org/10.5281/zenodo.18864705)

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

### Cite the archived release

For the exact archived snapshot used with this work, cite version DOI [10.5281/zenodo.18864706](https://doi.org/10.5281/zenodo.18864706). Concept DOI [10.5281/zenodo.18864705](https://doi.org/10.5281/zenodo.18864705) represents the archive across all versions and is the identifier cited in the published article’s data-availability statement.
