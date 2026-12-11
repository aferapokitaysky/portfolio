const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "vendor/gestalt");
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-scenes-"));

function copyAndAdapt(directory = "") {
  const from = path.join(source, directory);
  const to = path.join(temporary, directory);
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const relative = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      copyAndAdapt(relative);
      continue;
    }
    let code = fs.readFileSync(path.join(source, relative), "utf8");
    if (relative === "orbs.js") {
      const recording = fs
        .readFileSync(path.join(root, "assets/gestalt/orb-drift.bin"))
        .toString("base64");
      code = code.replace(
        '"/assets/orb-drift.bin"',
        `"data:application/octet-stream;base64,${recording}"`,
      );
      code = code.replace(
        /if\(R\)try\{const\{workerPacking:e\}=await import\("\.\/orbs\/worker-client\.js"\);r=await e\(y,h,\(\)=>\{[\s\S]*?\}\)\}catch\{\}r\?\?=z\(new Int8Array\(y\),h\)/,
        "r=z(new Int8Array(y),h)",
      );
      if (code.includes("worker-client.js"))
        throw new Error("Orb worker path changed");
    }
    if (relative === "cloth/playback.js") {
      code =
        'const O=60;function T(t,{url:b},_R,m){t.disableRemotePlayback=!0;t.muted=!0;t.defaultMuted=!0;t.loop=!0;t.playsInline=!0;t.preload="auto";t.setAttribute("webkit-playsinline","");t.setAttribute("playsinline","");t.addEventListener("error",m,{once:!0});t.src=b;try{t.load()}catch{}}export{O as playbackFps,T as startLoop};';
    }
    if (relative === "cloth/scene.js") {
      code = code.replace(
        "`/assets/cloth-${e}.bin?v=${C.contactVersion}`",
        "`data:application/octet-stream;base64,${window.__clothContact[e]}`",
      );
      if (!code.includes("window.__clothContact[e]"))
        throw new Error("Cloth recording path changed");
      for (const name of ["contact", "contact-still"]) {
        const recording = fs
          .readFileSync(path.join(root, `assets/gestalt/cloth-${name}.bin`))
          .toString("base64");
        fs.writeFileSync(
          path.join(temporary, `cloth-${name}.base64`),
          recording,
        );
      }
      code = code.replaceAll('"/assets/cloth-still.webp?v=6"', '"assets/gestalt/cloth-still-small.webp"');
      code = code.replaceAll(
        '"/assets/cloth-still-small.webp?v=6"',
        '"assets/gestalt/cloth-still-small.webp"',
      );
      code = code.replaceAll('"/assets/cloth-light.mp4?v=6"', '"assets/gestalt/cloth-small.mp4"');
      code = code.replaceAll('"/assets/cloth-small.mp4?v=6"', '"assets/gestalt/cloth-small.mp4"');
      code = code.replace(
        'const T=typeof r.requestVideoFrameCallback=="function";',
        'const T=!/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&typeof r.requestVideoFrameCallback=="function";',
      );
      code = code.replace(
        'r.muted=!0,r.playsInline=!0,r.loop=!0',
        'r.muted=!0,r.defaultMuted=!0,r.playsInline=!0,r.loop=!0,r.preload="auto",r.setAttribute("webkit-playsinline",""),r.setAttribute("playsinline","")',
      );
      code = code.replace(
        'K=Math.min(devicePixelRatio,3,Math.sqrt((o?24e5:3e5)/(i*m)),(o?2400:720)/Math.max(i,m))',
        'K=Math.min(devicePixelRatio,1.75,Math.sqrt((o?16e5:3e5)/(i*m)),(o?1920:720)/Math.max(i,m))',
      );
      code = code.replace(
        'n.setAttribute("data-painted","")',
        'n.setAttribute("data-painted",""),n.dataset.frame=String(i)',
      );
    }
    fs.writeFileSync(path.join(to, entry.name), code);
  }
}

try {
  copyAndAdapt();
  const contacts = ["contact", "contact-still"]
    .map(
      (name) =>
        `${JSON.stringify(name)}:${JSON.stringify(fs.readFileSync(path.join(temporary, `cloth-${name}.base64`), "utf8"))}`,
    )
    .join(",");
  const entry = `window.__clothContact={${contacts}};\nimport {createScene as cloth} from './cloth/scene.js';\nimport {createScene as orbs} from './orbs.js';\nwindow.portfolioScenes={cloth,orbs};\n`;
  fs.writeFileSync(path.join(temporary, "entry.js"), entry);
  execFileSync(
    "npx",
    [
      "--yes",
      "esbuild@0.28.2",
      path.join(temporary, "entry.js"),
      "--bundle",
      "--minify",
      "--format=iife",
      "--platform=browser",
      "--target=es2020",
      `--outfile=${path.join(root, "js/gestalt-scenes.js")}`,
    ],
    { stdio: "inherit" },
  );
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
