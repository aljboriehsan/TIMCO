// Render a timco ad video from video/<id>/scene.html + script.json (+ optional vo/ and music).
//
//   node video/render.mjs video/110                 → video/110/out/timco-110.mp4
//   node video/render.mjs video/110 --stills 1,5,9  → PNG previews at those seconds
//   node video/render.mjs video/110 --timeline      → print the timeline only
//
// Voice-over: video/<id>/vo/01.mp3 … NN.mp3 (or .wav/.m4a), one file per line in script.json.
// Each scene lasts as long as its voice-over lines. Missing files → duration estimated from word count.
// Music (optional): video/<id>/music.mp3 — mixed low under the voice, faded out at the end.

import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const { chromium } = createRequire(import.meta.url)('playwright');   // npm i playwright (if not installed)

const dir = path.resolve(process.argv[2] || 'video/110');
const args = process.argv.slice(3);
const opt = (name) => { const i = args.indexOf(name); return i < 0 ? null : (args[i + 1] ?? true); };

const script = JSON.parse(fs.readFileSync(path.join(dir, 'script.json'), 'utf8'));
const [W, H] = script.size; const FPS = script.fps;
const LEAD = 0.35, TAIL = 1.4, GAP = script.gap_after_line ?? 0.35;

const probe = (f) => parseFloat(execFileSync('ffprobe',
  ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const findVo = (n) => {
  for (const ext of ['mp3', 'wav', 'm4a', 'ogg']) {
    const f = path.join(dir, 'vo', `${String(n).padStart(2, '0')}.${ext}`);
    if (fs.existsSync(f)) return f;
  }
  return null;
};

// ---- timeline ----
let cursor = LEAD;
const lines = script.lines.map((L) => {
  const file = findVo(L.n);
  const words = L.voice.split(/\s+/).filter(Boolean).length;
  const dur = file ? probe(file) : +(words * 0.37 + 0.4).toFixed(2);
  const line = { n: L.n, scene: L.scene, caption: L.caption, file, start: +cursor.toFixed(3), dur, end: +(cursor + dur).toFixed(3) };
  cursor += dur + GAP;
  return line;
});
const total = +(lines.at(-1).end + TAIL).toFixed(3);
const sceneIds = [...new Set(lines.map((l) => l.scene))];
const scenes = sceneIds.map((id, i) => {
  const first = lines.find((l) => l.scene === id);
  const nextFirst = lines.find((l) => l.scene === sceneIds[i + 1]);
  return { id, start: i === 0 ? 0 : +(first.start - 0.2).toFixed(3), end: nextFirst ? +(nextFirst.start - 0.2).toFixed(3) : total };
});
const timeline = { total, captions: script.captions, lines, scenes };

const voCount = lines.filter((l) => l.file).length;
console.log(`timeline: ${total.toFixed(2)}s, ${lines.length} lines (${voCount} with voice-over files)`);
for (const s of scenes) console.log(`  ${s.id.padEnd(8)} ${s.start.toFixed(2)} → ${s.end.toFixed(2)}`);
if (opt('--timeline')) process.exit(0);

// ---- browser ----
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('page error:', e.message));
// serve the repository over local HTTP (file:// would block reading image pixels for the cut-outs)
const root = path.resolve(dir, '../..');
const MIME = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript' };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/${path.relative(root, path.join(dir, 'scene.html')).split(path.sep).join('/')}`;
await page.goto(url, { waitUntil: 'networkidle' });
const info = await page.evaluate((tl) => window.setup(tl), timeline);
if (!info.fonts.some((f) => f.startsWith('Cairo'))) console.warn('WARNING: Cairo font did not load');

const outDir = path.join(dir, 'out'); fs.mkdirSync(outDir, { recursive: true });

const stills = opt('--stills');
if (stills) {
  for (const s of String(stills).split(',').map(Number)) {
    await page.evaluate((t) => window.render(t), s);
    const f = path.join(outDir, `still-${s.toFixed(1)}s.png`);
    await page.screenshot({ path: f });
    console.log('wrote', f);
  }
  await browser.close(); server.close(); process.exit(0);
}

// ---- ffmpeg ----
const out = path.join(outDir, opt('--out') || `timco-${script.package_id}.mp4`);
const ff = ['-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-'];
const filters = []; const mixIn = []; let idx = 1;
for (const L of lines.filter((l) => l.file)) {
  ff.push('-i', L.file);
  const ms = Math.round(L.start * 1000);
  filters.push(`[${idx}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${ms}|${ms}[v${idx}]`);
  mixIn.push(`[v${idx}]`); idx++;
}
const music = ['mp3', 'wav', 'm4a'].map((e) => path.join(dir, `music.${e}`)).find(fs.existsSync);
if (music) {
  ff.push('-stream_loop', '-1', '-i', music);
  const vol = voCount ? 0.16 : 0.6;
  filters.push(`[${idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${vol},afade=t=in:d=0.6,afade=t=out:st=${(total - 1.6).toFixed(2)}:d=1.6[m]`);
  mixIn.push('[m]'); idx++;
}
if (mixIn.length) {
  filters.push(`${mixIn.join('')}amix=inputs=${mixIn.length}:duration=longest:normalize=0,apad,atrim=0:${total}[aout]`);
  ff.push('-filter_complex', filters.join(';'), '-map', '0:v', '-map', '[aout]');
} else {
  ff.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-map', '0:v', '-map', '1:a');
}
ff.push('-t', String(total), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
  '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out);

const proc = spawn('ffmpeg', ff, { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((res, rej) => proc.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
const frames = Math.round(total * FPS);
const t0 = Date.now();
for (let i = 0; i < frames; i++) {
  await page.evaluate((t) => window.render(t), i / FPS);
  const buf = await page.screenshot({ type: 'jpeg', quality: 94 });
  if (!proc.stdin.write(buf)) await new Promise((r) => proc.stdin.once('drain', r));
  if (i % 60 === 0) process.stdout.write(`\rframe ${i}/${frames}`);
}
proc.stdin.end();
await done; await browser.close(); server.close();
console.log(`\rwrote ${out} (${frames} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s)`);
