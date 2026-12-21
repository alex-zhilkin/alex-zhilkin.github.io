---
layout: research
title: Chignolin (CLN025) folding and unfolding
seo_title: Chignolin (CLN025) folding and unfolding | Alexander Zhilkin
description: Compare three molecular dynamics studies of Chignolin mutations. Find MT-dG folding free energies, melting temperature shifts, unfolding times, code and data.
permalink: /research/chignolin/
last_modified_at: 2026-12-21
subject: Chignolin
---

**How stable is a folded peptide, and how long does it stay folded?** Two peptides can spend the same fraction of time folded even if one switches between states much faster. That distinction runs through three studies of CLN025, a ten-residue variant of Chignolin that folds into a β-hairpin.

## Folding free energy at a given temperature

The free-energy difference tells us how the folded and unfolded populations compare at equilibrium. In the [MT-dG preprint](/papers/mt-dg/#results), we asked how best to spend 200 ns of simulation time per peptide. Sharing that time across ten temperatures reduced the mean absolute error from 1.655 to 1.147 kJ/mol compared with sampling at one temperature. We tested the model on CLN025 and 37 point mutants.

The [prediction table and notebook](/papers/mt-dg/#predictions) let you compare the models at each temperature. The test holds out each mutant across temperatures, so it measures generalization within this peptide family.

## Changes in melting temperature

At the melting temperature, the folded and unfolded populations are equal in a two-state description. Which positions are most sensitive to substitution? In our [equilibrium stability study](/papers/collective-variable-guided-engineering/), residue weights from harmonic linear discriminant analysis (HLDA) of the wild type tracked the average shift in melting temperature at each position.

The [analysis scripts and example data](/software/#collective-variable-guided-engineering) cover this comparison. The average at a position can hide differences between individual substitutions.

## Time to unfold

To study kinetics, we measured how long it took a folded peptide to reach an unfolding threshold. In our [unfolding study](/papers/guiding-peptide-kinetics/#results), we compared these times with the separation of folded and unfolded ensembles along an HLDA collective variable. The analysis distinguishes a residue-level score from a comparison between individual mutants.

The [PLUMED inputs and trajectory archive](/software/#guiding-peptide-kinetics) serve different purposes. The reference frames let you check the collective variable for each system. Measuring unfolding times requires trajectories.
