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
      code = code.replace(
        'M=await fetch("/assets/orb-drift.bin");if(!M.ok)throw Error("Unable to load the orb drift recording");const y=await M.arrayBuffer(),',
        'y=Uint8Array.from(atob(window.__orbDrift),c=>c.charCodeAt(0)).buffer,',
      );
      if (!code.includes("window.__orbDrift")) throw new Error("Orb recording path changed");
      code = code.replace(
        /if\(R\)try\{const\{workerPacking:e\}=await import\("\.\/orbs\/worker-client\.js"\);r=await e\(y,h,\(\)=>\{[\s\S]*?\}\)\}catch\{\}r\?\?=z\(new Int8Array\(y\),h\)/,
        "r=z(new Int8Array(y),h)",
      );
      if (code.includes("worker-client.js")) throw new Error("Orb worker path changed");
      const sceneApi = "{element:i,setActive(e){e!==a&&(a=e,f())},printTo(e,t){n&&(u(P,!1,!0),e.drawImage(i,t.left,t.top,t.width,t.height))}}";
      if (!code.includes(sceneApi)) throw new Error("Orb scene API changed");
      code = code.replace(sceneApi, "{element:i,setActive(e){e!==a&&(a=e,f())},pulseAt(e){if(!a||e.button!==0)return;const{u:t,v:s}=E(e);if(d.matches&&r.settlePulse){r.settlePulse(t,s);return}if(r.pulseAt(t,s),d.matches){for(let m=0;m<32;m++)r.advance();r.clearInput(),u(1,!0)}},printTo(e,t){n&&(u(P,!1,!0),e.drawImage(i,t.left,t.top,t.width,t.height))}}");
    }
    fs.writeFileSync(path.join(to, entry.name), code);
  }
}

try {
  copyAndAdapt();
  const recording = fs.readFileSync(path.join(root, "assets/gestalt/orb-drift.bin")).toString("base64");
  fs.writeFileSync(
    path.join(temporary, "entry.js"),
    `window.__orbDrift=${JSON.stringify(recording)};\nimport {createScene as orbs} from './orbs.js';\nwindow.portfolioScenes={orbs};\n`,
  );
  execFileSync(
    "npx",
    [
      "--yes", "esbuild@0.28.2", path.join(temporary, "entry.js"),
      "--bundle", "--minify", "--format=iife", "--platform=browser", "--target=es2020",
      `--outfile=${path.join(root, "js/gestalt-scenes.js")}`,
    ],
    { stdio: "inherit" },
  );
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
