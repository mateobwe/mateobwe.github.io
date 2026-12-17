// Turns pa11y-ci JSON output into GitHub annotations.
import { readFileSync, existsSync } from 'node:fs';
if (!existsSync('pa11y.json')) process.exit(0);
const out = JSON.parse(readFileSync('pa11y.json', 'utf8'));
console.log(`::notice title=pa11y::${out.passes}/${out.total} URLs passed, ${out.errors} errors`);
let n = 0;
for (const [url, issues] of Object.entries(out.results)) {
  for (const i of issues) {
    if (n++ >= 40) break;
    const msg = `${i.code ?? ''} — ${i.message ?? i} — ${i.selector ?? ''}`.replace(/\r?\n/g, ' ').slice(0, 900);
    console.log(`::error title=pa11y ${new URL(url).pathname}::${msg}`);
  }
}
