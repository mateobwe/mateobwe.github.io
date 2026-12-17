// Turns Lighthouse CI results into GitHub annotations (visible without log access).
import { readFileSync, existsSync } from 'node:fs';

const dir = '.lighthouseci-reports';
if (existsSync(`${dir}/manifest.json`)) {
  const manifest = JSON.parse(readFileSync(`${dir}/manifest.json`, 'utf8'));
  for (const run of manifest.filter((r) => r.isRepresentativeRun)) {
    const s = run.summary;
    const fmt = (k) => Math.round((s[k] ?? 0) * 100);
    console.log(
      `::notice title=Lighthouse ${new URL(run.url).pathname}::perf ${fmt('performance')} · a11y ${fmt('accessibility')} · best ${fmt('best-practices')} · seo ${fmt('seo')}`,
    );
    const lhr = JSON.parse(readFileSync(run.jsonPath, 'utf8'));
    const failing = Object.values(lhr.audits)
      .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual')
      .slice(0, 8)
      .map((a) => `${a.id} (${a.score})${a.displayValue ? ' ' + a.displayValue : ''}`);
    if (failing.length) console.log(`::warning title=Lighthouse audits ${new URL(run.url).pathname}::${failing.join(' | ')}`);
  }
}
const assertFile = '.lighthouseci/assertion-results.json';
if (existsSync(assertFile)) {
  for (const a of JSON.parse(readFileSync(assertFile, 'utf8')).filter((r) => !r.passed)) {
    console.log(`::error title=Lighthouse assertion::${a.url} ${a.auditProperty ?? a.auditId}: ${a.actual} < ${a.expected}`);
  }
}
