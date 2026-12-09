// Builds every project card on the site from projects.json:
//   - index.html: Selected Work (<!-- cards:work -->) and AI Builds (<!-- cards:ai -->)
//   - each case study's See more work (<!-- cards:more -->): the other visible case studies
//   - each case study's robots noindex tag: present only when the project is hidden
//   - sitemap.xml: the homepage plus every visible project
//
// Usage (from the repo root):
//   node scripts/build-cards.mjs           write the files
//   node scripts/build-cards.mjs --check   change nothing; exit 1 if any file is out of date
//
// No dependencies; the site stays plain static HTML.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = posix.dirname(posix.dirname(fileURLToPath(import.meta.url)));
const check = process.argv.includes("--check");
const data = JSON.parse(readFileSync(posix.join(root, "projects.json"), "utf8"));
const projects = data.projects;

const ids = new Set();
for (const p of projects) {
  for (const k of ["id", "kind", "href", "title", "summary", "year", "role", "thumb"]) {
    if (p[k] === undefined) throw new Error(`projects.json: ${p.id || "?"} is missing "${k}"`);
  }
  if (ids.has(p.id)) throw new Error(`projects.json: duplicate id ${p.id}`);
  ids.add(p.id);
  if (!["case-study", "ai-build"].includes(p.kind)) throw new Error(`projects.json: ${p.id} has unknown kind ${p.kind}`);
  const thumbFile = posix.join(root, p.thumb.src.split("?")[0]);
  if (!existsSync(thumbFile)) throw new Error(`projects.json: ${p.id} thumbnail not found: ${p.thumb.src}`);
  if (!existsSync(posix.join(root, p.href, "index.html"))) throw new Error(`projects.json: ${p.id} page not found: ${p.href}index.html`);
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = s => esc(s).replace(/"/g, "&quot;");

// fromDir: the directory of the page the card sits on, relative to the repo root ("" for the root).
const rel = (fromDir, target) => {
  const [path, query] = target.split("?");
  let r = fromDir ? posix.relative(fromDir, path) : path;
  if (path.endsWith("/") && !r.endsWith("/")) r += "/";
  return query ? `${r}?${query}` : r;
};

// imgOrder matches each page's existing markup so a rebuild with no data change is a no-op.
function card(p, fromDir, imgOrder) {
  const src = escAttr(rel(fromDir, p.thumb.src));
  const size = `width="${p.thumb.width}" height="${p.thumb.height}"`;
  const img = imgOrder === "alt-first"
    ? `<img src="${src}" alt="" ${size} loading="lazy">`
    : `<img src="${src}" ${size} alt="" loading="lazy">`;
  const hover = p.hover ? ` data-hover="${escAttr(rel(fromDir, p.hover))}"` : "";
  const ext = p.external ? ` target="_blank" rel="noopener"` : "";
  return [
    `      <article class="card">`,
    `        <div class="card-body">`,
    `          <div class="sel-box" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`,
    `          <div class="thumb"${hover}>${img}</div>`,
    `          <div class="card-text">`,
    `            <h3><a href="${escAttr(rel(fromDir, p.href))}"${ext}>${esc(p.title)}</a></h3>`,
    `            <p>${esc(p.summary)}</p>`,
    `          </div>`,
    `          <p class="meta"><span>${esc(p.year)}</span><span>${esc(p.role)}</span></p>`,
    `        </div>`,
    `      </article>`,
  ].join("\n");
}

function fillRegion(html, name, body, file) {
  const re = new RegExp(`(<!-- ${name} [^>]*-->\\n)[\\s\\S]*?(\\n[ \\t]*<!-- /${name} -->)`);
  if (!re.test(html)) throw new Error(`${file}: markers <!-- ${name} ... --> / <!-- /${name} --> not found`);
  return html.replace(re, (_, a, b) => a + body + b);
}

const changed = [];
function update(file, fn) {
  const path = posix.join(root, file);
  const before = readFileSync(path, "utf8");
  const after = fn(before);
  if (after !== before) {
    changed.push(file);
    if (!check) writeFileSync(path, after);
  }
}

const visible = projects.filter(p => p.visible !== false);
const caseStudies = visible.filter(p => p.kind === "case-study");
const aiBuilds = visible.filter(p => p.kind === "ai-build");

update("index.html", html => {
  html = fillRegion(html, "cards:work", caseStudies.map(p => card(p, "", "alt-first")).join("\n"), "index.html");
  return fillRegion(html, "cards:ai", aiBuilds.map(p => card(p, "", "alt-first")).join("\n"), "index.html");
});

// Every case study page, hidden ones included: a hidden page is still reachable by link.
for (const self of projects.filter(p => p.kind === "case-study")) {
  const file = posix.join(self.href, "index.html");
  const dir = self.href.replace(/\/$/, "");
  update(file, html => {
    const others = caseStudies.filter(p => p.id !== self.id);
    html = fillRegion(html, "cards:more", others.map(p => card(p, dir, "size-first")).join("\n"), file);
    const tag = `<meta name="robots" content="noindex">\n`;
    const anchor = `<meta name="color-scheme" content="light">\n`;
    if (!html.includes(anchor)) throw new Error(`${file}: color-scheme meta not found (noindex anchor)`);
    html = html.replace(tag, "");
    if (self.visible === false) html = html.replace(anchor, anchor + tag);
    return html;
  });
}

update("sitemap.xml", () => {
  const url = (loc, s) => [
    `  <url>`,
    `    <loc>${esc(loc)}</loc>`,
    `    <lastmod>${s.lastmod}</lastmod>`,
    `    <changefreq>${s.changefreq}</changefreq>`,
    `    <priority>${s.priority}</priority>`,
    `  </url>`,
  ].join("\n");
  const o = data.site.origin;
  const entries = [url(`${o}/`, data.site.home)];
  for (const p of visible) if (p.sitemap) entries.push(url(`${o}/${p.href}`, p.sitemap));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
});

if (check) {
  if (changed.length) {
    console.error(`Out of date with projects.json: ${changed.join(", ")}\nRun: node scripts/build-cards.mjs`);
    process.exit(1);
  }
  console.log("All cards match projects.json.");
} else {
  console.log(changed.length ? `Updated: ${changed.join(", ")}` : "No changes.");
}
