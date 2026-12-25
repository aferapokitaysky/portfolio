const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const projectSource = fs.readFileSync(path.join(root, 'js/project.js'), 'utf8');
const projects = vm.runInNewContext(`${projectSource}; projects`, {
  document: { addEventListener() {} }
});

test('header navigation keeps the requested section order', () => {
  const navigation = indexHtml.match(/<nav class="nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, 'main navigation exists');
  const sectionIds = [...navigation.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(sectionIds, ['work', 'stack', 'security', 'about']);
});

test('project routes and localized copy are complete', () => {
  const errors = [];

  function visit(value, location) {
    if (!value || typeof value !== 'object') return;
    if ('en' in value && (!value.en || !value.ru || !value.uk)) {
      errors.push(`${location} is missing a translation`);
    }
    for (const [key, nestedValue] of Object.entries(value)) {
      visit(nestedValue, `${location}.${key}`);
    }
  }

  for (const [key, project] of Object.entries(projects)) {
    if (!projects[project.next]) errors.push(`${key} points to missing project ${project.next}`);
    visit(project, key);
  }

  assert.deepEqual(errors, []);
});

test('Loupe card, detail route, images and sitemap entry are connected', () => {
  const loupe = projects.loupe;
  assert.ok(loupe, 'Loupe case exists');
  assert.match(indexHtml, /project-loupe\.html/);
  assert.equal(loupe.repoUrl, 'https://github.com/aferapokitaysky/Loupe');
  assert.ok(fs.existsSync(path.join(root, loupe.image)));
  assert.ok(fs.existsSync(path.join(root, loupe.logo)));
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/icon.png')));
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/banner.png')));
  assert.match(indexHtml, /src="assets\/loupe\/banner\.png" alt="Loupe"/);
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/packets.png')));
  const styles = fs.readFileSync(path.join(root, 'css/preview.css'), 'utf8');
  assert.match(styles, /\.project-image img\s*\{[^}]*object-fit:\s*contain/);
  assert.match(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8'), /project-loupe\.html/);
});

test('each case exposes its own metadata before JavaScript runs', () => {
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  for (const [slug, project] of Object.entries(projects)) {
    const route = `project-${slug}.html`;
    const page = fs.readFileSync(path.join(root, route), 'utf8');
    const canonical = `https://portfolio.aferapokitaysky.app/${route}`;
    assert.match(indexHtml, new RegExp(`href="${route}"`));
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `${route} is in the sitemap`);
    assert.ok(page.includes(`<title>${project.title} — ptrkxlord</title>`), `${route} has its own title`);
    assert.ok(page.includes(`href="${canonical}" id="canonical-link"`), `${route} has its own canonical`);
    assert.ok(page.includes(`content="${canonical}"`), `${route} has its own OG URL`);
    assert.ok(page.includes(`data-project="${slug}"`), `${route} renders the correct project`);
    assert.ok(page.includes(`<h1 id="case-title">${project.title}</h1>`), `${route} has a static heading`);
    assert.ok(page.includes(`https://portfolio.aferapokitaysky.app/${project.image}`), `${route} has its own OG image`);
  }
});

test('the home social image is a full-size PNG and matches the metadata', () => {
  const image = fs.readFileSync(path.join(root, 'assets/og-banner.png'));
  assert.equal(image.subarray(1, 4).toString(), 'PNG');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(indexHtml.includes('https://portfolio.aferapokitaysky.app/assets/og-banner.png'));
  const bannerSource = fs.readFileSync(path.join(root, 'assets/og-banner.html'), 'utf8');
  assert.match(bannerSource, /IBM Plex Sans Condensed/);
  assert.match(bannerSource, /color: #000/);
  assert.match(indexHtml, /og-banner\.png\?v=2/);
});

test('0xDash leads the portfolio and Poruch has a complete case', () => {
  const first = indexHtml.match(/<article class="project project-wide reveal">([\s\S]*?)<\/article>/);
  assert.ok(first?.[1].includes('project-0xdash.html'));
  assert.equal(projects['0xdash'].next, 'poruch');
  assert.equal(projects.poruch.repoUrl, 'https://github.com/aferapokitaysky/poruch');
  assert.equal(projects.poruch.logo, 'assets/poruch/logo.png');
  const poruchLogo = fs.readFileSync(path.join(root, projects.poruch.logo));
  assert.equal(poruchLogo.subarray(1, 4).toString(), 'PNG');
  assert.equal(poruchLogo.readUInt32BE(16), 2172);
  assert.equal(poruchLogo.readUInt32BE(20), 724);
  assert.ok(!projects.taskhunt);
  for (const slug of ['0xdash', 'poruch']) {
    const project = projects[slug];
    assert.ok(project.built.length >= 5);
    assert.ok(project.notes.length >= 3);
    assert.ok(fs.existsSync(path.join(root, project.logo)));
  }
});

test('architecture sections describe the actual messaging systems and expose sources', () => {
  for (const [slug, technology] of [['0xdash', 'BullMQ'], ['poruch', 'RabbitMQ']]) {
    const architecture = projects[slug].architecture;
    assert.ok(architecture.cards.length >= 5);
    assert.ok(architecture.source.startsWith('https://github.com/'));
    assert.ok(projects[slug].tech.includes(technology));
    const page = fs.readFileSync(path.join(root, `project-${slug}.html`), 'utf8');
    assert.match(page, /id="case-architecture">/);
    assert.ok(page.includes(architecture.source));
    assert.ok(page.includes(technology));
  }
  assert.ok(!projects.poruch.tech.includes('BullMQ'));
});

test('every case includes a localized architecture and data flow', () => {
  for (const [slug, project] of Object.entries(projects)) {
    const architecture = project.architecture;
    assert.ok(architecture, `${slug} has architecture`);
    assert.ok(architecture.cards.length >= 5, `${slug} describes its components`);
    for (const language of ['en', 'ru', 'uk']) {
      assert.ok(architecture.intro[language]);
      assert.ok(architecture.flow[language]);
      for (const card of architecture.cards) {
        assert.ok(card.title[language]);
        assert.ok(card.body[language]);
      }
    }
    const page = fs.readFileSync(path.join(root, `project-${slug}.html`), 'utf8');
    assert.match(page, /id="case-architecture">/);
    if (architecture.source) assert.ok(page.includes(architecture.source));
  }
  assert.ok(!projects['anonymous-creo'].architecture.source);
});

test('Anonymous Creo links directly to its Telegram bot', () => {
  const project = projects['anonymous-creo'];
  assert.equal(project.liveUrl, `https://t.me/${project.botUsername}`);
  const page = fs.readFileSync(path.join(root, 'project-anonymous-creo.html'), 'utf8');
  assert.ok(page.includes('href="https://t.me/anoncreo_bot"'));
  assert.ok(page.includes('@anoncreo_bot'));
  assert.ok(page.includes('case-action-bot'));
});

test('each project has a localized architecture flow', () => {
  for (const [slug, project] of Object.entries(projects)) {
    assert.equal(project.architecture.diagram.length, 5, slug);
    for (const step of project.architecture.diagram) {
      for (const language of ['en', 'ru', 'uk']) assert.ok(step[language], `${slug}: ${language}`);
    }
    const page = fs.readFileSync(path.join(root, `project-${slug}.html`), 'utf8');
    assert.ok(page.includes('class="diagram-steps"'), slug);
  }
});
