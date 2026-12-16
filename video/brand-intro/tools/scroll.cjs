// Records the website scrolling, one screenshot per frame (30 fps, 6 s).
const {chromium} = require('playwright');
const out = process.argv[2];
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
// [start s, end s, from y, to y]
const MOVES = [[0.9, 2.1, 0, 700], [2.4, 3.5, 700, 1500], [3.8, 4.9, 1500, 2300]];
const yAt = (t) => {
  let y = 0;
  for (const [a, b, y0, y1] of MOVES) {
    if (t >= b) y = y1;
    else if (t > a) y = y0 + (y1 - y0) * ease((t - a) / (b - a));
  }
  return Math.round(y);
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true});
  await p.goto('file://' + require('path').resolve(__dirname, '../../../website/index.html'));
  await p.addStyleTag({content: 'html{scroll-behavior:auto !important}'});
  await p.waitForTimeout(1500);
  for (let i = 0; i < 180; i++) {
    await p.evaluate((y) => window.scrollTo(0, y), yAt(i / 30));
    await p.screenshot({path: `${out}/${String(i).padStart(4, '0')}.png`});
  }
  await b.close();
})();
