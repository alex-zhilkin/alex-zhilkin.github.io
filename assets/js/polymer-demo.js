const root = document.getElementById("polymer-sim");
const canvas = document.getElementById("polymer-canvas");
const ctx = canvas.getContext("2d");
const button = document.getElementById("sim-start");
const message = document.getElementById("sim-status");
const state = document.getElementById("sim-state");
const radius = document.getElementById("sim-rg");
const distance = document.getElementById("sim-e2e");
const step = document.getElementById("sim-step");

let points = [];
let paused = false;
let running = false;
let resume = null;

function draw() {
  if (!points.length) return;
  const { width, height } = canvas;
  if (!width || !height) return;
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  // Keep the entire unwrapped chain in view, including its endpoints.
  const halfWidth = Math.max(14, Math.max(...xs) + 1, -Math.min(...xs) + 1);
  const halfHeight = Math.max(5, Math.max(...ys) + 1, -Math.min(...ys) + 1);
  const scale = Math.min(width / (2 * halfWidth), height / (2 * halfHeight));
  ctx.setTransform(scale, 0, 0, -scale, width / 2, height / 2);
  ctx.clearRect(-width / scale, -height / scale, 2 * width / scale, 2 * height / scale);
  ctx.beginPath();
  for (const { x, y } of points) ctx.lineTo(x, y);
  ctx.lineWidth = 0.16;
  ctx.strokeStyle = "#7185ac";
  ctx.stroke();
  points.forEach(({ x, y }, i) => {
    const end = i === 0 || i === points.length - 1;
    const gradient = ctx.createRadialGradient(x - .13, y + .16, 0, x, y, .4);
    gradient.addColorStop(0, "#fff");
    gradient.addColorStop(.35, end ? "#82aeff" : "#ffab67");
    gradient.addColorStop(.82, end ? "#2453df" : "#f45918");
    gradient.addColorStop(1, end ? "#1637a4" : "#c2380b");
    ctx.beginPath();
    ctx.arc(x, y, .4, 0, 2 * Math.PI);
    ctx.fillStyle = gradient;
    ctx.fill();
  });
}

new ResizeObserver(() => {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  draw();
}).observe(canvas);

function showFrame({ particles, step: timestep }) {
  const { positions, ids, count } = particles;
  // LAMMPS may reorder atoms internally. The input bonds consecutive IDs.
  points = Array.from({ length: count }, (_, i) => ({
    id: ids[i], x: positions[i * 3], y: positions[i * 3 + 1]
  })).sort((a, b) => a.id - b.id);
  const cx = points.reduce((sum, p) => sum + p.x, 0) / count;
  const cy = points.reduce((sum, p) => sum + p.y, 0) / count;
  const rg = Math.sqrt(points.reduce((sum, p) => sum + (p.x - cx) ** 2 + (p.y - cy) ** 2, 0) / count);
  const gap = Math.hypot(points[0].x - points.at(-1).x, points[0].y - points.at(-1).y);
  radius.textContent = rg.toFixed(2);
  distance.textContent = gap.toFixed(2);
  state.textContent = rg < 3 && gap < 8 ? "Compact" : rg > 4.25 || gap > 12 ? "Extended" : "Fluctuating";
  step.textContent = timestep.toLocaleString();
  draw();
}

function setPaused(value) {
  paused = value;
  button.textContent = paused ? "Resume" : "Pause";
  message.textContent = paused ? "Simulation paused" : "Running locally";
  if (!paused) resume?.();
}

async function run() {
  let client;
  button.disabled = true;
  message.textContent = "Loading LAMMPS…";
  try {
    const [{ LammpsClient }, input] = await Promise.all([
      import("../vendor/lammps.js/client.js"),
      fetch(root.dataset.inputUrl)
    ]);
    if (!input.ok) throw new Error("Could not load the polymer input");
    const script = await input.text();
    client = await LammpsClient.create({ print: () => {} });
    client.start();
    await client.runScriptAsync(script, async (frame) => {
      if (!running) {
        running = true;
        root.classList.add("started");
        button.disabled = false;
        setPaused(false);
      }
      showFrame(frame);
      await new Promise(requestAnimationFrame);
      if (paused) {
        await new Promise(resolve => { resume = resolve; });
        resume = null;
      }
    }, { every: 24, copy: true, wrapped: false });
    message.textContent = "Simulation complete";
    button.textContent = "Run again";
  } catch (error) {
    console.error(error);
    message.textContent = "Couldn’t run the simulation. Check your connection and WebAssembly support.";
    button.textContent = "Try again";
  } finally {
    running = false;
    button.disabled = false;
    client?.dispose();
  }
}

button.disabled = false;
button.addEventListener("click", () => {
  if (running) setPaused(!paused);
  else run();
});
