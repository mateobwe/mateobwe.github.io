// Turns pa11y-ci JSON output into GitHub annotations.
import { readFileSync, existsSync } from 'node:fs';
if (!existsSync('pa11y.json')) process.exit(0);
const out = JSON.parse(readFileSync('pa11y.json', 'utf8'));
console.log(`::notice title=pa11y::${out.passes}/${out.total} URLs passed, ${out.errors} errors`);
// GitHub shows at most 10 error annotations per step: one annotation per URL.
for (const [url, issues] of Object.entries(out.results)) {
  if (!Array.isArray(issues) || issues.length === 0) continue;
  const byCode = new Map();
  for (const i of issues) {
    const key = i.code ?? String(i);
    if (!byCode.has(key)) byCode.set(key, []);
    byCode.get(key).push(i.selector ?? '');
  }
  const summary = [...byCode].map(([code, sels]) => `${code} ×${sels.length}: ${sels.slice(0, 4).join(', ')}`).join(' || ');
  console.log(`::error title=pa11y ${url}::${summary.replace(/\r?\n/g, ' ').slice(0, 4000)}`);
}
