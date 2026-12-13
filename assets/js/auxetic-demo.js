import { initial, cells, columns, rows, stepsPerPercent, settleSteps, maxPercent,
  setup, drive, coordinates, measure } from "./auxetic-model.js";

const element = id => document.getElementById(id);
const canvas = element("network");
const ctx = canvas.getContext("2d");
const button = element("sim-start");
const reset = element("sim-reset");
const slider = element("compression");
const status = element("sim-status");
let points = initial;

// Keep the camera and reference bounds fixed, even as the sample shrinks.
function draw() {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = Math.min((width - 30) / (2 * columns), (height - 56) / (2 * rows));
  const unit = canvas.width / width;
  ctx.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2);
  ctx.clearRect(-width/2, -height/2, width, height);
  const w = columns * scale, h = rows * scale;
  ctx.strokeStyle = "#79939f";
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1;
  ctx.strokeRect(-w, -h, w*2, h*2);
  ctx.setLineDash([]);

  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1, scale * 0.065);
  ctx.strokeStyle = "#075674";
  cells.forEach((cell, i) => {
    ctx.beginPath();
    for (const id of cell) {
      const p = points[id];
      ctx.lineTo(p.x * scale, -p.y * scale);
    }
    ctx.closePath();
    ctx.fillStyle = (Math.floor(i / columns) + i % columns) % 2 ? "#83c1d3" : "#247d9a";
    ctx.fill();
    ctx.stroke();
  });

  const edge = Math.max(...points.map(p => p.y)) * scale;
  ctx.fillStyle = "#133f52";
  for (const sign of [-1, 1]) {
    const y = sign * edge;
    ctx.fillRect(-w - 5, y - 1.25, 2*w + 10, 2.5);
    const releasing = target < travel;
    for (const x of [-w*0.66, 0, w*0.66]) {
      const tip = y + sign * (releasing ? 21 : 4);
      const base = y + sign * (releasing ? 14 : 11);
      ctx.fillRect(x-1, y+sign*(releasing ? 4 : 9), 2, sign*12);
      ctx.beginPath();
      ctx.moveTo(x, tip);
      ctx.lineTo(x-5, base);
      ctx.lineTo(x+5, base);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#faf9f5";
  ctx.strokeStyle = "#133f52";
  ctx.lineWidth = Math.max(1, scale*0.06);
  for (const {x, y} of points) {
    ctx.beginPath();
    ctx.arc(x*scale, -y*scale, Math.max(1.6, scale*0.115), 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();
  }
}

new ResizeObserver(() => {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  draw();
}).observe(canvas);

function display(frame) {
  points = frame;
  const { ex, ey, ratio } = measure(points);
  const percent = x => (Math.abs(x) < 0.0005 ? "0.0" : (100*x).toFixed(1).replace("-", "−")) + "%";
  element("sim-height").textContent = percent(ey);
  element("sim-width").textContent = percent(ex);
  element("sim-ratio").textContent = ratio === null ? "—" : ratio.toFixed(2).replace("-", "−");
  draw();
}

// Positions always come from LAMMPS. The slider controls how long the
// boundary particles travel, never the x coordinates or the reported ratio.
let client, loading = false;
let travel = 0, target = 0, settling = 0, direction = 0;
let frameId = 0, previous = 0;
function controls(label, text) {
  button.textContent = label;
  status.textContent = text;
  button.disabled = loading;
  reset.disabled = loading || points === initial;
}

function setTarget(percent) {
  slider.value = percent;
  target = Math.round(percent * stepsPerPercent);
  const label = percent.toFixed(1) + "%";
  element("sim-target").textContent = label;
  slider.setAttribute("aria-valuetext", label);
}

function cancel() {
  cancelAnimationFrame(frameId);
  frameId = 0;
  previous = 0;
}

function failed(error) {
  console.error(error);
  cancel();
  client?.dispose();
  client = null;
  loading = false;
  travel = settling = direction = 0;
  display(initial);
  setTarget(0);
  controls("Retry", "Couldn’t run LAMMPS. Check your connection and WebAssembly support.");
}

function advance(now) {
  try {
    const elapsed = previous ? Math.min(50, now - previous) : 16;
    previous = now;
    const next = Math.sign(target - travel);
    if (next !== direction) {
      direction = next;
      for (const command of drive(direction)) client.runCommand(command);
      if (!direction) controls("Pause", "Settling");
    }
    if (direction) {
      const n = Math.min(Math.abs(target - travel), Math.max(1, Math.round(elapsed * 2.4)));
      client.advance(n);
      travel += n * direction;
      settling = settleSteps;
    } else if (settling) {
      const n = Math.min(settling, 180);
      client.advance(n);
      settling -= n;
    }
    display(coordinates(client.syncParticles()));
    if (travel !== target || settling) {
      frameId = requestAnimationFrame(advance);
    } else {
      cancel();
      controls(travel ? "Release" : "Compress", travel ? "Compression held" : "Released");
    }
  } catch (error) { failed(error); }
}

async function move() {
  if (loading) return;
  if (!client) {
    loading = true;
    controls("Loading…", "Starting LAMMPS");
    try {
      const { LammpsClient } = await import("../vendor/lammps.js/client.js");
      client = await LammpsClient.create({ print: () => {} });
      client.start();
      client.runScript(setup());
      display(coordinates(client.syncParticles()));
      loading = false;
    } catch (error) { failed(error); return; }
  }
  controls("Pause", target > travel ? "Compressing" : target < travel ? "Releasing" : "Settling");
  if (!frameId) frameId = requestAnimationFrame(advance);
}

button.addEventListener("click", () => {
  if (frameId) {
    cancel();
    controls("Resume", "Paused");
  } else {
    if (travel === target && !settling) setTarget(travel ? 0 : maxPercent);
    move();
  }
});

slider.max = maxPercent;
slider.addEventListener("input", () => {
  setTarget(slider.valueAsNumber);
  move();
});
reset.addEventListener("click", () => {
  cancel();
  try {
    client.runScript(setup());
    direction = travel = settling = 0;
    setTarget(0);
    display(initial);
    controls("Compress", "Ready");
  } catch (error) { failed(error); }
});
setTarget(0);
slider.disabled = button.disabled = false;
