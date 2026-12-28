// Generates public/Tlhohonolofatso-Qoane-CV.pdf from src/data/profile.js
// using a locally installed Chrome / Edge in headless mode.
//
//   npm run cv
//
// Set CHROME_PATH if your browser is installed somewhere unusual.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import {
  profile,
  projects,
  skills,
  certifications,
  education,
} from "../src/data/profile.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "public", profile.cvFile.replace(/^\//, ""));

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const strip = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const link = (href, text = strip(href)) => `<a href="${esc(href)}">${esc(text)}</a>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>${esc(profile.name)} — CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
<style>
  @page { size: A4; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: "DM Sans", Arial, sans-serif; color: #18181b; font-size: 9.6pt; line-height: 1.45; }
  a { color: inherit; text-decoration: none; }
  .page { display: grid; grid-template-columns: 1fr 66mm; min-height: 297mm; }
  .main { padding: 10mm 9mm 4mm 13mm; }
  .side { background: #f4f2fb; padding: 10mm 10mm 4mm 9mm; }
  h1 { font-family: "Space Grotesk", sans-serif; font-size: 28pt; letter-spacing: -0.04em; line-height: 1; }
  .title { color: #6d28d9; font-weight: 500; font-size: 11pt; margin: 6px 0 12px; }
  .bar { height: 3px; width: 40mm; background: linear-gradient(90deg, #65a30d, #0d9488, #7c3aed); border-radius: 2px; margin-bottom: 14px; }
  h2 { font-family: "JetBrains Mono", monospace; font-size: 8pt; letter-spacing: 0.16em; text-transform: uppercase; color: #6d28d9; margin: 13px 0 6px; }
  h2:first-child { margin-top: 0; }
  h3 { font-family: "Space Grotesk", sans-serif; font-size: 11pt; letter-spacing: -0.01em; }
  p, li { color: #3f3f46; }
  .item { margin-bottom: 10px; break-inside: avoid; }
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  .badge { font-size: 7.5pt; color: #71717a; border: 1px solid #d4d4d8; border-radius: 99px; padding: 0 7px; white-space: nowrap; }
  .sub { color: #6d28d9; font-size: 8.6pt; margin: 1px 0 4px; }
  ul { padding-left: 13px; }
  li { margin-bottom: 1px; }
  .links { font-size: 8pt; color: #71717a; margin-top: 3px; }
  .contact { list-style: none; padding: 0; font-size: 7.9pt; }
  .contact li { margin-bottom: 3px; overflow-wrap: anywhere; }
  .contact span { display: block; font-family: "JetBrains Mono", monospace; font-size: 6.8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #71717a; }
  .skill { margin-bottom: 5px; }
  .skill h3 { font-size: 9.4pt; }
  .skill p { font-size: 8.2pt; line-height: 1.35; }
  .side .item p { font-size: 8.6pt; }
  .certs { list-style: none; padding: 0; }
  .certs li { margin-bottom: 3px; font-size: 8.2pt; line-height: 1.25; }
  .certs strong { color: #18181b; font-weight: 500; display: block; }
  .certs span { color: #71717a; font-size: 7.8pt; }
</style></head>
<body><div class="page">
  <main class="main">
    <h1>${esc(profile.name)}</h1>
    <p class="title">${esc(profile.title)}</p>
    <div class="bar"></div>

    <h2>Profile</h2>
    <p>${esc(profile.summary)}</p>

    <h2>Projects</h2>
    ${projects
      .map(
        (p) => `<div class="item">
      <div class="head"><h3>${esc(p.title)}</h3><span class="badge">${esc(p.status)}</span></div>
      <p class="sub">${esc(p.subtitle)} · ${esc(p.technologies.join(", "))}</p>
      ${
        p.highlights
          ? `<ul>${p.highlights.slice(0, 2).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
          : `<p>${esc(p.description)}</p>`
      }
      <p class="links">${[p.demo, p.github].filter(Boolean).map((u) => link(u)).join(" · ")}</p>
    </div>`
      )
      .join("")}
  </main>

  <aside class="side">
    <h2>Contact</h2>
    <ul class="contact">
      <li><span>Email</span>${link(`mailto:${profile.email}`, profile.email)}</li>
      <li><span>Portfolio</span>${link(profile.website)}</li>
      <li><span>GitHub</span>${link(profile.github)}</li>
      <li><span>LinkedIn</span>${link(profile.linkedin, "linkedin.com/in/tlhohonolofatso-k-qoane")}</li>
    </ul>

    <h2>Education</h2>
    ${education
      .map(
        (e) => `<div class="item"><h3>${esc(e.school)}</h3>
      <p class="sub">${esc(e.degree)} · ${esc(e.period)}</p>
      ${e.notes.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`
      )
      .join("")}

    <h2>Skills</h2>
    ${skills
      .map((s) => `<div class="skill"><h3>${esc(s.title)}</h3><p>${esc(s.items.join(" · "))}</p></div>`)
      .join("")}

    <h2>Certifications</h2>
    <ul class="certs">
      ${certifications
        .map((c) => `<li><strong>${esc(c.title)}</strong><span>${esc(c.organisation)}${c.issued ? ` · ${esc(c.issued)}` : ""}</span></li>`)
        .join("")}
    </ul>
  </aside>
</div></body></html>`;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.");
  return found;
}

const dir = mkdtempSync(join(tmpdir(), "cv-"));
const htmlFile = join(dir, "cv.html");
writeFileSync(htmlFile, html);
if (process.env.CV_HTML) writeFileSync(process.env.CV_HTML, html); // optional preview copy

try {
  execFileSync(
    findBrowser(),
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--user-data-dir=${join(dir, "profile")}`,
      `--print-to-pdf=${output}`,
      pathToFileURL(htmlFile).href,
    ],
    { stdio: "ignore" }
  );
  console.log(`CV written to ${output}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
