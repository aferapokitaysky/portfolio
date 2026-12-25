# ptrkxlord portfolio

Personal trilingual portfolio published at [portfolio.aferapokitaysky.app](https://portfolio.aferapokitaysky.app/). The project cases are available in English, Russian and Ukrainian.

The site is a static project with no build step:

- `index.html` — content, SEO metadata and EN/RU/UA text;
- `project.html` — shared case-page template and a fallback for old `?project=` links;
- `project-*.html` — static case pages with per-project social and search metadata;
- `css/preview.css`, `css/glass.css` — responsive layout, typography and glass surfaces;
- `css/project.css`, `css/preview-case.css` — project-page layout and styling;
- `js/preview.js` — language switching, certificates and scroll interactions;
- `js/project.js` — trilingual project data, navigation and detail-page rendering;
- `scripts/generate-case-pages.cjs` — regenerates static case pages from the template and project data;
- `assets/og-banner.html`, `assets/og-waves.png` — source artwork for the generated social banner;
- `assets/` — project images, logos, portrait and favicon;
- `sitemap.xml`, `robots.txt` — search indexing.

The selected work includes 0xDash, Poruch, SHO Events, Anonymous Creo, Slate Capital, Aferapokitaysky Player, KGTA Alert and Loupe. Loupe is a Windows network inspector with Npcap-backed packet capture, process attribution and an explicit local HTTP(S) debugging proxy. KGTA Alert is an internal campus system; automatic alerts are disabled by default and require approval of the sources, scenarios and audio equipment setup. Its Windows edge service can keep local playback running without the central server; the operator PWA still requires a server connection.

The KGTA Alert mark in `assets/kpk-logo-512.png` is taken from the project's `Watcher.Api/wwwroot/images` assets.

Loupe's mark and interface previews in `assets/loupe/` are from the [Loupe repository](https://github.com/aferapokitaysky/Loupe).

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

After changing case content or the shared template, run `node scripts/generate-case-pages.cjs --write` and commit the generated pages. CI checks that they stay in sync.

## Deployment

GitHub Pages publishes the `main` branch. The custom domain is configured in `CNAME`.

## Project assets

0xDash branding comes from the [0xDash repository](https://github.com/aferapokitaysky/0xDash-OSINT-tool). The Poruch banner uses the letter mark and accent color from its web interface. Poruch is described as a partial MVP, following its [repository](https://github.com/aferapokitaysky/poruch).
