import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pop, prog, lerp} from '../anim';
import {Green, Headline, Product, TopLogo, useGlobalTime} from '../components';
import {C} from '../theme';

// 4 × 3 grid of products; one of them (201) is "the right choice".
const GRID = ['106', '107', '120', '109', '200', '201', '207', '209', '211', '302', '405', '411'];
const HERO = '201';
const COLS = [877.5, 652.5, 427.5, 202.5]; // right to left
const ROWS = [820, 1130, 1440]; // baselines
const SELECT = 4.0; // "الاختيار الصحيح"

export const Hook: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  const sel = prog(t, SELECT, 0.9);
  const heroIdx = GRID.indexOf(HERO);
  const hx = COLS[heroIdx % 4];
  const hy = ROWS[Math.floor(heroIdx / 4)];
  const ring = prog(t, SELECT + 0.35, 0.9);

  return (
    <AbsoluteFill>
      <TopLogo opacity={prog(t, 0, 0.5)} />
      <Headline top={235} style={pop(t, 0.25)}>
        العنايةُ بالبشرة
      </Headline>
      <Headline top={355} size={84} style={pop(t, 3.1)}>
        تبدأ من <Green>الاختيار الصحيح</Green>
      </Headline>

      {GRID.map((id, i) =>
        id === HERO ? null : (
          <Product
            key={id}
            id={id}
            cx={COLS[i % 4]}
            bottom={ROWS[Math.floor(i / 4)]}
            h={260}
            maxW={190}
            style={{
              ...pop(t, 0.2 + i * 0.07, {y: 50, s: 0.8}),
              opacity: prog(t, 0.2 + i * 0.07, 0.6) * lerp(1, 0.16, sel),
              filter: `grayscale(${sel})`,
            }}
          />
        ),
      )}

      {/* ring behind the chosen product */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 370,
          top: 1140 - 370,
          width: 740,
          height: 740,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 55%, rgba(255,255,255,0) 72%)',
          opacity: ring,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 540 - 345,
          top: 1140 - 345,
          width: 690,
          height: 690,
          borderRadius: '50%',
          border: `10px solid ${C.green}`,
          maskImage: `conic-gradient(from -90deg, #000 ${ring * 360}deg, transparent ${ring * 360}deg)`,
          WebkitMaskImage: `conic-gradient(from -90deg, #000 ${ring * 360}deg, transparent ${ring * 360}deg)`,
        }}
      />

      <Product
        id={HERO}
        cx={lerp(hx, 540, sel)}
        bottom={lerp(hy, 1490, sel)}
        h={lerp(260, 700, sel)}
        maxW={lerp(190, 400, sel)}
        style={pop(t, 0.2 + heroIdx * 0.07, {y: 50, s: 0.8})}
      />

      {/* check badge */}
      <div
        style={{
          position: 'absolute',
          left: 540 + 175,
          top: 830,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: C.green,
          boxShadow: '0 14px 30px rgba(79,167,90,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...pop(t, SELECT + 1.0, {y: 0, s: 0.3}),
        }}
      >
        <svg width="70" height="70" viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
