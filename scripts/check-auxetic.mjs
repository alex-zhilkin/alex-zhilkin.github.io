import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LammpsClient } from "lammps.js/client";
import { setup, drive, measure, coordinates, maxPercent, stepsPerPercent, settleSteps } from "../assets/js/auxetic-model.js";

const client = await LammpsClient.create({ print: () => {} });
function sample() {
  return measure(coordinates(client.syncParticles()));
}
function move(direction, steps) {
  for (const command of drive(direction)) client.runCommand(command);
  client.advance(steps);
}
function check(expected) {
  const { ex, ey, ratio } = sample();
  console.log("Width", ex.toFixed(5), "height", ey.toFixed(5), "effective ratio", ratio?.toFixed(3) ?? "—");
  assert.ok(Math.abs(ey - expected) < 0.00001);
  assert.ok(Math.abs(ex - expected) < 0.002);
  if (expected === 0) assert.equal(ratio, null);
  else assert.ok(Math.abs(ratio + 1) < 0.03);
}

try {
  client.start();
  client.runScript(setup());
  check(0);
  move(1, 6 * stepsPerPercent);
  check(-0.06);
  move(1, (maxPercent - 6) * stepsPerPercent);
  move(0, settleSteps);
  check(-maxPercent/100);
  move(-1, maxPercent * stepsPerPercent);
  move(0, settleSteps);
  check(0);
  client.runScript(readFileSync("_site/assets/vendor/auxetic.lmp", "utf8"));
  assert.equal(client.getCurrentStep(), 2 * (maxPercent * stepsPerPercent + settleSteps));
  check(0);
} finally {
  client.dispose();
}
