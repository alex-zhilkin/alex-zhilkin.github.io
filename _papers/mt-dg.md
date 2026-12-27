---
layout: paper
title: Learning Conformational Free-Energy Differences from Short Multitemperature Molecular Dynamics Simulations
subtitle: MT-dG predicts folding free energies for CLN025 and 37 point mutants from short simulations across ten temperatures.
date: 2026-12-16
last_modified_at: 2026-12-27
preprint: bioRxiv
code_name: MT-dG
code_doi: 10.5281/zenodo.25531361
code_concept_doi: 10.5281/zenodo.25531360
code_license: https://polyformproject.org/licenses/noncommercial/1.0.0
code_languages: [Python, Jupyter Notebook]
dataset_license: https://creativecommons.org/licenses/by-nc/4.0/
predictions: https://raw.githubusercontent.com/MendelsResearchGroup/mt-dg/eae13f9d1f936a2e6b3936f41c80938b975ae674/evaluation/data/figure2_predictions.csv
license: https://creativecommons.org/licenses/by/4.0/
abstract: |-
  Free-energy differences between conformational states govern biomolecular stability and functionality, yet their accurate estimation often requires extensive conformational sampling. Here, we investigate whether exploiting conformational fluctuations sampled by short molecular dynamics (MD) trajectories across multiple temperatures can improve the accuracy and data efficiency of free-energy predictions. We introduce MT-dG, a machine learning framework that learns representations of molecular conformations from unlabeled trajectory frames and relates their fluctuations to reference free-energy differences. Using the peptide CLN025 and its 37 point mutants as a test case, we demonstrate that incorporating information from short MD trajectories substantially improves predictions of folding stability relative to those based on static structures alone. Distributing a fixed simulation budget of 200 ns per peptide across ten temperatures further increased the mean predictive R² from 0.476 to 0.737, even when training labels were available only at the target temperature. Without large-scale pretraining on other proteins, MT-dG achieved the lowest observed mean absolute error across three benchmark comparisons with established stability predictors. These findings highlight the potential of exploiting the temperature dependence of conformational fluctuations for data-efficient free-energy prediction and the rational design of biomolecules with targeted relative conformational stabilities.
---

## Folding free energies at a fixed simulation budget
{: #results }

For CLN025 and 37 point mutants, we compared two ways of allocating 200 ns of molecular dynamics per peptide. Distributing the simulation time across ten temperatures reduced the mean absolute error in predicted folding free energy from 1.655 to 1.147 kJ/mol (31%) relative to sampling only at the target temperature.

### Sampling and evaluation

We used the same predictor and provided training labels only at the target temperature. The single-temperature model used ten pairs of trajectories at that temperature. The multitemperature model used one pair at each of ten temperatures from 340 to 520 K. In each pair, one trajectory started from a folded conformation and the other from an extended conformation.

| Input per peptide | Mean R² | Mean absolute error (kJ/mol) |
|---|---:|---:|
| One minimized folded structure | 0.250 | 2.078 |
| 200 ns at the target temperature | 0.476 | 1.655 |
| 200 ns total across ten temperatures | 0.737 | 1.147 |
{: .mt-dg-results }

For [Figure 2a–b of the bioRxiv preprint](https://www.biorxiv.org/content/10.64898/2026.12.15.774273v1), we held out each test mutant across all ten temperatures. We scored predictions across held-out peptides at each temperature, then averaged the scores across temperatures. The reference values come from simulations of one peptide family. Performance on unrelated proteins remains an open question.

### Code and benchmark data
{: #predictions }

[Download the Figure 2 predictions (CSV)]({{ page.predictions }}). Each of the 380 rows gives the peptide identifier, temperature (K), reference folding free energy and four predictions (kJ/mol). For the comparison above, use the two columns ending in `_target_label`. Compute the error and R² separately at each temperature, then average over the ten temperatures.

- [Figure notebook](https://github.com/MendelsResearchGroup/mt-dg/blob/main/evaluation/paper_figures.ipynb) covers the paper figures and Table 1, with a worked example at 340 K.
- [Evaluation data](https://github.com/MendelsResearchGroup/mt-dg/tree/main/evaluation/data) include the reference values and held-out predictions.
- [Model inputs and weights](https://github.com/MendelsResearchGroup/mt-dg/releases/tag/paper-inputs-v1) include `multi.zip` for the ten-temperature model and one archive per target temperature for the single-temperature comparison. The [data notes](https://github.com/MendelsResearchGroup/mt-dg/blob/main/data/README.md) describe the descriptors and checksums.

The [Zenodo release](https://doi.org/{{ page.code_doi }}) preserves the code, simulation descriptors and model weights used in the preprint. The original MT-dG code uses the [PolyForm Noncommercial 1.0.0 license]({{ page.code_license }}). The original data, predictions and weights use [CC BY-NC 4.0]({{ page.dataset_license }}). See the [repository license](https://github.com/MendelsResearchGroup/mt-dg/blob/main/LICENSE) for third-party terms.

### Related work on CLN025

MT-dG estimates the free-energy difference between folded and unfolded states. In related studies of [CLN025, a variant of Chignolin](/research/chignolin/), we examined [how mutations affect melting temperature](/papers/collective-variable-guided-engineering/) and [how long unfolding takes](/papers/guiding-peptide-kinetics/). An equilibrium free-energy difference alone does not determine that time.
