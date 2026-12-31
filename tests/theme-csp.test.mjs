import assert from "node:assert";
import { readFileSync, existsSync } from "node:fs";

const layout = readFileSync("site/src/layouts/BaseLayout.astro", "utf8");
const css = readFileSync("site/src/styles/global.css", "utf8");
const index = readFileSync("site/src/pages/index.astro", "utf8");
const headers = readFileSync("site/public/_headers", "utf8");
const theme = readFileSync("site/public/theme.js", "utf8");

// External pre-paint theme script only, no inline script body in the layout.
assert.ok(layout.includes('<script is:inline src="/theme.js"></script>'), "external theme script");
assert.ok(!/<script(?![^>]*src=)[^>]*>/.test(layout), "no inline script in layout");
assert.ok(theme.includes("prefers-color-scheme"), "theme respects system preference");
assert.ok(theme.includes("skills-agentic-workflows-that-read-the-room:theme"), "theme storage key");
assert.ok(layout.includes('id="theme-toggle"'), "theme toggle present");
assert.ok(layout.includes('class="skip-link"'), "skip link present");

// Both themes defined, hero cards in normal flow (no absolute overlap).
assert.ok(css.includes(':root[data-theme="dark"]'), "dark theme variables");
assert.ok(css.includes(':root[data-theme="light"]'), "light theme variables");
assert.ok(!/\.hero-card\s*\{[^}]*position:\s*absolute/.test(css), "hero cards not absolutely positioned");
assert.ok(css.includes("prefers-reduced-motion"), "reduced motion respected");
assert.ok(css.includes(":focus-visible"), "visible focus style");

// CSP: external scripts only, no unsafe-inline for scripts.
const csp = headers.split("\n").find((l) => l.includes("Content-Security-Policy")) || "";
assert.ok(csp.includes("script-src 'self' https://auth.productbyronee.me"), "CSP script-src");
assert.ok(!csp.includes("unsafe-inline"), "no unsafe-inline anywhere");
assert.ok(csp.includes("object-src 'none'"), "CSP object-src none");
assert.ok(csp.includes("frame-ancestors 'none'"), "CSP frame-ancestors none");

// Exercise content preserved.
for (const f of [".github/steps/1-step.md", ".github/steps/2-step.md", ".github/steps/3-step.md",
                 ".github/steps/x-review.md", "site/content/github-info.md", "notes/mona-notes.md"]) {
  assert.ok(existsSync(f), `exercise file preserved: ${f}`);
}
assert.ok(index.includes("The newest GitHub updates, organized for busy developers."), "hero copy preserved");
assert.ok(index.includes("github-info.md"), "content source preserved");
console.log("theme/csp/exercise-preservation tests passed");
