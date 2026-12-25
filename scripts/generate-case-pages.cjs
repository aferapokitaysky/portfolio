const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const projectSource = fs.readFileSync(path.join(root, 'js/project.js'), 'utf8');
const projects = vm.runInNewContext(`${projectSource}; projects`, {
  document: { addEventListener() {} }
});
const siteUrl = 'https://portfolio.aferapokitaysky.app';
const mode = process.argv[2];

if (mode !== '--write' && mode !== '--check') {
  throw new Error('Use --write to generate case pages or --check to verify them.');
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const english = (value) => typeof value === 'string' ? value : value.en;

function replaceOne(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Template field not found: ${pattern}`);
  return html.replace(pattern, () => replacement);
}

function replaceMeta(html, id, value) {
  const pattern = new RegExp(`(<meta id="${id}"[^>]*content=")[^"]*(">)`);
  if (!pattern.test(html)) throw new Error(`Meta field not found: ${id}`);
  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

function renderArchitecture(architecture) {
  const cards = architecture.cards.map(({ title, body }) =>
    `<article><h3>${escapeHtml(english(title))}</h3><p>${escapeHtml(english(body))}</p></article>`
  ).join('\n        ');
  const steps = architecture.diagram.map((step) => `<li>${escapeHtml(english(step))}</li>`).join('');
  return `<section class="case-section case-architecture"  id="case-architecture">
      <div class="case-section-label"><span data-copy="architecture">System architecture</span><i></i></div>
      <p class="architecture-intro" id="architecture-intro">${escapeHtml(english(architecture.intro))}</p>
      <div class="architecture-diagram" id="architecture-diagram"><p class="diagram-heading">How it works</p><ol class="diagram-steps">${steps}</ol></div>
      <div class="architecture-grid" id="architecture-grid">
        ${cards}
      </div>
      <div class="architecture-flow">
        <h3 data-copy="dataFlow">How data moves</h3>
        <p id="architecture-flow">${escapeHtml(english(architecture.flow))}</p>
      </div>
      <a class="architecture-source" id="architecture-source" ${architecture.source ? `href="${escapeHtml(architecture.source)}"` : 'hidden'} target="_blank" rel="noopener" data-copy="architectureSource">Architecture documentation ↗</a>
    </section>`;
}

function renderCase(slug, project) {
  const url = `${siteUrl}/project-${slug}.html`;
  const image = `${siteUrl}/${project.image}`;
  const description = english(project.summary);
  const title = `${project.title} — ptrkxlord`;
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: project.title, description, url, image,
    author: { '@type': 'Person', name: 'Danylo Korovaynyy', url: `${siteUrl}/` }
  }).replace(/</g, '\\u003c');

  let html = template;
  html = replaceOne(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = replaceOne(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`);
  html = replaceOne(html, /<link rel="canonical" href="[^"]*" id="canonical-link">/, `<link rel="canonical" href="${url}" id="canonical-link">`);
  for (const [id, value] of Object.entries({
    'og-title': title, 'og-description': description, 'og-image': image,
    'og-url': url, 'twitter-title': title, 'twitter-description': description,
    'twitter-image': image
  })) html = replaceMeta(html, id, value);
  html = replaceOne(html, /<script type="application\/ld\+json" id="project-jsonld">[\s\S]*?<\/script>/, `<script type="application/ld+json" id="project-jsonld">${structuredData}</script>`);
  html = replaceOne(html, /<body>/, `<body data-project="${slug}">`);
  html = replaceOne(html, /<span id="case-type">[^<]*<\/span>/, `<span id="case-type">${escapeHtml(english(project.type))}</span>`);
  html = replaceOne(html, /<b id="case-year">[^<]*<\/b>/, `<b id="case-year">${escapeHtml(project.year)}</b>`);
  html = replaceOne(html, /<h1 id="case-title">[^<]*<\/h1>/, `<h1 id="case-title">${escapeHtml(project.title)}</h1>`);
  html = replaceOne(html, /<p class="case-summary" id="case-summary"><\/p>/, `<p class="case-summary" id="case-summary">${escapeHtml(description)}</p>`);
  html = replaceOne(html, /<img id="case-image" src="[^"]*" alt="[^"]*">/, `<img id="case-image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview">`);
  if (project.architecture) {
    html = replaceOne(html, /<section class="case-section case-architecture" id="case-architecture" hidden>[\s\S]*?<\/section>/, renderArchitecture(project.architecture));
  }
  if (project.botUsername) {
    html = replaceOne(html, /<div class="case-actions" id="case-actions"><\/div>/,
      `<div class="case-actions" id="case-actions"><a class="case-action case-action-primary case-action-bot" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener" data-cursor="Telegram"><img src="assets/icons/telegram.svg" alt=""><span>Open bot</span><small>@${escapeHtml(project.botUsername)}</small><span aria-hidden="true">↗</span></a></div>`);
  }
  return html;
}

for (const [slug, project] of Object.entries(projects)) {
  const file = path.join(root, `project-${slug}.html`);
  const html = renderCase(slug, project);
  if (mode === '--write') {
    fs.writeFileSync(file, html);
  } else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) {
    throw new Error(`${path.basename(file)} is missing or out of date. Run: node scripts/generate-case-pages.cjs --write`);
  }
}
