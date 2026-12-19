---
layout: paper
code_name: EMCi
title: Enhancing Bayesian Network Discovery by Sampling Markov Equivalent DAGs
subtitle: University of Helsinki master’s thesis on using a Markov Equivalent Step to accelerate Bayesian network structure discovery.
date: 2025-02-27
last_modified_at: 2026-12-19
institution: University of Helsinki
license: https://creativecommons.org/licenses/by/4.0/
abstract: |-
  Inferring the structure of Bayesian networks from data plays a pivotal role in uncovering associations and dependencies within complex systems. Markov Chain Monte Carlo (MCMC) methods are popular for this task, as they allow computationally feasible exploration of the vast space of possible network structures by sampling from the posterior distribution. However, these methods often suffer from slow convergence, highlighting the need for more sophisticated “steps” within the Markov chain.

  Building on a recently developed polynomial-time algorithm for counting and sampling Markov equivalent Directed Acyclic Graphs (DAGs), this thesis introduces the novel use of a Markov Equivalent Step (MES) within Bayesian structure discovery MCMC, leveraging the polynomial complexity of the step to improve convergence by increasing the probability of escaping local maxima and enabling a more comprehensive exploration of the posterior distribution. Experiments on small benchmark networks demonstrate that incorporating MES significantly accelerates convergence, particularly when combined with the powerful New Edge Reversal step. Furthermore, we integrate MES into the more modern Partition MCMC framework, hypothesizing that sampling an equivalent DAG can lead to distinct partitions and larger transitions within the domain of network structures, thereby enabling better exploration of the search space. Finally, testing on a larger, more challenging network shows that Partition MCMC with MES outperforms basic MCMC methods, suggesting that MES-based approaches offer a promising direction for scalable and robust Bayesian network structure learning.
---

## What changes in a Markov Equivalent Step?

Two directed acyclic graphs can imply the same conditional independences while differing in the directions of several edges. A Markov Equivalent Step samples another graph from that equivalence class. The next local move can then reach a different set of graphs.

I tested this idea in structure MCMC and Partition MCMC. In [Chapter 7](bayesian-networks.pdf#page=45), I discuss how the extra move affected convergence. The [EMCi code](https://github.com/Sums-of-Products/emci) accompanies the thesis. Our [UAI paper on Bayesian DAG sampling](/papers/scaling-up-bayesian-dag-sampling/) studies the computational cost of individual updates.
