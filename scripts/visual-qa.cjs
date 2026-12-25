const { spawn } = require("node:child_process");
const fs = require("node:fs");
const assert = require("node:assert/strict");

const chromePath =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9337;
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--allow-file-access-from-files",
    "--hide-scrollbars",
    `--remote-debugging-port=${port}`,
    "--user-data-dir=/tmp/portfolio-visual-qa-profile",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const connect = async () => {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const pages = await (
        await fetch(`http://127.0.0.1:${port}/json/list`)
      ).json();
      const page = pages.find((entry) => entry.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch (error) {
      if (attempt === 29) throw error;
    }
    await delay(100);
  }
  throw new Error("Chrome DevTools did not start");
};

const run = async () => {
  const socket = new WebSocket(await connect());
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) return;
    const request = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const requestId = ++id;
      pending.set(requestId, { resolve, reject });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  const evaluate = async (expression) =>
    (
      await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      })
    ).result.value;

  await send("Page.enable");
  const cases = [
    "0xdash",
    "poruch",
    "sho-events",
    "anonymous-creo",
    "slate-capital",
    "player",
    "kpk-alert",
    "loupe",
  ];
  for (const [name, width, height, file] of [
    ["home-wide", 1920, 1080, "index.html"],
    ["home-desktop", 1440, 900, "index.html"],
    ["home-tablet", 778, 900, "index.html"],
    ["home-mobile", 390, 844, "index.html"],
    ["home-compact", 320, 700, "index.html"],
    ["case-desktop", 1440, 900, "project-anonymous-creo.html"],
    ["case-compact", 320, 700, "project-anonymous-creo.html"],
    ...cases.map((slug) => [
      `case-${slug}-mobile`,
      390,
      844,
      `project-${slug}.html`,
    ]),
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
    await send("Page.navigate", { url: `file://${process.cwd()}/${file}` });
    await delay(name === "home-wide" ? 4000 : 1200);
    const metrics = await evaluate(`(() => ({
      viewport: innerWidth,
      visualViewport: visualViewport.width,
      scrollWidth: document.documentElement.scrollWidth,
      overflow: [...document.querySelectorAll('body *')].filter((element) => {
        const box = element.getBoundingClientRect();
        return box.width && box.right > ${width} + 2 && getComputedStyle(element).position !== 'fixed';
      }).slice(0, 8).map((element) => ({
        tag: element.tagName,
        className: typeof element.className === 'string' ? element.className : '',
        width: Math.round(element.getBoundingClientRect().width),
        right: Math.round(element.getBoundingClientRect().right)
      })),
      videoTime: document.querySelector('video')?.currentTime,
      videoReady: document.querySelector('.cloth-video')?.readyState,
      orbError: document.querySelector('#security-orbs')?.dataset.sceneError,
      widths: {
        html: document.documentElement.clientWidth,
        body: document.body.clientWidth,
        bodyScroll: document.body.scrollWidth,
        flow: document.querySelector('.site-flow')?.clientWidth,
        video: document.querySelector('.cloth-video')?.clientWidth
      },
      oversized: [...document.querySelectorAll('body *')].filter((element) => element.scrollWidth > element.clientWidth + 2 && element.clientWidth > 0).slice(0, 8).map((element) => ({ tag: element.tagName, className: typeof element.className === 'string' ? element.className : '', text: element.textContent.trim().slice(0, 40), width: element.clientWidth, scroll: element.scrollWidth })),
      imageFit: getComputedStyle(document.querySelector('.project-image img, #case-image')).objectFit,
      imageLoaded: document.querySelector('.project-image img, #case-image').naturalWidth > 0,
      canvasWidth: document.querySelector('#security-orbs')?.width,
      caseHeader: (() => {
        const header = document.querySelector('.case-header');
        if (!header) return null;
        return {
          links: header.querySelectorAll('.nav a').length,
          grid: getComputedStyle(header).gridTemplateColumns,
          cursorReady: Boolean(document.querySelector('.custom-cursor')),
          nextThumbClass: document.querySelector('.case-next-thumb')?.className || '',
          logoFilter: getComputedStyle(document.querySelector('.case-next-thumb.has-logo img') || document.body).filter
        };
      })()
    }))()`);
    process.stdout.write(`${name}: ${JSON.stringify(metrics)}\n`);
    assert.equal(metrics.viewport, width, `${name}: layout viewport expanded`);
    assert.equal(metrics.scrollWidth, width, `${name}: horizontal overflow`);
    assert.equal(metrics.imageFit, "contain", `${name}: artwork is cropped`);
    assert.ok(metrics.imageLoaded, `${name}: artwork did not load`);
    assert.ok(metrics.videoReady >= 2, `${name}: cloth video did not load`);
    if (file === "project-anonymous-creo.html") {
      const bot = await evaluate(`(() => {
        const original = document.querySelector('#case-lang-switch .active')?.dataset.lang;
        const labels = {};
        for (const lang of ['en', 'ru', 'uk']) {
          document.querySelector('#case-lang-switch [data-lang="' + lang + '"]').click();
          labels[lang] = document.querySelector('.case-action-bot span').textContent;
        }
        if (original) document.querySelector('#case-lang-switch [data-lang="' + original + '"]').click();
        const link = document.querySelector('.case-action-bot');
        return { href: link.href, labels, username: link.querySelector('small').textContent };
      })()`);
      assert.equal(bot.href, 'https://t.me/anoncreo_bot');
      assert.equal(bot.username, '@anoncreo_bot');
      assert.equal(new Set(Object.values(bot.labels)).size, 3);
    }
    if (file === "project-0xdash.html" || file === "project-poruch.html") {
      const architecture = await evaluate(`(() => {
        const section = document.querySelector('#case-architecture');
        const original = document.querySelector('#case-lang-switch .active')?.dataset.lang;
        const titles = {};
        for (const lang of ['en', 'ru', 'uk']) {
          document.querySelector('#case-lang-switch [data-lang="' + lang + '"]').click();
          titles[lang] = section.querySelector('[data-copy="architecture"]').textContent;
        }
        if (original) document.querySelector('#case-lang-switch [data-lang="' + original + '"]').click();
        return { hidden: section.hidden, cards: section.querySelectorAll('article').length, titles };
      })()`);
      assert.equal(architecture.hidden, false);
      assert.ok(architecture.cards >= 5);
      assert.equal(new Set(Object.values(architecture.titles)).size, 3);
    }
    if (name.startsWith("case-")) {
      assert.equal(metrics.caseHeader.links, 4, `${name}: home navigation is incomplete`);
      if (name === "case-desktop") {
        assert.ok(metrics.caseHeader.cursorReady, `${name}: custom cursor did not initialize`);
      }
      if (name === "case-loupe-mobile") {
        assert.equal(metrics.caseHeader.logoFilter, "none", `${name}: next-project artwork was recolored`);
      }
    }
    await delay(220);
    const laterVideoTime = await evaluate(
      "document.querySelector('.cloth-video').currentTime",
    );
    assert.ok(
      Number(laterVideoTime) > Number(metrics.videoTime),
      `${name}: cloth recording is frozen`,
    );
    const screenshot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    fs.writeFileSync(
      `/tmp/portfolio-${name}.png`,
      Buffer.from(screenshot.data, "base64"),
    );
    if (file === "index.html") {
      await evaluate(
        `window.scrollTo(0, document.querySelector('#credentials').getBoundingClientRect().top + scrollY - 50)`,
      );
      await delay(750);
      const certificates = await evaluate(`(() => ({
        count: document.querySelectorAll('.credential').length,
        imagesVisible: [...document.querySelectorAll('.credential-media img')].every(image => getComputedStyle(image.parentElement).opacity !== '0' && image.getBoundingClientRect().height > 60),
        overflow: document.documentElement.scrollWidth > innerWidth,
      }))()`);
      assert.equal(certificates.count, 5);
      assert.ok(certificates.imagesVisible, `${name}: certificate images are hidden`);
      assert.ok(!certificates.overflow, `${name}: certificate layout overflows`);
      const certificatesShot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      fs.writeFileSync(`/tmp/portfolio-${name}-certificates.png`, Buffer.from(certificatesShot.data, "base64"));
      const selected = await evaluate(`(() => {
        document.querySelector('[data-credential="junior-cybersecurity"]').click();
        return {
          open: document.querySelector('#certificate-dialog').open,
          title: document.querySelector('#certificate-dialog-title').textContent,
          link: document.querySelector('#certificate-dialog-link').href
        };
      })()`);
      assert.ok(selected.open, `${name}: certificate dialog did not open`);
      assert.equal(selected.title, "Junior Cybersecurity Analyst Career Path");
      assert.ok(selected.link.includes("931dc900-4c0d-485c-9cfc-d1d644aea320"));
      const modalCursor = await evaluate(`(() => ({
        dialog: getComputedStyle(document.querySelector('#certificate-dialog')).cursor,
        close: getComputedStyle(document.querySelector('.certificate-close')).cursor,
        custom: document.querySelector('.custom-cursor') && getComputedStyle(document.querySelector('.custom-cursor')).visibility
      }))()`);
      assert.equal(modalCursor.dialog, "auto", `${name}: modal cursor is hidden`);
      assert.equal(modalCursor.close, "pointer", `${name}: close cursor is hidden`);
      if (modalCursor.custom) assert.equal(modalCursor.custom, "hidden", `${name}: custom cursor overlaps modal`);
      await evaluate("document.querySelector('.certificate-close').click()");
      assert.ok(!(await evaluate("document.querySelector('#certificate-dialog').open")));
      await evaluate(
        `window.scrollTo(0, document.querySelector('#contact').getBoundingClientRect().top + scrollY - 50)`,
      );
      await delay(700);
      assert.ok(
        await evaluate(
          "document.querySelector('#security-orbs').hasAttribute('data-painted')",
        ),
        `${name}: orb scene did not paint`,
      );
      const orbScreenshot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: false,
      });
      fs.writeFileSync(
        `/tmp/portfolio-${name}-contact.png`,
        Buffer.from(orbScreenshot.data, "base64"),
      );
    }
  }
  socket.close();
};

run()
  .catch((error) => {
    process.stderr.write(`${error.stack}\n`);
    process.exitCode = 1;
  })
  .finally(() => chrome.kill());
