const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/preview.css'), 'utf8');
const caseHtml = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const caseCss = fs.readFileSync(path.join(root, 'css/preview-case.css'), 'utf8');
const baseCaseCss = fs.readFileSync(path.join(root, 'css/project.css'), 'utf8');
const glassCss = fs.readFileSync(path.join(root, 'css/glass.css'), 'utf8');
const previewScript = fs.readFileSync(path.join(root, 'js/preview.js'), 'utf8');
const projectScript = fs.readFileSync(path.join(root, 'js/project.js'), 'utf8');

test('local preview contains every project and both security reports', () => {
  assert.match(html, /<meta name="robots" content="index, follow, max-image-preview:large">/);
  assert.match(html, /<link rel="canonical" href="https:\/\/portfolio\.aferapokitaysky\.app\/">/);
  for (const project of ['taskhunt', 'sho-events', 'anonymous-creo', 'slate-capital', 'player', 'kpk-alert', 'loupe']) {
    assert.match(html, new RegExp(`project-${project}\\.html`));
  }
  assert.match(html, /assets\/cybersecurity\/predator-two-builds\.pdf/);
  assert.match(html, /assets\/cybersecurity\/loopmarket-security-assessment\.docx/);
});

test('preview translations and local assets are complete', () => {
  for (const tag of html.matchAll(/<[^>]+data-en="[^"]+"[^>]*>/g)) {
    assert.match(tag[0], /data-ru="[^"]+"/);
    assert.match(tag[0], /data-uk="[^"]+"/);
  }
  for (const [, asset] of html.matchAll(/(?:src|href)="(assets\/[^\"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(root, asset)), asset);
  }
  assert.doesNotMatch(html, /\b0[1-9]\b/);
  assert.match(css, /--green:#75bd50/);
  assert.match(html, /Веб-продукты и сайты/);
  assert.match(html, /Десктоп и системы/);
});

test('hero and projects use short, direct headings', () => {
  assert.match(html, /data-en="Hello World" data-ru="Hello World" data-uk="Hello World">Hello World<\/h1>/);
  assert.match(html, /data-en="My projects" data-ru="Мои проекты"/);
  assert.match(html, /family=Onest/);
  assert.match(html, /css\/preview\.css\?v=26/);
  assert.match(html, /family=IBM\+Plex\+Sans:wght@400;500/);
  assert.match(css, /\.hero-lead\{margin-top:33px;font-family:'IBM Plex Sans',var\(--sans\);font-size:19px/);
  assert.doesNotMatch(html, /Ищу первую штатную роль, открыт к проектам|Делаю интерфейс\. И всё, что за ним\.|Клиентские задачи, собственные продукты и инструменты/);
  assert.doesNotMatch(html, /data-wave-title/);
  assert.doesNotMatch(previewScript, /renderWaveTitle/);
  assert.match(css, /@font-face\{font-family:Apropal;src:url\('\.\.\/assets\/fonts\/Apropal-Bold\.woff'\)/);
  assert.match(css, /\.hero h1\{[^}]*font-family:Apropal,var\(--sans\)[^}]*font-size:clamp\(42px,4\.9vw,70px\)[^}]*white-space:nowrap/);
  assert.doesNotMatch(html, /family=Yeseva\+One/);
  assert.match(css, /\.project-section-head h2\{max-width:none\}/);
  assert.match(css, /\.project h3\{font-family:Apropal,var\(--sans\);font-weight:400\}/);
  assert.ok(fs.existsSync(path.join(root, 'assets/fonts/Apropal-Bold.woff')));
  assert.ok(fs.existsSync(path.join(root, 'assets/fonts/OFL.txt')));
});

test('about copy describes work with concrete examples', () => {
  assert.match(html, /TaskHunt I worked across the client, API and payment flows/);
  assert.match(html, /SHO Events I built the multilingual site and enquiry handling/);
  assert.match(html, /Loupe is my Windows network analysis tool/);
  assert.match(html, /Ищу первую junior-позицию\./);
  assert.match(html, /Также изучаю кибербезопасность\./);
  assert.match(html, /junior-позиции в full-stack разработке и кибербезопасности/);
  assert.doesNotMatch(html, /штатную junior-позицию|Predator и LoopMarket — отдельные исследования/);
  assert.doesNotMatch(html, /Things I built and shipped|tools I use to learn|how the pieces work together/);
});

test('next project is a split preview link with a clear action', () => {
  assert.match(caseHtml, /data-copy="next">Another project/);
  assert.doesNotMatch(caseHtml, /case-next-count/);
  assert.match(caseCss, /\.case-next a:before\{display:none\}/);
  assert.match(caseCss, /grid-template-columns:minmax\(220px,38%\) minmax\(0,1fr\) 36px/);
  assert.match(caseCss, /prefers-reduced-motion:reduce\)\{\.case-next i\{transition:none\}/);
});

test('project copy and security intro use glass while Slate Capital media remains fully visible', () => {
  assert.match(css, /\.project-image\[href="project-slate-capital\.html"\] img\{padding:0;object-fit:contain/);
  assert.match(css, /\.project-copy\{background:linear-gradient\(135deg,rgba\(255,255,255,\.5\)/);
  assert.match(css, /\.security \.section-head>p\{position:relative;isolation:isolate/);
  assert.match(css, /\.security \.section-head>p:after\{[^}]*radial-gradient\(circle,rgba\(24,74,49,\.18\) 1px/);
});

test('glass panels and the next case navigation stay consistent across pages', () => {
  assert.match(html, /css\/glass\.css\?v=1/);
  assert.match(caseHtml, /css\/glass\.css\?v=1/);
  assert.match(glassCss, /--glass-strong:linear-gradient/);
  assert.match(glassCss, /--glass-card:linear-gradient/);
  assert.match(glassCss, /backdrop-filter:blur\(30px\) saturate\(1\.4\) brightness\(1\.13\)/);
  assert.match(glassCss, /:focus-visible\{outline:3px solid/);
  assert.match(css, /\.security \.section-head\{display:block/);
  assert.match(css, /\.research-item,\.credential,\.about-copy\{border:1px solid rgba/);
  assert.match(caseCss, /\.case-facts div,\.case-facts div:last-child\{[^}]*background:rgba/);
  assert.match(caseCss, /\.case-note-grid article,\.case-note-grid article\+article\{[^}]*background:rgba/);
  assert.match(caseHtml, /class="case-next-copy"/);
  assert.match(caseHtml, /data-copy="nextAction"/);
  assert.match(projectScript, /nextAction: localized\('View case', 'Открыть кейс', 'Відкрити кейс'\)/);
  assert.match(projectScript, /nextImage\.src = nextProject\.logo \|\| nextProject\.image/);
  assert.match(projectScript, /nextProject\.logo \? ' has-logo' : ''/);
  assert.match(caseCss, /\.case-next-thumb\.has-logo img,\.case-next a:hover \.case-next-thumb\.has-logo img\{object-fit:contain/);
  assert.match(caseCss, /\.case-next-thumb\.has-logo\{max-height:320px/);
  assert.match(caseHtml, /js\/project\.js\?v=1\.2\.5/);
});

test('certificate showcase switches between all five verified credentials', () => {
  assert.match(css, /@supports \(\(backdrop-filter:blur\(1px\)\) or \(-webkit-backdrop-filter:blur\(1px\)\)\)\{\.credential-stage\{[^}]*background:linear-gradient\(135deg,rgba\(255,255,255,\.48\),rgba\(245,251,242,\.3\)\)[^}]*backdrop-filter:blur\(30px\)/);
  for (const certificate of ['junior-cybersecurity', 'cybersecurity', 'ethical-hacker', 'forensics', 'ai-fluency']) {
    assert.match(html, new RegExp(`data-certificate="${certificate}"`));
    assert.match(previewScript, new RegExp(`${certificate}:|['"]${certificate}['"]:`));
  }
  assert.match(html, /id="featured-certificate-image"/);
  assert.match(html, /<a class="certificate-image" id="featured-certificate-image-link"[^>]+><img id="featured-certificate-image"/);
  assert.match(html, /data-active-certificate="cybersecurity"/);
  assert.ok(html.indexOf('data-certificate="cybersecurity"') < html.indexOf('data-certificate="junior-cybersecurity"'));
  assert.ok(html.indexOf('data-certificate="junior-cybersecurity"') < html.indexOf('data-certificate="ethical-hacker"'));
  assert.match(html, /Junior Cybersecurity Analyst Career Path/);
  assert.match(html, /931dc900-4c0d-485c-9cfc-d1d644aea320/);
  assert.match(html, /images\/441578ec-c0f3-46cc-95fc-86b27e90cf4f\/image\.png/);
  assert.match(html, /data-certificate="junior-cybersecurity"[^>]*>[\s\S]*?cert-cyan/);
  assert.match(css, /\.credential-stage\[data-active-certificate="junior-cybersecurity"\]\{--certificate-accent:#00add4;--certificate-waves:url\('\.\.\/assets\/cert-waves-blue\.svg'\)\}/);
  assert.match(previewScript, /setAttribute\('aria-pressed'/);
  assert.match(previewScript, /certificateImageLink\.href = certificate\.url/);
  assert.match(previewScript, /setTimeout\(\(\) => \{[\s\S]*?selectCertificate[\s\S]*?\}, 5000\)/);
  assert.match(previewScript, /document\.hidden/);
  assert.match(previewScript, /certificateStage\.matches\(':hover'\)/);
  assert.match(previewScript, /certificateStage\.querySelector\(':focus-visible'\)/);
  assert.match(previewScript, /certificateImage\.animate/);
  assert.match(previewScript, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(html, /class="wave /);
  for (const palette of ['green', 'blue', 'centri', 'claude']) {
    assert.ok(fs.existsSync(path.join(root, `assets/cert-waves-${palette}.svg`)));
    assert.match(css, new RegExp(`cert-waves-${palette}\\.svg`));
  }
  assert.match(css, /\.certificate-image\{[^}]*animation:certificate-flow/);
  assert.match(css, /\.certificate-image\{[^}]*certificate-flow 10s/);
  for (const certificate of ['junior-cybersecurity', 'cybersecurity', 'ethical-hacker', 'forensics', 'ai-fluency']) {
    assert.match(html, new RegExp(`data-credential="${certificate}"`));
  }
  assert.match(css, /\.certificate-switcher\{display:grid;grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /\.certificate-switcher\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)\}/);
  assert.match(css, /\.credential-media\{[^}]*certificate-flow 10s/);
  assert.match(css, /prefers-reduced-motion:reduce\)\{\.site-flow\{animation-duration:90s\}/);
  assert.match(css, /prefers-reduced-motion:reduce\)\{\.site-flow\{animation-duration:90s\}\.certificate-image,\.credential-media\{animation:none\}/);
});

test('project artwork is fully visible and case fact cards do not shift on hover', () => {
  assert.match(css, /\.project-image\[href="project-taskhunt\.html"\] img\{object-fit:contain\}/);
  assert.match(caseCss, /\.case-visual\.creo img\{object-fit:contain\}/);
  assert.match(css, /\.project-image img\{[^}]*object-fit:contain/);
  assert.match(css, /\.project-image\{display:flex;align-items:center;justify-content:center/);
  assert.match(css, /\.about-image img\{[^}]*height:auto/);
  assert.match(html, /src="assets\/avatar\.jpg" alt="Danylo Korovaynyy" width="736" height="981"/);
  assert.match(caseCss, /\.case-visual\{display:flex;align-items:center;justify-content:center/);
  assert.match(caseCss, /\.case-visual img\{object-fit:contain\}/);
  assert.match(caseCss, /\.case-visual:hover img,\.case-visual\.player:hover img\{transform:none/);
  assert.match(caseCss, /\.case-next-thumb img,\.case-next a:hover \.case-next-thumb img\{[^}]*object-fit:contain/);
  assert.doesNotMatch(css, /object-fit:cover/);
  assert.doesNotMatch(caseCss, /object-fit:cover/);
  assert.match(caseCss, /\.case-facts div:hover\{padding-left:23px/);
  assert.match(caseCss, /@media\(max-width:700px\)\{\.case-facts div:hover\{padding-left:16px\}\}/);
  assert.match(caseHtml, /css\/preview-case\.css\?v=16/);
});

test('stack and contact channels use local brand marks and correct destinations', () => {
  for (const icon of ['typescript', 'react', 'nextdotjs', 'postgresql', 'docker', 'openai', 'anthropic', 'googlegemini', 'perplexity', 'github', 'linkedin', 'gmail', 'telegram']) {
    assert.match(html, new RegExp(`assets/icons/${icon}\\.svg`));
    assert.ok(fs.existsSync(path.join(root, `assets/icons/${icon}.svg`)));
  }
  assert.match(html, /mailto:emoclxn481@gmail\.com/);
  assert.match(html, /https:\/\/github\.com\/aferapokitaysky/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/danylo-korovaynyy\//);
  assert.match(html, /https:\/\/t\.me\/cia0x/);
  assert.match(html, /class="stack-groups reveal"/);
  assert.match(html, /class="contact-channel"/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'assets/icons/linkedin.svg'), 'utf8'), /fill="#fff"/);
});

test('stack categories and contact priority match the displayed content', () => {
  const groups = [...html.matchAll(/<div class="stack-group"><h3[^>]*>([^<]+)<\/h3><div class="stack-tools">([\s\S]*?)<\/div><\/div>/g)];
  assert.deepEqual(groups.map(([, title]) => title), ['Языки', 'Фреймворки', 'Платформы и системы', 'Данные', 'DevOps', 'AI-инструменты']);
  assert.match(groups[0][2], /TypeScript[\s\S]*JavaScript[\s\S]*C#[\s\S]*C\+\+[\s\S]*Swift/);
  assert.match(groups[1][2], /React[\s\S]*Next\.js[\s\S]*Svelte[\s\S]*NestJS[\s\S]*Fastify/);
  assert.match(groups[5][2], /Codex[\s\S]*Claude Code[\s\S]*Gemini[\s\S]*Perplexity/);
  assert.match(html, /Проще всего написать мне в Telegram\./);
  assert.match(html, /<a class="contact-primary" href="https:\/\/t\.me\/cia0x"/);
  assert.match(html, /<a class="contact-channel" href="mailto:emoclxn481@gmail\.com"/);
});

test('the local project pages use the same theme and return to the home page', () => {
  assert.match(caseHtml, /css\/preview-case\.css/);
  assert.match(caseHtml, /class="case-back" href="index\.html#top"/);
  assert.match(caseHtml, /href="index\.html#contact"/);
  assert.match(caseHtml, /<ul id="case-built-list"><\/ul>/);
  assert.match(projectScript, /button\.setAttribute\('aria-pressed', String\(active\)\)/);
  assert.match(projectScript, /const saveLanguage = \(selected\) => \{/);
  assert.match(projectScript, /localStorage\.getItem\('portfolio-language'\)[\s\S]*?catch/);
  assert.match(css, /\.site-flow\{position:fixed/);
  assert.match(caseCss, /\.site-flow\{position:fixed/);
  assert.match(caseCss, /\.case-reveal\.in-view\{opacity:1;transform:none\}/);
  assert.match(caseCss, /case-flow 24s linear 0s infinite/);
  assert.match(caseCss, /@font-face\{font-family:Apropal;src:url\('\.\.\/assets\/fonts\/Apropal-Bold\.woff'\)/);
  assert.match(caseCss, /\.case-heading h1\{[^}]*font-family:Apropal,var\(--sans\)/);
  assert.match(caseCss, /\.case-heading h1\{font-size:clamp\(34px,7vw,45px\)\}/);
  assert.match(projectScript, /reducedMotion \|\| !\('IntersectionObserver' in window\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(caseCss, /prefers-reduced-motion:reduce/);
  assert.match(html, /css\/preview\.css\?v=26/);
  assert.match(html, /js\/preview\.js\?v=5/);
  assert.match(caseHtml, /css\/preview-case\.css\?v=16/);
  assert.match(caseHtml, /css\/project\.css\?v=1\.1\.7/);
  assert.match(caseHtml, /js\/project\.js\?v=1\.2\.5/);
  assert.match(css, /background:url\('\.\.\/assets\/cert-waves-green\.svg'\) 0 50%\/1440px 100% repeat-x/);
  assert.match(caseCss, /background:url\('\.\.\/assets\/cert-waves-green\.svg'\) 0 50%\/1440px 100% repeat-x/);
  assert.match(css, /hero-arrive/);
  assert.match(css, /stack-groups\.visible \.stack-group/);
  assert.match(css, /prefers-reduced-motion:reduce\)\{\.hero-copy/);
  assert.match(css, /\.stack-tool img\{filter:none/);
  assert.ok(fs.existsSync(path.join(root, 'assets/brand-mark.svg')));
  assert.match(html, /assets\/brand-mark\.svg/);
});

test('mobile case header keeps the home link visible without a floating logo', () => {
  assert.match(projectScript, /back: localized\('Home', 'На главную', 'На головну'\)/);
  assert.match(caseCss, /\.case-header\{position:fixed;z-index:80;/);
  assert.match(caseCss, /@media\(max-width:720px\)\{\.case-header\{grid-template-columns:minmax\(0,1fr\) auto\}\.case-wordmark\{display:none\}\.case-back\{display:inline-flex/);
  assert.doesNotMatch(baseCaseCss, /\.case-hero:has\(\.case-mark img\) \.case-mark\{display:grid/);
});

test('all local navigation anchors resolve to a unique section', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, 'section and control IDs are unique');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `missing preview anchor #${target}`);
  }
  for (const [, target] of html.matchAll(/href="project-([a-z-]+)\.html"/g)) {
    assert.match(projectScript, new RegExp(`(?:['"])?${target}(?:['"])?\\s*:\\s*\\{`), `${target} case is defined`);
  }
});

test('every mapped project technology uses an available local SVG icon', () => {
  const iconMap = projectScript.match(/const technologyIcons = \{([\s\S]*?)\n\};/);
  assert.ok(iconMap, 'technology icon map exists');
  for (const [, slug] of iconMap[1].matchAll(/:\s*'([a-z0-9-]+)'/g)) {
    assert.ok(fs.existsSync(path.join(root, `assets/icons/${slug}.svg`)), slug);
  }
  assert.doesNotMatch(projectScript, /https:\/\/cdn\.jsdelivr\.net\/npm\/simple-icons/);
});
