---
layout: paper
title: Learning Conformational Free-Energy Differences from Short Multitemperature Molecular Dynamics Simulations
subtitle: MT-dG predicts folding free energies for CLN025 and 37 point mutants from short simulations across ten temperatures.
date: 2026-12-16
last_modified_at: 2026-12-18
preprint: bioRxiv
license: https://creativecommons.org/licenses/by/4.0/
abstract: |-
  Free-energy differences between conformational states govern biomolecular stability and functionality, yet their accurate estimation often requires extensive conformational sampling. Here, we investigate whether exploiting conformational fluctuations sampled by short molecular dynamics (MD) trajectories across multiple temperatures can improve the accuracy and data efficiency of free-energy predictions. We introduce MT-dG, a machine learning framework that learns representations of molecular conformations from unlabeled trajectory frames and relates their fluctuations to reference free-energy differences. Using the peptide CLN025 and its 37 point mutants as a test case, we demonstrate that incorporating information from short MD trajectories substantially improves predictions of folding stability relative to those based on static structures alone. Distributing a fixed simulation budget of 200 ns per peptide across ten temperatures further increased the mean predictive R² from 0.476 to 0.737, even when training labels were available only at the target temperature. Without large-scale pretraining on other proteins, MT-dG achieved the lowest observed mean absolute error across three benchmark comparisons with established stability predictors. These findings highlight the potential of exploiting the temperature dependence of conformational fluctuations for data-efficient free-energy prediction and the rational design of biomolecules with targeted relative conformational stabilities.
---
