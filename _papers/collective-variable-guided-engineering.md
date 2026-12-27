---
layout: paper
code_name: CV-guided free-energy surface engineering
title: Collective Variable-Guided Engineering of the Free-Energy Surface of a Small Peptide
subtitle: We compared seven positions in CLN025 to see where a single substitution made the biggest difference to the melting temperature.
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

## Where does a substitution matter most?
{: #which-positions-affect-chignolin-stability }

There are seven points in [Figure 3](collective-variable-guided-engineering.pdf#page=5), one for each position we studied. The two coordinates of each point come from very different simulations.

For the horizontal axis, we only needed short simulations of [wild-type CLN025](/research/chignolin/). We used harmonic linear discriminant analysis (HLDA) to find a combination of distances that distinguished folded structures from unfolded ones. Each residue’s score is the mean absolute weight of the distances involving that residue.

For the vertical axis, we ran replica exchange simulations of 36 mutants, estimated their melting temperatures and averaged the shifts at each position. The larger the weight, the further the melting temperature tended to fall (Pearson’s r = −0.98). Pro3 had the largest weight and the largest average drop.

The seven points hide quite a bit of variation. Figure S11 in the supporting information shows all 36 substitutions separately. The [analysis scripts and example data](https://github.com/MendelsResearchGroup/CV-guided-FES-engineering) are on GitHub.

We also used these simulations as the reference for [folding ΔG predictions with MT-dG](/papers/mt-dg/#folding-curves). The ordering of the seven positions changed when we looked at [how long CLN025 takes to unfold](/papers/guiding-peptide-kinetics/#results).
