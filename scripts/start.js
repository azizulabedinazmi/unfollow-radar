// One command: install (first time only), build, then open the copy page in your default browser.
//   npm start
const { execSync, spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const run = cmd => execSync(cmd, { cwd: root, stdio: "inherit" });

if (!fs.existsSync(path.join(root, "node_modules", ".bin"))) {
  console.log("\nFirst run: installing the exact locked build tools (no install scripts)...\n");
  run("npm ci --ignore-scripts --no-audit --no-fund");
}

run("npm run build");

const page = path.join(root, "public", "index.html");
console.log(`\nOpening ${page}\n`);
const opener =
  process.platform === "win32" ? ["cmd", ["/c", "start", "", page]] :
  process.platform === "darwin" ? ["open", [page]] :
  ["xdg-open", [page]];
spawn(opener[0], opener[1], { detached: true, stdio: "ignore" }).unref();
