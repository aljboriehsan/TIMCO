// Screenshot share-image jobs written by website/build.py --og.
// Usage: node website/tools/og.mjs <jobs.json>   (jobs: [{html, out}])
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const jobs = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 1200, height: 630}});
const dir = mkdtempSync(join(tmpdir(), 'og-'));
for (const [i, job] of jobs.entries()) {
  const file = join(dir, `${i}.html`);
  writeFileSync(file, job.html);
  await page.goto('file://' + file, {waitUntil: 'load'});
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path: job.out, type: 'jpeg', quality: 86});
}
await browser.close();
rmSync(dir, {recursive: true, force: true});
console.log(`og: ${jobs.length} images`);
