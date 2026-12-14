import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {lerp, pop, prog} from '../anim';
import {Green, Headline, useGlobalTime} from '../components';
import {C, fontFamily} from '../theme';
import {WORDMARK_PARTS, WORDMARK_SIZE} from '../wordmark-path';

/*
 * Scene 1+2 (0 – 11.3 s): products fly in and circle on the two orbits of the
 * timco symbol, spin faster, shrink into the rings and become the logo. Then the
 * wordmark "تيمكو" is written stroke by stroke, and the subtitle follows.
 *
 * Geometry is in the pixel space of symbol.png (1218 × 1076); the two rings were
 * fitted as ellipses (centre, semi-axes, rotation).
 */
const SYMBOL = {w: 1218, h: 1076};
const REF = {x: 606, y: 535}; // centre of the symbol
const RINGS = [
  {key: 'green', src: 'brand/symbol-green.png', color: C.green, cx: 612.5, cy: 543.5, a: 534, b: 192, rot: (-146 * Math.PI) / 180, phase: 0.35},
  {key: 'blue', src: 'brand/symbol-blue.png', color: '#15598C', cx: 600.4, cy: 526.6, a: 600, b: 178, rot: (142.1 * Math.PI) / 180, phase: 0},
];
const PRODUCTS = ['106', '201', '302', '107', '209', '405', '120', '211', '301', '109', '207', '411', '303', '200'];

// Logo lock-up (same proportions as logo-ar.png, 860 px wide)
const K = 860 / 2603;
const LOCK = {symLeft: 110, symTop: 690 - (SYMBOL.h * K) / 2};
const WM = {left: LOCK.symLeft + 1351 * K, top: LOCK.symTop + 319 * K, w: WORDMARK_SIZE.w * K, h: WORDMARK_SIZE.h * K};

// Timeline (scene time = voice time + LEAD, see components.tsx)
const SPIN_START = 4.85;
const DONE = 6.05; // symbol complete
const SLIDE = 6.45;
const WRITE = 6.55;

const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

// Accumulated orbit angle: slow drift, then a cubic speed-up that sweeps one full turn.
const spin = (t: number) =>
  0.55 * t + 2 * Math.PI * Math.pow(interpolate(t, [SPIN_START, SPIN_START + 1.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), 3);

const onRing = (r: (typeof RINGS)[number], theta: number, k = 1) => {
  const x = r.a * k * Math.cos(theta);
  const y = r.b * k * Math.sin(theta);
  return {x: r.cx + x * Math.cos(r.rot) - y * Math.sin(r.rot), y: r.cy + x * Math.sin(r.rot) + y * Math.cos(r.rot)};
};

// Elliptical sector (in ring-parameter space) from th0 to th1, as an SVG path.
const sector = (r: (typeof RINGS)[number], th0: number, th1: number) => {
  const n = 72;
  const pts = [`M${r.cx},${r.cy}`];
  for (let i = 0; i <= n; i++) {
    const p = onRing(r, th0 + ((th1 - th0) * i) / n, 3);
    pts.push(`L${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  return pts.join(' ') + ' Z';
};

export const Opening: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);

  // where the symbol sits on screen and how big it is
  const merge = prog(t, SPIN_START, 1.15, easeInOut);
  const slide = prog(t, SLIDE, 0.8, easeInOut);
  const bounce = Math.sin(Math.PI * prog(t, DONE, 0.45, Easing.linear)) * 0.06;
  const scale = K * (lerp(2.4, 1.3, merge) * (1 - slide) + 1 * slide + bounce);
  const centre = {
    x: lerp(540, LOCK.symLeft + REF.x * K, slide),
    y: lerp(lerp(1090, 690, merge), LOCK.symTop + REF.y * K, slide),
  };
  const toScreen = (p: {x: number; y: number}) => ({x: centre.x + (p.x - REF.x) * scale, y: centre.y + (p.y - REF.y) * scale});

  const phi = spin(t);
  const sweep = Math.min(2 * Math.PI, phi - spin(SPIN_START));
  const drawing = t >= SPIN_START && t < DONE + 0.1;
  const productScale = 1 - prog(t, 5.15, 0.75, Easing.in(Easing.cubic));
  const headOut = prog(t, 4.85, 0.45);

  // products: 7 per ring, evenly spaced
  const items = PRODUCTS.map((id, i) => {
    const r = RINGS[i % 2];
    const theta = r.phase + ((Math.floor(i / 2) * 2 * Math.PI) / 7) + phi;
    const p = toScreen(onRing(r, theta));
    const depth = Math.sin(theta); // >0 = front half of the orbit
    const enter = prog(t, 0.15 + i * 0.06, 1.0);
    const from = {x: 540 + (p.x - 540) * 3.2, y: 1090 + (p.y - 1090) * 3.2 + (i % 3 - 1) * 200};
    return {
      id,
      x: lerp(from.x, p.x, enter),
      y: lerp(from.y, p.y, enter),
      s: (0.82 + 0.18 * depth) * productScale * lerp(1.4, 1, enter),
      o: Math.min(1, enter * 2) * Math.min(1, productScale * 3),
      z: Math.round(depth * 100) + 200,
    };
  });

  const ringBox = {left: centre.x - REF.x * scale, top: centre.y - REF.y * scale, w: SYMBOL.w * scale, h: SYMBOL.h * scale};
  const guide = prog(t, 0.3, 1.4, Easing.inOut(Easing.cubic)) * (1 - prog(t, 5.3, 0.5));

  // decorative orbits around the finished lock-up
  const deco = prog(t, 7.0, 1.4, Easing.inOut(Easing.cubic));
  const words = ['متجرُ', 'العنايةِ', 'الصيدلانية'];

  return (
    <AbsoluteFill>
      {/* headlines */}
      <Headline top={235} style={{...pop(t, 0.25), opacity: prog(t, 0.25) * (1 - headOut), translate: `0 ${(1 - prog(t, 0.25)) * 40 - headOut * 30}px`}}>
        العنايةُ بالبشرة
      </Headline>
      <Headline top={355} size={84} style={{...pop(t, 3.1), opacity: prog(t, 3.1) * (1 - headOut), translate: `0 ${(1 - prog(t, 3.1)) * 40 - headOut * 30}px`}}>
        تبدأ من <Green>الاختيار الصحيح</Green>
      </Headline>

      {/* large decorative orbits behind the lock-up */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {RINGS.map((r, i) => (
          <ellipse
            key={r.key}
            cx={540}
            cy={690}
            rx={470 - i * 30}
            ry={118 - i * 8}
            transform={`rotate(${(i ? -34 : 34) + (t - 7) * (i ? -2.5 : 2.5)} 540 690)`}
            fill="none"
            stroke={r.color}
            strokeOpacity={0.2}
            strokeWidth={2}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - deco}
          />
        ))}
      </svg>

      {/* orbit guides + the two rings of the symbol, drawn by an elliptical sweep */}
      <svg
        viewBox={`0 0 ${SYMBOL.w} ${SYMBOL.h}`}
        style={{position: 'absolute', left: ringBox.left, top: ringBox.top, width: ringBox.w, height: ringBox.h, overflow: 'visible'}}
      >
        <defs>
          {RINGS.map((r) => (
            <mask id={`m-${r.key}`} key={r.key} maskUnits="userSpaceOnUse" x={-3000} y={-3000} width={8000} height={8000}>
              <path d={sector(r, r.phase + spin(SPIN_START) - 0.02, r.phase + spin(SPIN_START) + sweep)} fill="#fff" />
            </mask>
          ))}
        </defs>
        {RINGS.map((r) => (
          <ellipse
            key={`g-${r.key}`}
            cx={r.cx}
            cy={r.cy}
            rx={r.a}
            ry={r.b}
            transform={`rotate(${(r.rot * 180) / Math.PI} ${r.cx} ${r.cy})`}
            fill="none"
            stroke={r.color}
            strokeOpacity={0.5}
            strokeWidth={3 / scale}
            strokeDasharray={`${7 / scale} ${9 / scale}`}
            opacity={guide}
          />
        ))}
        {t >= SPIN_START &&
          RINGS.map((r) => (
            <image key={r.key} href={staticFile(r.src)} width={SYMBOL.w} height={SYMBOL.h} mask={drawing && sweep < 2 * Math.PI ? `url(#m-${r.key})` : undefined} />
          ))}
      </svg>

      {/* pen heads at the drawing front */}
      {drawing &&
        RINGS.map((r) => {
          const p = toScreen(onRing(r, r.phase + phi));
          const o = Math.min(1, (t - SPIN_START) * 4) * (1 - prog(t, DONE - 0.1, 0.15));
          return (
            <div
              key={r.key}
              style={{
                position: 'absolute',
                left: p.x - 22,
                top: p.y - 22,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: `radial-gradient(circle, #fff 0%, #fff 30%, ${r.color} 55%, transparent 72%)`,
                boxShadow: `0 0 40px 14px ${r.color}55`,
                opacity: o,
              }}
            />
          );
        })}

      {/* burst when the symbol completes */}
      {[0, 1].map((i) => {
        const b = prog(t, DONE + i * 0.12, 0.9, Easing.out(Easing.cubic));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: centre.x - 300,
              top: centre.y - 300,
              width: 600,
              height: 600,
              borderRadius: '50%',
              border: `${4 - i}px solid ${i ? C.blue : C.green}`,
              scale: String(lerp(0.4, 1.5, b)),
              opacity: b > 0 && b < 1 ? (1 - b) * 0.55 : 0,
            }}
          />
        );
      })}

      {/* products */}
      {items.map((it) => (
        <div
          key={it.id}
          style={{
            position: 'absolute',
            left: it.x - 105,
            top: it.y - 130,
            width: 210,
            height: 260,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            scale: String(Math.max(0, it.s)),
            opacity: it.o,
            zIndex: it.z,
          }}
        >
          <Img
            src={staticFile(`products/${it.id}.png`)}
            style={{maxWidth: 210, maxHeight: 260, objectFit: 'contain', filter: 'drop-shadow(0 14px 16px rgba(27,36,48,0.22))'}}
          />
        </div>
      ))}

      {/* wordmark: outlines written right to left, then filled */}
      <svg
        viewBox={`0 0 ${WORDMARK_SIZE.w} ${WORDMARK_SIZE.h}`}
        style={{position: 'absolute', left: WM.left, top: WM.top, width: WM.w, height: WM.h, overflow: 'visible'}}
      >
        <defs>
          <clipPath id="wm-wipe">
            <rect x={(WORDMARK_SIZE.w + 60) * (1 - prog(t, WRITE + 0.35, 1.0, Easing.inOut(Easing.quad))) - 40} y={-50} width={WORDMARK_SIZE.w + 100} height={WORDMARK_SIZE.h + 100} />
          </clipPath>
        </defs>
        <path d={WORDMARK_PARTS.join(' ')} fill="#15598C" fillRule="evenodd" clipPath="url(#wm-wipe)" />
        {WORDMARK_PARTS.map((d, k) => {
          const w = prog(t, WRITE + (k < 5 ? 0.15 + k * 0.05 : 0), 1.0, Easing.inOut(Easing.quad));
          return (
            <path
              key={k}
              d={d}
              fill="none"
              stroke="#15598C"
              strokeWidth={6}
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - w}
              opacity={w > 0 ? 1 - prog(t, WRITE + 1.2, 0.4) : 0}
            />
          );
        })}
      </svg>

      {/* subtitle, word by word, with a line drawn under it */}
      <div dir="rtl" style={{position: 'absolute', top: 985, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22}}>
        {words.map((w, i) => {
          const p = prog(t, 7.55 + i * 0.3, 0.6);
          return (
            <span
              key={w}
              style={{
                fontFamily,
                fontWeight: 800,
                fontSize: 66,
                color: C.ink,
                opacity: p,
                translate: `0 ${(1 - p) * 30}px`,
                filter: `blur(${(1 - p) * 8}px)`,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
      {(() => {
        const l = prog(t, 8.25, 0.8, Easing.inOut(Easing.cubic));
        return (
          <>
            <div style={{position: 'absolute', top: 1108, left: 540 - 320 * l, width: 640 * l, height: 3, background: `linear-gradient(90deg, ${C.blue}00, ${C.blue}, ${C.green}, ${C.green}00)`}} />
            {[-1, 1].map((s) => (
              <div key={s} style={{position: 'absolute', top: 1103, left: 540 + s * 320 * l - 6.5, width: 13, height: 13, borderRadius: '50%', background: s < 0 ? C.blue : C.green, opacity: l}} />
            ))}
          </>
        );
      })()}

      {/* chips */}
      <div dir="rtl" style={{position: 'absolute', top: 1170, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30}}>
        {[
          {label: 'البشرة', at: 9.45},
          {label: 'الشعر', at: 10.05},
        ].map((c) => (
          <div
            key={c.label}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 18,
              background: '#fff',
              border: `3px solid ${C.green}`,
              borderRadius: 999,
              padding: '12px 40px',
              fontFamily,
              fontWeight: 800,
              fontSize: 56,
              color: C.ink,
              boxShadow: '0 14px 30px rgba(31,92,139,0.12)',
              ...pop(t, c.at, {y: 30, s: 0.6}),
            }}
          >
            <span style={{width: 18, height: 18, borderRadius: '50%', background: C.green}} />
            {c.label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
