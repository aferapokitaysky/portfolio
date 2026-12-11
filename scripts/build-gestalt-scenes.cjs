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
      code = code.replaceAll('"/assets/cloth-still.webp?v=6"', "clothPoster");
      code = code.replaceAll(
        '"/assets/cloth-still-small.webp?v=6"',
        "clothPoster",
      );
      code = code.replaceAll('"/assets/cloth-light.mp4?v=6"', "clothVideo");
      code = code.replaceAll('"/assets/cloth-small.mp4?v=6"', "clothVideo");
      code = code.replace(
        'n.setAttribute("data-painted","")',
        'n.setAttribute("data-painted",""),n.dataset.frame=String(i)',
      );
      const poster = fs
        .readFileSync(path.join(root, "assets/gestalt/cloth-still-small.webp"))
        .toString("base64");
      const video = fs
        .readFileSync(path.join(root, "assets/gestalt/cloth-small.mp4"))
        .toString("base64");
      code =
        `const clothPoster="data:image/webp;base64,${poster}";const clothVideo="data:video/mp4;base64,${video}";` +
        code;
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
