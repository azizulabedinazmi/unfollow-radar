// Publishes the built page to GitHub Pages without GitHub Actions:
// builds, then pushes public/index.html to the gh-pages branch, which Pages serves.
//   npm run publish-page
const { execSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const run = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: "inherit" });
const read = (cmd, cwd = root) => execSync(cmd, { cwd }).toString().trim();

if (read("git status --porcelain -- src public scripts package.json package-lock.json")) {
  console.error("Commit your changes first, so the page matches a commit in the repo.");
  process.exit(1);
}
run("npm run build");
if (read("git status --porcelain -- public unfollow-radar.console.js")) {
  console.error("The fresh build differs from the committed files. Commit public/index.html and unfollow-radar.console.js first.");
  process.exit(1);
}

const remote = read("git remote get-url origin");
const commit = read("git rev-parse --short HEAD");
const name = read("git config user.name");
const email = read("git config user.email");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "unfollow-radar-page-"));
fs.copyFileSync(path.join(root, "public", "index.html"), path.join(dir, "index.html"));
fs.writeFileSync(path.join(dir, ".nojekyll"), "");
run("git init -q -b gh-pages", dir);
run(`git -c user.name="${name}" -c user.email="${email}" add -A`, dir);
run(`git -c user.name="${name}" -c user.email="${email}" commit -q -m "Built page from main ${commit}"`, dir);
run(`git push -q -f "${remote}" gh-pages`, dir);
fs.rmSync(dir, { recursive: true, force: true });
console.log(`\nPublished ${commit}. Live in about a minute: https://azizulabedinazmi.github.io/unfollow-radar/\n`);
