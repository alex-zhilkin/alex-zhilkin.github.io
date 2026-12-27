// The graph and table use the same ten held-out predictions for each peptide.
const figure = document.querySelector("#dg-curves");
const picker = figure.querySelector("select");
const rows = figure.querySelectorAll("tbody tr");
const series = figure.querySelectorAll("svg g");

function showPeptide() {
  const option = picker.selectedOptions[0];
  const values = JSON.parse(option.dataset.values);
  figure.querySelector("summary span").textContent = option.text;
  figure.querySelector("title").textContent = "Reference and predicted folding ΔG for " +
    option.text + " from 340 to 520 K. The table below gives all ten values.";

  // The SVG spans 340–520 K horizontally and +20 to −10 kJ/mol vertically.
  series.forEach((group, column) => {
    const markers = group.querySelectorAll("circle, rect");
    const points = values.map((sample, i) => {
      const value = sample[column + 1];
      const x = (sample[0] - 340) * 3;
      const y = (20 - value) * 8;
      markers[i].setAttribute("transform", `translate(${x} ${y})`);
      rows[i].cells[column + 1].textContent = value.toFixed(2).replace("-", "−");
      return `${x},${y}`;
    });
    group.querySelector("polyline").setAttribute("points", points.join(" "));
  });
}

showPeptide();
picker.addEventListener("change", showPeptide);
figure.querySelector(".dg-plot").hidden = false;
