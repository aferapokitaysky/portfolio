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
const certificateScript = read("js/certificates.js");
const caseScript = read("js/project.js");
const sceneInit = read("js/gestalt-init.js");
const sceneBuilder = read("scripts/build-gestalt-scenes.cjs");

test("home routes, security reports and local assets remain connected", () => {
  for (const slug of [
    "0xdash",
    "poruch",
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
    /<link rel="canonical" href="https:\/\/portfolio\.aferapokitaysky\.app\/"\s*\/>/,
  );
});

test("translations and contact priority are preserved", () => {
  assert.match(home, /js\/preview\.js\?v=7/);
  for (const tag of home.matchAll(/<[^>]+data-en="[^"]+"[^>]*>/g)) {
    assert.match(tag[0], /data-ru="[^"]+"/);
    assert.match(tag[0], /data-uk="[^"]+"/);
  }
  assert.match(home, /Ищу первую junior-позицию/);
  assert.match(home, /Также изучаю кибербезопасность/);
  assert.match(home, /Проще всего написать мне в Telegram/);
  assert.match(home, /class="certificate-close"[^>]+data-en-label="Close"[^>]*><span aria-hidden="true">×<\/span>/);
  assert.doesNotMatch(home, /class="certificate-close"[^>]+data-en="/);
  assert.match(homeScript, /element\.setAttribute\('aria-label', element\.dataset\[`\$\{selected\}Label`\]\)/);
  assert.match(
    home,
    /class="contact-primary"[\s\S]*?href="https:\/\/t\.me\/cia0x"/,
  );
  assert.match(
    home,
    /<a class="contact-channel" href="mailto:emoclxn481@gmail\.com"/,
  );
});

test("the original cloth scene is the full-page backdrop with a still fallback", () => {
  const clothInit = sceneInit.slice(0, sceneInit.indexOf('const orbCanvas'));
  for (const page of [home, caseTemplate]) {
    assert.match(page, /class="site-flow portrait"[\s\S]*?<canvas><\/canvas>/);
    assert.match(page, /js\/gestalt-init\.js\?v=8/);
    assert.doesNotMatch(page, /<script src="js\/gestalt-scenes\.js/);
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
  assert.match(clothInit, /video\.autoplay = true/);
  assert.match(clothInit, /video\.loop = true/);
  assert.match(clothInit, /video\.muted = true/);
  assert.match(clothInit, /video\.playsInline = true/);
  assert.match(clothInit, /video\.preload = "auto"/);
  assert.doesNotMatch(clothInit, /prefers-reduced-motion|saveData|document\.hidden/);
  assert.doesNotMatch(clothInit, /video\.pause\(\)/);
  assert.ok(
    fs.statSync(path.join(root, "assets/gestalt/cloth-cover.mp4")).size >
      4_000_000,
  );
  assert.match(sceneInit, /cloth-cover\.mp4\?v=3/);
  assert.match(clothInit, /video\.addEventListener\("pause"/);
  assert.match(clothInit, /video\.addEventListener\("ended"/);
  assert.match(clothInit, /const resumePlayback = \(\) => \{\s*waitingForInteraction = false;/);
  assert.match(clothInit, /error\?\.name === "NotAllowedError"/);
  assert.match(clothInit, /addEventListener\("pointerdown", retryAfterInteraction/);
  assert.match(clothInit, /video\.setAttribute\("playsinline", ""\)/);
  assert.ok(clothInit.indexOf('video.preload = "auto"') < clothInit.indexOf('video.src ='));
});

test("orb scene is isolated and pauses outside the viewport", () => {
  assert.match(home, /<canvas id="security-orbs"><\/canvas>/);
  assert.match(home, /class="contact-orbs portrait"/);
  assert.match(
    homeCss,
    /\.contact-orbs canvas\{display:block;width:100%;height:100%/,
  );
  assert.match(sceneInit, /new IntersectionObserver/);
  assert.match(sceneInit, /import\("\.\/gestalt-scenes\.js\?v=3"\)/);
  assert.match(sceneInit, /scene\?\.setActive\(isNearViewport && !document\.hidden\)/);
  assert.match(sceneInit, /window\.addEventListener\([\s\S]*?"scroll"[\s\S]*?scene\.setActive\(false\)[\s\S]*?scene\.setActive\(true\)/);
  assert.match(sceneInit, /querySelector\("\.contact"\)[\s\S]*?addEventListener\("click"/);
  assert.match(sceneBuilder, /pulseAt\(e\)\{if\(!a\|\|e\.button!==0\)return/);
  assert.ok(fs.existsSync(path.join(root, "assets/gestalt/orb-drift.bin")));
  assert.doesNotMatch(home, /orb-label|01 \/ SYSTEMS/);
});

test("major homepage blocks reveal on entry and remain visible without motion", () => {
  assert.match(home, /class="hero-inner reveal"/);
  assert.match(home, /class="stack-group reveal"/);
  assert.match(home, /class="research-item reveal"/);
  assert.match(homeCss, /html\.has-reveal \.reveal:not\(\.visible\)\{opacity:0/);
  assert.match(homeCss, /prefers-reduced-motion:reduce/);
});

test("C# and brand marks use the black and white palette", () => {
  const csharpIcon = read("assets/icons/csharp.svg");
  assert.match(csharpIcon, /fill="#000000"/);
  assert.doesNotMatch(csharpIcon, /#9B4F96|#68217A/);
  assert.match(homeCss, /\.identity img\{[^}]*background:#000/);
  assert.match(caseCss, /\.case-header \.identity img\{[^}]*background:#000/);
});

test("certificates stay visible and open an accessible verification dialog", () => {
  const order = [...home.matchAll(/data-credential="([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(order, [
    "cybersecurity",
    "junior-cybersecurity",
    "ethical-hacker",
    "forensics",
    "ai-fluency",
    "google-ai",
  ]);
  for (const id of order) {
    assert.match(home, new RegExp(`data-credential="${id}"[\\s\\S]*?credential-media`));
    assert.match(certificateScript, /showModal\(\)/);
  }
  assert.match(home, /<dialog class="certificate-dialog"/);
  assert.match(certificateScript, /certificate-dialog-link/);
  assert.match(homeCss, /\.credentials-list\{display:grid/);
  assert.doesNotMatch(homeCss, /cert-waves/);
});

test("project and case artwork are not cropped", () => {
  assert.match(homeCss, /\.project-image img\{[^}]*object-fit:contain/);
  assert.match(caseCss, /\.case-visual img\{[^}]*object-fit:contain/);
  assert.match(caseCss, /\.case-visual\{[^}]*grid-template:minmax\(0,1fr\)\s*\/\s*minmax\(0,1fr\)/);
  assert.match(caseCss, /\.case-visual img\{[^}]*min-height:0/);
  assert.match(caseCss, /\.case-next-thumb img\{[^}]*object-fit:contain/);
  assert.match(home, /src="assets\/avatar\.jpg"\s+alt="Danylo Korovaynyy"/);
  assert.match(homeCss, /@media\(max-width:680px\)/);
  assert.match(caseCss, /@media\(max-width:600px\)/);
});

test("case pages share the typography and provide a visible home link", () => {
  assert.match(home, /family=IBM\+Plex\+Sans\+Condensed/);
  assert.match(caseTemplate, /family=IBM\+Plex\+Sans\+Condensed/);
  assert.match(caseTemplate, /class="case-header header"/);
  for (const section of ["work", "stack", "security", "about"]) {
    assert.ok(caseTemplate.includes(`index.html#${section}`));
  }
  assert.match(caseTemplate, /class="case-return" href="index\.html#top"/);
  assert.match(caseScript, /return: localized\('Back to portfolio', 'Вернуться', 'Повернутися'\)/);
  assert.match(caseTemplate, /<script src="js\/cursor\.js\?v=2"><\/script>/);
  assert.doesNotMatch(caseTemplate, /id="case-live"/);
  assert.match(caseScript, /nextImage\.closest\('\.case-next-thumb'\)\.className/);
  assert.match(caseTemplate, /href="index\.html#contact"/);
  assert.match(
    caseScript,
    /back: localized\('Home', 'На главную', 'На головну'\)/,
  );
  assert.match(caseCss, /\.case-header\{position:relative;top:0;z-index:80;display:grid/);
  assert.match(caseCss, /\.case-next-thumb\.has-logo img\{[^}]*width:78%/);
  assert.doesNotMatch(caseCss, /filter:grayscale\(1\)brightness\(0\)/);
  assert.doesNotMatch(
    caseTemplate,
    /css\/project\.css|css\/glass\.css|case-cursor/,
  );
});

test("top navigation anchors align sections to the viewport start", () => {
  assert.match(homeCss, /html\{scroll-behavior:smooth/);
  assert.match(caseCss, /html\{scroll-behavior:smooth/);
  assert.doesNotMatch(homeCss, /scroll-padding-top/);
  assert.doesNotMatch(caseCss, /scroll-padding-top/);
  for (const section of ["work", "stack", "security", "about"]) {
    assert.match(home, new RegExp(`id="${section}"`));
    assert.ok(caseTemplate.includes(`index.html#${section}`));
  }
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
