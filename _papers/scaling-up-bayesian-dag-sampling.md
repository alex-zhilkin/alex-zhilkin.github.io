---
layout: paper
code_name: Gibby
title: Scaling Up Bayesian DAG Sampling
subtitle: UAI 2026 paper on faster Bayesian network structure sampling using efficient single-arc moves and approximate parent-set pruning.
date: 2026-08-06
last_modified_at: 2026-12-19
conference: Conference on Uncertainty in Artificial Intelligence
volume: 337
firstpage: 4949
lastpage: 4971
license: https://creativecommons.org/licenses/by/4.0/
abstract: |-
  Bayesian inference of Bayesian network structures is often performed by sampling directed acyclic graphs along an appropriately constructed Markov chain. We present two techniques to improve sampling. First, we give an efficient implementation of basic moves, which add, delete, or reverse a single arc. Second, we expedite summing over parent sets, an expensive task required for more sophisticated moves: we devise a preprocessing method to prune possible parent sets so as to approximately preserve the sums. Our empirical study shows that our techniques can yield substantial efficiency gains compared to previous methods.
---

## How much faster is a single DAG update?

In [Table 1 of the UAI paper](scaling-up-bayesian-dag-sampling.pdf#page=5), we measured the number of Markov chain steps per microsecond. On PIGS, the largest benchmark network (441 nodes), Gibby ran about 200 times faster than the Giudici and Castelo implementation. This measures the cost of running the chain. Estimating how many steps it needs to converge is a separate question.

The [Gibby repository](https://github.com/Sums-of-Products/gibby) contains the sampler. My [thesis on Markov equivalent DAGs](/papers/bayesian-networks/) examines how the choice of moves affects convergence.
