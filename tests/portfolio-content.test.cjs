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
  const navigation = indexHtml.match(/<nav class="nav"[^>]*>(.*?)<\/nav>/)?.[1];
  assert.ok(navigation, 'main navigation exists');
  const sectionIds = [...navigation.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(sectionIds, ['work', 'stack', 'security-work', 'about']);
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
  assert.match(indexHtml, /project=loupe/);
  assert.equal(loupe.repoUrl, 'https://github.com/aferapokitaysky/Loupe');
  assert.ok(fs.existsSync(path.join(root, loupe.image)));
  assert.ok(fs.existsSync(path.join(root, loupe.logo)));
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/icon.png')));
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/wordmark.png')));
  assert.match(indexHtml, /class="loupe-lockup-mark" src="assets\/loupe\/icon\.png"/);
  assert.match(indexHtml, /class="loupe-lockup-wordmark" src="assets\/loupe\/wordmark\.png"/);
  assert.ok(fs.existsSync(path.join(root, 'assets/loupe/packets.png')));
  const styles = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.match(styles, /project-grid \.project-loupe \.project-media\{height:auto;min-height:0;aspect-ratio:1;background:#0b4f75/);
  assert.match(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8'), /project=loupe/);
});
