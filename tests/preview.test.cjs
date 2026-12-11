const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const home = read("index.html");
const compactCss = (file) => read(file).replace(/\s*([{}:;(),])\s*/g, "$1");
const homeCss = compactCss("css/preview.css");
const caseTemplate = read("project.html");
const caseCss = compactCss("css/preview-case.css");
const homeScript = read("js/preview.js");
const caseScript = read("js/project.js");
const sceneInit = read("js/gestalt-init.js");

test("home routes, security reports and local assets remain connected", () => {
  for (const slug of [
    "taskhunt",
    "sho-events",
    "anonymous-creo",
    "slate-capital",
    "player",
    "kpk-alert",
    "loupe",
  ]) {
    assert.ok(home.includes(`project-${slug}.html`));
  }
  for (const report of [
    "predator-two-builds.pdf",
    "loopmarket-security-assessment.docx",
  ]) {
    assert.ok(home.includes(report));
  }
  for (const [, asset] of home.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(root, asset)), asset);
  }
  assert.match(
    home,
    /<link rel="canonical" href="https:\/\/portfolio\.aferapokitaysky\.app\/">/,
  );
});

test("translations and contact priority are preserved", () => {
  for (const tag of home.matchAll(/<[^>]+data-en="[^"]+"[^>]*>/g)) {
    assert.match(tag[0], /data-ru="[^"]+"/);
    assert.match(tag[0], /data-uk="[^"]+"/);
  }
  assert.match(home, /Ищу первую junior-позицию/);
  assert.match(home, /Также изучаю кибербезопасность/);
  assert.match(home, /Проще всего написать мне в Telegram/);
  assert.match(
    home,
    /<a class="contact-primary" href="https:\/\/t\.me\/cia0x"/,
  );
  assert.match(
    home,
    /<a class="contact-channel" href="mailto:emoclxn481@gmail\.com"/,
  );
});

test("the original cloth scene is the full-page backdrop with a still fallback", () => {
  for (const page of [home, caseTemplate]) {
    assert.match(page, /class="site-flow portrait"[^>]*><canvas><\/canvas>/);
    assert.match(page, /js\/gestalt-scenes\.js/);
    assert.match(page, /js\/gestalt-init\.js/);
  }
  for (const css of [homeCss, caseCss]) {
    assert.match(css, /\.site-flow\{position:fixed;inset:0;[^}]*z-index:0/);
    assert.match(
      css,
      /\.site-flow canvas\{position:absolute;inset:0;width:100%;height:100%/,
    );
    assert.match(css, /prefers-reduced-motion:reduce/);
  }
  assert.ok(
    fs.statSync(path.join(root, "assets/gestalt/cloth-small.mp4")).size >
      100_000,
  );
  assert.ok(
    fs.existsSync(path.join(root, "assets/gestalt/cloth-still-small.webp")),
  );
});

test("orb scene is isolated and pauses outside the viewport", () => {
  assert.match(home, /<canvas id="security-orbs"><\/canvas>/);
  assert.match(home, /class="orb-panel portrait"/);
  assert.match(
    homeCss,
    /\.orb-panel canvas\{display:block;width:100%;height:100%/,
  );
  assert.match(sceneInit, /new IntersectionObserver/);
  assert.match(sceneInit, /scene\.setActive\(entry\.isIntersecting\)/);
  assert.ok(fs.existsSync(path.join(root, "assets/gestalt/orb-drift.bin")));
  assert.doesNotMatch(home, /orb-label|01 \/ SYSTEMS/);
});

test("certificate selectors retain order, links and automatic rotation", () => {
  const order = [...home.matchAll(/data-certificate="([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(order, [
    "cybersecurity",
    "junior-cybersecurity",
    "ethical-hacker",
    "forensics",
    "ai-fluency",
  ]);
  for (const id of order) {
    assert.ok(home.includes(`data-credential="${id}"`));
    assert.match(homeScript, new RegExp(`(?:'|")?${id}(?:'|")?:`));
  }
  assert.match(homeScript, /certificateImageLink\.href = certificate\.url/);
  assert.match(homeScript, /setAttribute\('aria-pressed'/);
  assert.match(homeScript, /}, 5000\)/);
  assert.match(homeCss, /\.certificate-switcher button\[aria-pressed="true"\]/);
  assert.doesNotMatch(homeCss, /cert-waves/);
});

test("project and case artwork are not cropped", () => {
  assert.match(homeCss, /\.project-image img\{[^}]*object-fit:contain/);
  assert.match(caseCss, /\.case-visual img\{[^}]*object-fit:contain/);
  assert.match(caseCss, /\.case-next-thumb img\{[^}]*object-fit:contain/);
  assert.match(home, /src="assets\/avatar\.jpg" alt="Danylo Korovaynyy"/);
  assert.match(homeCss, /@media\(max-width:680px\)/);
  assert.match(caseCss, /@media\(max-width:600px\)/);
});

test("case pages share the typography and provide a visible home link", () => {
  assert.match(home, /family=IBM\+Plex\+Sans\+Condensed/);
  assert.match(caseTemplate, /family=IBM\+Plex\+Sans\+Condensed/);
  assert.match(caseTemplate, /class="case-back" href="index\.html#top"/);
  assert.match(caseTemplate, /href="index\.html#contact"/);
  assert.match(
    caseScript,
    /back: localized\('Home', 'На главную', 'На головну'\)/,
  );
  assert.match(caseCss, /\.case-header\{position:sticky;top:0;z-index:80/);
  assert.doesNotMatch(
    caseTemplate,
    /css\/project\.css|css\/glass\.css|case-cursor/,
  );
});

test("all local anchors and technology icons resolve", () => {
  const ids = [...home.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, target] of home.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `missing #${target}`);
  }
  const iconMap = caseScript.match(/const technologyIcons = \{([\s\S]*?)\n\};/);
  assert.ok(iconMap);
  for (const [, slug] of iconMap[1].matchAll(/:\s*'([a-z0-9-]+)'/g)) {
    assert.ok(fs.existsSync(path.join(root, `assets/icons/${slug}.svg`)), slug);
  }
});
