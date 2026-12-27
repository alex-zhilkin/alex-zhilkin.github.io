---
layout: research
title: Chignolin and CLN025
seo_title: Chignolin and CLN025 | Sequences, structures and folding data
description: Chignolin and CLN025 differ at their two ends. Compare their sequences and PDB structures, then explore folding free energies and unfolding times for CLN025 mutants.
permalink: /research/chignolin/
last_modified_at: 2026-12-27
subject: Chignolin
---

Chignolin is a ten-residue peptide that folds into a β-hairpin. **CLN025 is a variant of Chignolin** with tyrosine (Y) in place of glycine (G) at both ends. The eight residues in between are identical.

<table class="peptide-comparison" aria-label="Peptide sequences and Protein Data Bank structures">
  <thead>
    <tr><th scope="col">Peptide</th><th scope="col">Sequence</th><th scope="col">PDB structures</th></tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Chignolin</th>
      <td><code><strong>G</strong>YDPETGTW<strong>G</strong></code></td>
      <td><a href="https://www.rcsb.org/structure/1UAO">1UAO</a> (NMR)</td>
    </tr>
    <tr>
      <th scope="row">CLN025</th>
      <td><code><strong>Y</strong>YDPETGTW<strong>Y</strong></code></td>
      <td><a href="https://www.rcsb.org/structure/2RVD">2RVD</a> (NMR)<br><a href="https://www.rcsb.org/structure/5AWL">5AWL</a> (X-ray)</td>
    </tr>
  </tbody>
</table>

Honda and colleagues described [Chignolin in 2004](https://doi.org/10.1016/j.str.2004.05.022) and [CLN025 in 2008](https://doi.org/10.1021/ja8030533). In our three studies below, “wild type” means the unmodified CLN025 sequence.

**How stable is the folded state, and how long does it last?** Two peptides can spend the same fraction of time folded even if one switches between states much faster. We studied how substitutions in CLN025 affect three different measurements.

## Folding free energy at a given temperature

The free-energy difference tells us how the folded and unfolded populations compare at equilibrium. In the [MT-dG preprint](/papers/mt-dg/#results), we asked how best to spend 200 ns of simulation time per peptide. Sharing that time across ten temperatures reduced the mean absolute error from 1.655 to 1.147 kJ/mol compared with sampling at one temperature. We tested the model on CLN025 and 37 point mutants.

The [prediction table and notebook](/papers/mt-dg/#predictions) let you compare the models at each temperature. The [MT-dG archive](https://zenodo.org/records/25531361) also includes the simulation descriptors and model weights.

## Changes in melting temperature

At the melting temperature, the folded and unfolded populations are equal in a two-state description. Which positions are most sensitive to substitution? In our [equilibrium stability study](/papers/collective-variable-guided-engineering/), residue weights from harmonic linear discriminant analysis (HLDA) of the wild type tracked the average shift in melting temperature at each position.

The [analysis scripts and example data](/software/#collective-variable-guided-engineering) cover this comparison. The average at a position can hide differences between individual substitutions.

## Time to unfold

To study kinetics, we measured how long it took a folded peptide to reach an unfolding threshold. In our [unfolding study](/papers/guiding-peptide-kinetics/#results), we compared these times with the separation of folded and unfolded ensembles along an HLDA collective variable. The analysis distinguishes a residue-level score from a comparison between individual mutants.

The [PLUMED inputs and trajectory archive](/software/#guiding-peptide-kinetics) serve different purposes. The reference frames let you check the collective variable for each system. Measuring unfolding times requires trajectories.
