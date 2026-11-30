// Assemble the static site in _site/. The compiled CSS is already in dist/;
// everything the page references at a root-absolute path is copied next to it.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "_site");
const entries = ["index.html", "js", "imgs", "assets", "dist"];

for (const entry of entries) {
  if (!existsSync(join(root, entry))) {
    console.error(`build: missing ${entry}. Run the CSS build first.`);
    process.exit(1);
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const entry of entries) {
  cpSync(join(root, entry), join(out, entry), { recursive: true });
}

// GitHub Pages does not need to run Jekyll over a plain static site.
writeFileSync(join(out, ".nojekyll"), "");

console.log(`build: wrote ${out}`);
