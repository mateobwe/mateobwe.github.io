// Runs axe-core (WCAG 2 A/AA) on the built site in both themes and prints one GitHub
// annotation per page+rule with the failing selectors and axe's explanation
// (contrast ratio, colors…). Exit code 1 if any violation.
import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.env.BASE_URL ?? 'http://localhost:8080';
const paths = ['/', '/fr/', '/projects/qutohack-2026/', '/projects/firepulse/', '/projects/pir-voice-game/', '/projects/sdci-kubernetes-controller/', '/projects/spotify-data-analysis/', '/projects/bubblehunt/', '/fr/projects/firepulse/', '/404.html'];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
});
let total = 0;
for (const theme of ['dark', 'light']) {
  for (const path of paths) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.evaluateOnNewDocument((t) => localStorage.setItem('theme', t), theme);
    await page.goto(base + path, { waitUntil: 'networkidle0' });
    await page.addScriptTag({ content: axeSource });
    const res = await page.evaluate(() =>
      // @ts-ignore
      axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }),
    );
    for (const v of res.violations) {
      total += v.nodes.length;
      const details = v.nodes
        .slice(0, 6)
        .map((n) => `${n.target.join(' ')} → ${(n.any[0] ?? n.all[0] ?? n.none[0])?.message ?? n.failureSummary}`)
        .join(' || ');
      console.log(`::error title=axe ${theme} ${path} ${v.id} (${v.nodes.length})::${details.replace(/\r?\n/g, ' ')}`);
    }
    console.log(`${theme} ${path}: ${res.violations.length} rules violated, ${res.incomplete.length} incomplete`);
    await page.close();
  }
}
await browser.close();
console.log(`::notice title=axe::${total} failing nodes across ${paths.length * 2} page/theme combinations`);
process.exit(total ? 1 : 0);
