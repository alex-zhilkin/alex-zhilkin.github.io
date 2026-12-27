---
layout: paper
title: Learning Conformational Free-Energy Differences from Short Multitemperature Molecular Dynamics Simulations
subtitle: Folding free energies for CLN025 and 37 mutants from 340 to 520 K. Compare the MT-dG predictions with the reference simulations for each peptide.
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

## Where to spend 200 ns of simulation time
{: #results }

To predict folding ΔG at 340 K, we first spent all 200 ns per peptide at 340 K.

That gave us ten pairs of 10 ns trajectories. In each pair, one trajectory started from a folded structure and the other from an extended chain. Then we tried keeping just one pair at 340 K and running the other nine at 20 K intervals from 360 to 520 K.

The mean absolute error at 340 K fell from **2.16 to 1.30 kJ/mol** across CLN025 and 37 point mutants. We used the same predictor and the same 340 K training labels both times. The extra information came from the trajectories at higher temperatures.

### Folding ΔG as a function of temperature
{: #folding-curves }

We define folding ΔG as the free energy of the folded state minus that of the unfolded state. A negative value means the folded state is more populated. For wild-type CLN025 at 400 K, the reference is −0.78 kJ/mol and MT-dG predicts +0.89 kJ/mol. Close to the melting temperature, a small error can change which state we’d expect to see more often.

{% include folding-curves.html %}

For each of the 37 mutants, we compared its predicted curve with its reference curve over all ten temperatures. The mean R² was **0.895**. That measures how well we followed a single peptide as the temperature changed.

### Comparing peptides at the same temperature
{: #sampling-and-evaluation }

We also asked how well the model distinguished one peptide from another at a fixed temperature. We calculated the scores across the 38 peptides at each temperature and then averaged the ten scores. Sampling at ten temperatures reduced the mean absolute error by **31%** compared with running all 200 ns at the target temperature.

| Input per peptide | Mean R² | Mean absolute error (kJ/mol) |
|---|---:|---:|
| One minimized folded structure | 0.250 | 2.078 |
| 200 ns at the target temperature | 0.476 | 1.655 |
| 200 ns total across ten temperatures | 0.737 | 1.147 |
{: .mt-dg-results }

For [Figure 2a–b](mt-dg.pdf#page=9), we left each test peptide out of training at every temperature. All 38 sequences belong to the same family. How well the model would work on unrelated proteins is still an open question.

### Code and benchmark data
{: #predictions }

[Download the Figure 2 predictions (CSV)]({{ page.predictions }}). There’s one row per peptide and temperature. The two columns ending in `_target_label` give the predictions for the 200 ns comparison above, in kJ/mol.

The [notebook](https://github.com/MendelsResearchGroup/mt-dg/blob/main/evaluation/paper_figures.ipynb) works through the 340 K example and reproduces the figures and Table 1 from the [evaluation data](https://github.com/MendelsResearchGroup/mt-dg/tree/main/evaluation/data). In the [model release](https://github.com/MendelsResearchGroup/mt-dg/releases/tag/paper-inputs-v1), `multi.zip` contains the inputs and weights for the ten-temperature model. Each single-temperature model has its own archive. The [data notes](https://github.com/MendelsResearchGroup/mt-dg/blob/main/data/README.md) list the descriptors and checksums.

The [Zenodo release](https://doi.org/{{ page.code_doi }}) preserves the code, simulation descriptors and model weights used in the preprint. The original MT-dG code uses the [PolyForm Noncommercial 1.0.0 license]({{ page.code_license }}). The original data, predictions and weights use [CC BY-NC 4.0]({{ page.dataset_license }}). See the [repository license](https://github.com/MendelsResearchGroup/mt-dg/blob/main/LICENSE) for third-party terms.

### Related work on CLN025

The temperature where ΔG crosses zero is the [melting temperature](/papers/collective-variable-guided-engineering/). We also measured [how long unfolding takes](/papers/guiding-peptide-kinetics/). The proline in [CLN025](/research/chignolin/) is a good example of why we looked at both.
