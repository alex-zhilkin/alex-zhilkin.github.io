---
layout: paper
code_name: CV-guided free-energy surface engineering
title: Collective Variable-Guided Engineering of the Free-Energy Surface of a Small Peptide
subtitle: How collective variables derived from short simulations of CLN025 help identify mutations that stabilize or destabilize the folded state.
date: 2026-07-10
last_modified_at: 2026-12-27
volume: 66
issue: 14
firstpage: 8465
lastpage: 8473
pmid: "42430724"
pmcid: PMC13418176
pubmed: https://pubmed.ncbi.nlm.nih.gov/42430724/
license: https://creativecommons.org/licenses/by/4.0/
abstract: |-
  Engineering the free-energy surfaces (FES) of proteins and peptides is central to controlling conformational ensembles and their responses to perturbations. However, predicting how chemical modifications such as point mutations reshape the FES and shift conformational equilibria remains challenging, particularly in data-scarce settings. Building on the Collective Variables for Free-Energy Surface Tailoring (CV-FEST) framework, we develop a computational approach that leverages short, unbiased molecular dynamics trajectories to guide mutation analysis. Using the ten-residue β-hairpin CLN025 and a systematic library of its single-point mutants, we apply Harmonic Linear Discriminant Analysis (HLDA) to extract collective variables from the conformational data. We find that the HLDA eigenvector learned solely from short wild-type trajectories provides residue-level insights into the propensity of mutations at specific positions to thermodynamically stabilize or destabilize the folded state. Extending this analysis, we show that shifts in the leading HLDA eigenvalue across mutants, a measure of changes in separability between the conformational ensembles along the HLDA coordinate, correlate strongly with mutation-induced changes in the free-energy difference between states, as reflected in melting temperatures. Benchmarked against Replica-Exchange Molecular Dynamics simulations, these findings suggest a promising and computationally affordable route toward guiding the engineering of biomolecular free-energy landscapes.
---

## Which positions affect Chignolin stability?

We used short simulations of [CLN025, a variant of Chignolin](/research/chignolin/), to assign a weight to each residue. Positions with larger weights tended to show larger drops in melting temperature when mutated. In [Figure 3](collective-variable-guided-engineering.pdf#page=5), the correlation between residue weight and the mean melting-temperature shift at each position was −0.98. The individual results for the 36 substitutions appear separately in Figure S11.

The [analysis repository](https://github.com/MendelsResearchGroup/CV-guided-FES-engineering) contains the simulation inputs and HLDA scripts. Two related studies examine [folding free energies across temperatures with MT-dG](/papers/mt-dg/) and [the time it takes a peptide to unfold](/papers/guiding-peptide-kinetics/).
