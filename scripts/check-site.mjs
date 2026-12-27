// Check the built site without a network connection or extra packages.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = path => readFileSync(join("_site", path), "utf8");
const pages = readdirSync("_site", { recursive: true }).filter(path => path.endsWith("index.html"));
assert.ok(pages.includes("index.html"), "Missing homepage");
const origin = new URL(read("robots.txt").match(/^Sitemap: (\S+)/m)[1]).origin;
const locations = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
const sitemap = new Set(locations);
assert.equal(sitemap.size, locations.length, "Duplicate page in XML sitemap");
assert.deepEqual(read("sitemap.txt").trimEnd().split(/\r?\n/).sort(), locations.sort(), "Sitemaps disagree");
assert.equal(sitemap.size, pages.length, "List only canonical HTML pages in the sitemap");
const entries = Array.from(read("feed.xml").matchAll(/<entry>([\s\S]*?)<\/entry>/g), m => m[1]);
const feed = new Map(entries.map(entry => [entry.match(/<id>([^<]+)<\/id>/)[1], entry]));
assert.equal(feed.size, entries.length, "Duplicate publication in feed");
let papers = 0;
// A branch-based Pages build once shipped only an uncompiled Sass directive.
const css = read("assets/css/main.css");
assert.doesNotMatch(css, /@(use|forward)\s/, "Uncompiled Sass in the deployed CSS");
assert.match(css, /\.site-header\s*\{/, "Missing header styles");
assert.match(css, /@media\s/, "Missing responsive styles");
for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  assert.ok(existsSync(join("_site/assets/css", url)), `Missing stylesheet asset: ${url}`);
}

const titles = new Set();
let links = 0;
for (const file of pages) {
  const html = read(file);
  assert.ok(html.includes('type="application/atom+xml" href="' + origin + '/feed.xml"'), file);
  assert.match(html, /<link rel="stylesheet" href="\/assets\/css\/main\.css[?"]/, file);
  const preview = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(preview && existsSync(join("_site", new URL(preview).pathname)), "Missing link preview on " + file);
  assert.equal(html.match(/<h1\b/g)?.length, 1, file);
  assert.doesNotMatch(html, /(?:{{|{%)/, file);
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(json, `Missing structured data on ${file}`);
  const graph = JSON.parse(json[1])["@graph"];
  const canonical = new URL(file.replaceAll("\\", "/").replace(/index\.html$/, ""), origin).href;
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), file);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`), file);
  assert.ok(sitemap.has(canonical), `Missing sitemap entry for ${canonical}`);
  const title = html.match(/<title>(.+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title on ${file}`);
  titles.add(title);
  const person = graph.find(node => node["@type"] === "Person");
  assert.ok(person?.name && person.alternateName);
  const website = graph.find(node => node["@type"] === "WebSite");
  assert.equal(website.name, person.name, file);
  assert.ok(html.includes(`property="og:site_name" content="${website.name}"`), file);
  const entity = graph.find(node => node.url === canonical && !["WebSite", "Person"].includes(node["@type"]));
  assert.ok(entity, `Missing page entity for ${file}`);
  if (canonical === origin + "/") {
    assert.equal(entity["@type"], "ProfilePage");
    assert.equal(entity.mainEntity["@id"], person["@id"]);
  }
  if (canonical === origin + "/research/chignolin/") {
    assert.equal(entity.citation.length, 3);
    for (const paper of entity.citation) {
      const path = new URL(paper.url).pathname;
      assert.ok(html.includes('href="' + path), paper.name);
      assert.ok(read(path + "index.html").includes('href="/research/chignolin/"'), paper.name);
    }
  }
  if (canonical === origin + "/software/") {
    const resources = entity.mainEntity.itemListElement;
    assert.equal(resources.length, html.match(/class="pub-links"/g).length);
    for (const { item, url, position } of resources) {
      assert.equal(resources[position - 1].url, url);
      const project = new URL(url);
      assert.ok(html.includes('id="' + project.hash.slice(1) + '"'), url);
      assert.equal(item["@type"], "SoftwareSourceCode");
      assert.ok(html.includes('href="' + item.codeRepository + '"'), item.name);
      const target = new URL(item.citation?.url || item.url);
      const detail = read(target.pathname + "index.html");
      assert.ok(detail.includes('"' + item["@id"] + '"'), item.name);
      if (item.identifier) {
        assert.ok(item.license && item.programmingLanguage.length, item.name);
        assert.equal(item.identifier, "https://doi.org/10.5281/zenodo." + item.url.split("/").at(-1));
        for (const source of [html, detail, read("publications/index.html")]) {
          assert.ok(source.includes('href="' + item.url + '"'), item.name);
        }
      }
      if (item.citation) assert.ok(detail.includes('href="' + project.pathname + project.hash + '"'), url);
    }
  } else if (entity["@type"] === "CollectionPage") {
    const items = entity.mainEntity.itemListElement;
    assert.equal(items.length, html.match(/<article\b/g).length);
    for (const { item } of items) {
      assert.ok(html.includes(item.name), item.name);
      assert.ok(item.author.some(author => author["@id"] === person["@id"]), item.name);
      const target = new URL(item.url);
      assert.equal(target.origin, origin, item.name);
      const detail = read(target.pathname + "index.html");
      const records = JSON.parse(detail.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
      const work = records.find(node => node["@id"] === item["@id"]);
      assert.equal(work?.name, item.name, item.url);
      assert.deepEqual(work.author, item.author, item.url);
      assert.equal(work["@type"], item["@type"], item.url);
    }
  }
  if (["ScholarlyArticle", "Thesis"].includes(entity["@type"])) {
    papers++;
    const authors = entity.author.map(a => a["@id"] === person["@id"] ? person.name : a.name);
    const datasets = graph.filter(node => node["@type"] === "Dataset");
    const software = graph.find(node => node["@type"] === "SoftwareSourceCode");
    if (canonical === origin + "/papers/mt-dg/") {
      assert.equal(authors[0], person.name);
      assert.equal(datasets.length, 1);
      assert.equal(datasets[0].license, "https://creativecommons.org/licenses/by-nc/4.0/");
      assert.equal(datasets[0].isPartOf, software.identifier);
      assert.equal(software.license, "https://polyformproject.org/licenses/noncommercial/1.0.0");
      checkFoldingCurves(html);
    }
    if (canonical === origin + "/papers/guiding-peptide-kinetics/") {
      assert.equal(datasets.length, 2);
      for (const dataset of datasets) assert.equal(dataset.license, "https://creativecommons.org/licenses/by/4.0/");
      assert.equal(software.license, "https://spdx.org/licenses/MIT.html");
    }
    for (const dataset of datasets) {
      const doi = entity.identifier.find(id => id.propertyID === "DOI").value;
      assert.equal(dataset.citation, "https://doi.org/" + doi, dataset.name);
      assert.ok(dataset.creator && dataset.license && html.includes('href="' + dataset.license + '"'), dataset.name);
    }
    const entry = feed.get(canonical);
    assert.ok(entry?.includes('href="' + entity.encoding.contentUrl + '"'), canonical);
    assert.deepEqual(Array.from(entry.matchAll(/<name>([^<]+)<\/name>/g), m => m[1]), authors, file);
    const tags = Array.from(html.matchAll(/name="citation_author" content="([^"]+)"/g), m => m[1]);
    assert.deepEqual(tags, authors, file);
    assert.ok(html.includes(`<p>${authors.join(", ")}</p>`), file);
    const bib = read(html.match(/data-bib="([^"]+)"/)[1]);
    const names = bib.match(/author\s*=\s*\{([^}]+)\}/i)[1].split(/\s+and\s+/);
    assert.deepEqual(names.map(name => name.split(", ").reverse().join(" ")), authors, file);
    assert.doesNotMatch(html, /name="citation_[^"]+" content=""/, file);
    assert.ok(html.includes(`name="citation_title" content="${title}"`), file);
    assert.ok(entity.abstract && html.includes('id="abstract"'), file);
    assert.ok(person.sameAs.includes("https://openalex.org/A5126671621"), file);
    assert.ok(entity.sameAs.some(url => /^https:\/\/openalex\.org\/W\d+$/.test(url)), file);
    const fullText = new URL(entity.encoding.contentUrl);
    assert.equal(new URL(".", fullText).href, canonical, file);
    assert.ok(html.includes(`name="citation_pdf_url" content="${fullText.href}"`), file);
    const pdf = readFileSync(join("_site", fullText.pathname));
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-", file);
    assert.ok(pdf.length < 5000000, `PDF too large for Scholar: ${file}`);
    const ris = read(new URL("citation.ris", canonical).pathname).trim().split(/\r?\n/);
    assert.match(ris[0], /^TY  - (JOUR|CPAPER|UNPB|THES)$/);
    assert.ok(ris.includes("TI  - " + entity.name) && ris.includes("L1  - " + fullText.href), file);
    assert.ok(ris.includes("DA  - " + entity.datePublished.replaceAll("-", "/")), file);
    assert.deepEqual(ris.filter(x => x.startsWith("AU  - ")).map(x => x.slice(6).split(", ").reverse().join(" ")), authors, file);
    assert.equal(ris.at(-1), "ER  -", file);
  }
  const base = new URL(file.replaceAll("\\", "/"), "https://local.test/");
  for (const [, value] of html.matchAll(/\s(?:href|src|data-bib|data-input-url)="([^"]*)"/g)) {
    assert.ok(value, `Empty link on ${file}`);
    const url = new URL(value, base);
    if (url.origin !== base.origin && url.origin !== origin) continue;
    const target = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
    assert.ok(existsSync(join("_site", target)), `${file} links to missing ${value}`);
    if (url.hash && !(target.endsWith(".pdf") && /^#page=[1-9]\d*$/.test(url.hash))) {
      assert.ok(read(target).includes(`id="${url.hash.slice(1)}"`), `Missing anchor ${value}`);
    }
    links++;
  }
}
assert.equal(feed.size, papers, "Feed must cover all papers");
for (const asset of ["client.js", "cpp/lammps.js"]) {
  assert.ok(existsSync(join("_site/assets/vendor/lammps.js", asset)), "Run npm run build:sim first");
}
console.log(`Checked ${pages.length} pages and ${links} local references.`);

function checkFoldingCurves(html) {
  const curves = JSON.parse(readFileSync("_data/mt_dg.json", "utf8"));
  const options = Array.from(html.matchAll(/<option value="([^"]+)" data-values="([^"]+)"/g));
  assert.equal(options.length, 38, "Expected CLN025 and 37 mutants");
  assert.deepEqual(Object.fromEntries(options.map(([, id, data]) => [id, JSON.parse(data)])), curves);
  assert.ok(html.includes('src="/assets/js/folding-curves.js"'));
  const scores = [];
  for (const [id, values] of Object.entries(curves)) {
    assert.equal(values.length, 10, id);
    const mean = values.reduce((sum, [, ref]) => sum + ref, 0) / values.length;
    let residual = 0, total = 0;
    values.forEach(([temperature, ref, pred], i) => {
      assert.equal(temperature, 340 + 20 * i, id);
      for (const v of [ref, pred]) assert.ok(Number.isFinite(v) && v >= -10 && v <= 20, id);
      residual += (pred - ref) ** 2;
      total += (ref - mean) ** 2;
    });
    if (id !== "WT") scores.push(1 - residual / total);
  }
  const meanR2 = scores.reduce((a, b) => a + b) / scores.length;
  assert.equal(meanR2.toFixed(3), "0.895", "Mean within-mutant R² in Figure 2");
  const [, reference, prediction] = curves.WT.find(([t]) => t === 400);
  assert.equal(reference.toFixed(2), "-0.78");
  assert.equal(prediction.toFixed(2), "0.89");
}
