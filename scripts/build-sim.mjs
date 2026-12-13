import { cycleInput } from "../assets/js/auxetic-model.js";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const outDir = resolve(root, "assets/vendor");

const copyFile = (src, dest) => {
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest);
};

rmSync(outDir, { recursive: true, force: true });

copyFile(
  resolve(root, "node_modules/lammps.js/dist/client.js"),
  resolve(outDir, "lammps.js/client.js")
);

copyFile(
  resolve(root, "node_modules/lammps.js/dist/cpp/lammps.js"),
  resolve(outDir, "lammps.js/cpp/lammps.js")
);

copyFile(
  resolve(root, "node_modules/lammps.js/LICENSE"),
  resolve(outDir, "lammps.js/LICENSE.txt")
);

writeFileSync(resolve(outDir, "auxetic.lmp"), cycleInput());

console.log("Copied browser simulation dependencies to assets/vendor");
