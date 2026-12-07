HL.inject(document);

function hairline(figure) {
  const stage = document.querySelector(`[data-figure="${figure.name}"]`);
  stage.dataset.hairline = figure.name;
  const svg = HL.mk("svg", {
    viewBox: "0 15 400 280",
    "aria-hidden": "true"
  }, stage);
  const read = { textContent: "" };
  figure.mount({ stage, svg, read }, figure.range[1]);
}
