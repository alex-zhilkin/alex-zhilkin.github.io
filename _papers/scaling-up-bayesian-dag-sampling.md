---
layout: paper
title: Scaling Up Bayesian DAG Sampling
subtitle: UAI 2026 paper on faster Bayesian network structure sampling using efficient single-arc moves and approximate parent-set pruning.
date: 2026-08-06
last_modified_at: 2026-12-18
conference: Conference on Uncertainty in Artificial Intelligence
volume: 337
firstpage: 4949
lastpage: 4971
abstract: |-
  Bayesian inference of Bayesian network structures is often performed by sampling directed acyclic graphs along an appropriately constructed Markov chain. We present two techniques to improve sampling. First, we give an efficient implementation of basic moves, which add, delete, or reverse a single arc. Second, we expedite summing over parent sets, an expensive task required for more sophisticated moves: we devise a preprocessing method to prune possible parent sets so as to approximately preserve the sums. Our empirical study shows that our techniques can yield substantial efficiency gains compared to previous methods.
---
