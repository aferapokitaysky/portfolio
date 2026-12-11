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
    "taskhunt",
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
      clothPainted: document.querySelector('.site-flow canvas')?.hasAttribute('data-painted'),
      clothFrame: document.querySelector('.site-flow canvas')?.dataset.frame,
      clothError: document.querySelector('.site-flow canvas')?.dataset.sceneError,
      orbError: document.querySelector('#security-orbs')?.dataset.sceneError,
      widths: {
        html: document.documentElement.clientWidth,
        body: document.body.clientWidth,
        bodyScroll: document.body.scrollWidth,
        flow: document.querySelector('.site-flow')?.clientWidth,
        canvas: document.querySelector('.site-flow canvas')?.clientWidth
      },
      oversized: [...document.querySelectorAll('body *')].filter((element) => element.scrollWidth > element.clientWidth + 2 && element.clientWidth > 0).slice(0, 8).map((element) => ({ tag: element.tagName, className: typeof element.className === 'string' ? element.className : '', text: element.textContent.trim().slice(0, 40), width: element.clientWidth, scroll: element.scrollWidth })),
      imageFit: getComputedStyle(document.querySelector('.project-image img, #case-image')).objectFit,
      imageLoaded: document.querySelector('.project-image img, #case-image').naturalWidth > 0,
      canvasWidth: document.querySelector('#security-orbs')?.width
    }))()`);
    process.stdout.write(`${name}: ${JSON.stringify(metrics)}\n`);
    assert.equal(metrics.viewport, width, `${name}: layout viewport expanded`);
    assert.equal(metrics.scrollWidth, width, `${name}: horizontal overflow`);
    assert.equal(metrics.imageFit, "contain", `${name}: artwork is cropped`);
    assert.ok(metrics.imageLoaded, `${name}: artwork did not load`);
    assert.ok(metrics.clothPainted, `${name}: cloth scene did not paint`);
    assert.ok(
      Number(metrics.clothFrame) >= 0,
      `${name}: cloth frame is missing`,
    );
    await delay(220);
    const laterVideoTime = await evaluate(
      "document.querySelector('.site-flow canvas').dataset.frame",
    );
    assert.ok(
      Number(laterVideoTime) > Number(metrics.clothFrame),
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
      const selected = await evaluate(`(() => {
        document.querySelector('[data-certificate="junior-cybersecurity"]').click();
        return {
          title: document.querySelector('#featured-certificate-title').textContent,
          link: document.querySelector('#featured-certificate-image-link').href
        };
      })()`);
      assert.equal(selected.title, "Junior Cybersecurity Analyst Career Path");
      assert.ok(selected.link.includes("931dc900-4c0d-485c-9cfc-d1d644aea320"));
      await evaluate(
        `window.scrollTo(0, document.querySelector('.orb-panel').getBoundingClientRect().top + scrollY - 120)`,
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
        `/tmp/portfolio-${name}-orbs.png`,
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
