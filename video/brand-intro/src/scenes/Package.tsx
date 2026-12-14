import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {pop, prog, lerp} from '../anim';
import {Green, Headline, Product, TopLogo, useGlobalTime} from '../components';
import {C, fontFamily} from '../theme';

// Package 220 (ISISPHARMA Teen Derm): cleanse 207 → treat 200 → protect 211.
// Right to left = step 1 to step 3.
const ITEMS = [
  {id: '207', step: 1, label: 'تنظيف', cx: 820, h: 500, maxW: 300},
  {id: '200t', step: 2, label: 'علاج', cx: 540, h: 560, maxW: 220},
  {id: '211', step: 3, label: 'حماية', cx: 260, h: 500, maxW: 240},
];
const BASE = 1390;
const OPEN = 21.5; // the package "opens" into its products

export const Package: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  const open = prog(t, OPEN, 0.7);
  return (
    <AbsoluteFill>
      <TopLogo />
      <Headline top={225} size={96} style={pop(t, 19.9)}>
        بكجات جاهزة
      </Headline>
      <Headline top={350} size={78} style={pop(t, 21.9)}>
        روتين كامل في <Green>طلب واحد</Green>
      </Headline>

      {/* the package card */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 330,
          top: 1010 - 330,
          width: 660,
          height: 660,
          borderRadius: 44,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: '0 30px 60px rgba(31,92,139,0.18)',
          ...pop(t, 20.05, {y: 60, s: 0.8}),
          opacity: prog(t, 20.05, 0.6) * (1 - open),
          scale: String(lerp(1, 0.55, open) * (0.8 + 0.2 * prog(t, 20.05, 0.6))),
        }}
      >
        <Img src={staticFile('packages/220.jpg')} style={{width: '100%', height: '100%'}} />
      </div>

      {ITEMS.map((it, k) => {
        const p = prog(t, OPEN + 0.1 + k * 0.12, 0.85);
        return (
          <React.Fragment key={it.id}>
            <Product
              id={it.id}
              cx={lerp(540, it.cx, p)}
              bottom={lerp(1180, BASE, p)}
              h={it.h}
              maxW={it.maxW}
              style={{opacity: Math.min(1, p * 2.5), scale: String(lerp(0.45, 1, p))}}
            />
            <div
              dir="rtl"
              style={{
                position: 'absolute',
                left: it.cx - 130,
                width: 260,
                top: BASE + 40,
                display: 'flex',
                justifyContent: 'center',
                ...pop(t, 22.6 + k * 0.4, {y: 24, s: 0.7}),
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  background: '#fff',
                  border: `3px solid ${C.green}`,
                  borderRadius: 999,
                  padding: '8px 26px 8px 12px',
                  fontFamily,
                  fontWeight: 800,
                  fontSize: 46,
                  color: C.ink,
                  boxShadow: '0 12px 26px rgba(31,92,139,0.12)',
                }}
              >
                <span
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: C.green,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 34,
                  }}
                >
                  {it.step}
                </span>
                {it.label}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
