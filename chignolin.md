---
layout: research
title: Chignolin and CLN025
seo_title: Chignolin and CLN025 | Sequences, structures and folding data
description: Chignolin and CLN025 sequences and structures, with results from our simulations of melting, unfolding and folding free energy (ΔG) in CLN025 mutants.
permalink: /research/chignolin/
last_modified_at: 2026-12-27
subject: Chignolin
---

I work with [CLN025](https://doi.org/10.1021/ja8030533), a variant of [Chignolin](https://doi.org/10.1016/j.str.2004.05.022). Both are ten residues long and fold into a β-hairpin. They differ only at the ends, where CLN025 has tyrosine (Y) in place of glycine (G).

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

In our papers, “wild type” means CLN025. We number the residues from zero, so the P in the fourth position is Pro3.

## What happened when we replaced Pro3?
{: #changes-in-melting-temperature }

Replacing that one proline lowered the melting temperature by about 80 K on average in our simulations. That was the largest drop at any of the seven positions we studied.

We could also pick out Pro3 from [short simulations of wild-type CLN025](/papers/collective-variable-guided-engineering/). We looked for a combination of distances between residues that would tell us whether the peptide was folded. On average, the distances involving Pro3 carried the most weight.

## How long does the peptide stay folded?
{: #time-to-unfold }

At the melting temperature, the peptide spends half its time folded. That could mean many short visits to the folded state or a few long ones.

If you put the two papers side by side, look for the point labelled 3. It’s at the bottom of the [melting temperature plot](/papers/collective-variable-guided-engineering/collective-variable-guided-engineering.pdf#page=5) and near the middle of the [unfolding time plot](/papers/guiding-peptide-kinetics/guiding-peptide-kinetics.pdf#page=4). In the [unfolding study](/papers/guiding-peptide-kinetics/#results), the biggest average speedup came from replacing the very last residue, Tyr9.

## Predicting folding ΔG at 340 K
{: #folding-free-energy-at-a-given-temperature }

The melting temperature gives us one point on the folding free energy curve. It’s where ΔG is zero. In our [MT-dG preprint](/papers/mt-dg/#results), we tried to predict ΔG over a range of temperatures, starting at 340 K.

Running all 200 ns per peptide at 340 K gave a mean absolute error of **2.16 kJ/mol** across CLN025 and 37 mutants. When we kept 20 ns at 340 K and spread the other 180 ns across nine higher temperatures, the error fell to **1.30 kJ/mol**. In both cases we trained the model using reference ΔG values at 340 K only.

The mean absolute error fell at all ten temperatures. One miss is easy to spot on the [ΔG plot](/papers/mt-dg/#folding-curves). At 400 K the two curves for wild-type CLN025 sit on opposite sides of zero. The reference simulations favour the folded state, while MT-dG favours the unfolded one.

### Data from the three studies

[Melting temperature analysis](/software/#collective-variable-guided-engineering) · [Unfolding trajectories and PLUMED inputs](/software/#guiding-peptide-kinetics) · [ΔG predictions](/papers/mt-dg/#predictions) · [Archived MT-dG models](https://zenodo.org/records/25531361)
