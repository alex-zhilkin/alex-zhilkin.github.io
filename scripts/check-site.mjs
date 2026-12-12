// Check the built site without a network connection or extra packages.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = path => readFileSync(join("_site", path), "utf8");
const pages = readdirSync("_site", { recursive: true }).filter(path => path.endsWith("index.html"));
assert.ok(pages.includes("index.html"), "Missing homepage");
let links = 0;
for (const file of pages) {
  const html = read(file);
  assert.equal(html.match(/<h1\b/g)?.length, 1, file);
  assert.doesNotMatch(html, /(?:{{|{%)/, file);
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(json, `Missing structured data on ${file}`);
  JSON.parse(json[1]);
  const base = new URL(file.replaceAll("\\", "/"), "https://local.test/");
  for (const [, value] of html.matchAll(/\s(?:href|src|data-bib|data-input-url)="([^"]*)"/g)) {
    assert.ok(value, `Empty link on ${file}`);
    const url = new URL(value, base);
    if (url.origin !== base.origin) continue;
    const target = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
    assert.ok(existsSync(join("_site", target)), `${file} links to missing ${value}`);
    if (url.hash) {
      assert.ok(read(target).includes(`id="${url.hash.slice(1)}"`), `Missing anchor ${value}`);
    }
    links++;
  }
}
for (const asset of ["client.js", "cpp/lammps.js"]) {
  assert.ok(existsSync(join("_site/assets/vendor/lammps.js", asset)), "Run npm run build:sim first");
}
console.log(`Checked ${pages.length} pages and ${links} local references.`);
