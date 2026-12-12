const status = document.querySelector(".citation [role=status]");
if (navigator.clipboard?.writeText) {
  document.querySelectorAll(".citation button").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      status.textContent = "";
      try {
        let value = button.dataset.copy;
        if (button.dataset.bib) {
          const response = await fetch(button.dataset.bib);
          if (!response.ok) throw new Error("Citation unavailable");
          value = await response.text();
        }
        await navigator.clipboard.writeText(value);
        status.textContent = button.dataset.bib ? "BibTeX copied." : "DOI copied.";
      } catch {
        status.textContent = "Couldn’t copy. Use the links above instead.";
      }
    });
  });
}
