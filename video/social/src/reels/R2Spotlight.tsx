import React from 'react';
import {AbsoluteFill, Easing, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {lerp, pop, prog} from '../anim';
import {Background, EndCard, Green, Logo, PriceTag, Product, Text, useTime} from '../components';
import {C, fontFamily, latin} from '../theme';

/*
 * Reel 2 — spotlight on TEEN DERM A.Z (201): the product rises inside the two
 * orbits of the timco symbol, then four benefits are drawn out of it as call-outs.
 * 15 s, music: calm-ambient-02.
 */
const BENEFITS = [
  {text: 'يقلل الحبوب', at: 3.4, side: 1, y: 820, dot: {x: 590, y: 880}},
  {text: 'يخفف الآثار الداكنة', at: 4.6, side: -1, y: 1000, dot: {x: 500, y: 1040}},
  {text: 'يهدئ الاحمرار', at: 5.8, side: 1, y: 1180, dot: {x: 595, y: 1180}},
  {text: 'لطيف على البشرة الحساسة', at: 7.0, side: -1, y: 1360, dot: {x: 505, y: 1320}},
];
const CY = 1080; // orbit centre while the call-outs are on screen

export const R2Spotlight: React.FC = () => {
  const t = useTime();
  const rise = prog(t, 0.4, 1.2, Easing.out(Easing.back(1.2)));
  const focus = prog(t, 9.0, 0.8, Easing.inOut(Easing.cubic)); // call-outs leave, product moves up
  const out = prog(t, 11.9, 0.5);
  const ring = (k: number) => prog(t, 0.1 + k * 0.2, 1.4, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Background />
      <Logo style={{opacity: 1 - out}} />

      <AbsoluteFill style={{opacity: 1 - out}}>
        {/* orbits */}
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {[
            {c: C.green, r: 34, rx: 420, ry: 150},
            {c: C.blue, r: -34, rx: 450, ry: 140},
          ].map((o, k) => (
            <ellipse
              key={k}
              cx={540}
              cy={lerp(CY, 900, focus)}
              rx={o.rx}
              ry={o.ry}
              fill="none"
              stroke={o.c}
              strokeOpacity={0.55}
              strokeWidth={5}
              transform={`rotate(${o.r + Math.sin(t * 0.6) * (k ? -7 : 7)} 540 ${lerp(CY, 900, focus)})`}
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - ring(k)}
            />
          ))}
        </svg>
        {/* glow */}
        <div
          style={{
            position: 'absolute',
            left: 540 - 380,
            top: lerp(CY, 900, focus) - 380,
            width: 760,
            height: 760,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.55) 40%, rgba(255,255,255,0) 70%)',
            opacity: rise,
          }}
        />
        <Product
          id="201"
          cx={540}
          bottom={lerp(1470, 1230, focus)}
          h={lerp(800, 640, focus)}
          maxW={360}
          style={{opacity: Math.min(1, rise * 1.5), translate: `0 ${(1 - rise) * 500}px`}}
        />

        {/* name */}
        <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', overflow: 'hidden', height: 130}}>
          <div style={{fontFamily: latin, fontWeight: 800, fontSize: 104, color: C.blue, letterSpacing: -1, translate: `0 ${(1 - prog(t, 1.4, 0.7)) * 130}px`}}>
            TEEN DERM A.Z
          </div>
        </div>
        <div style={{position: 'absolute', top: 385, left: 0, right: 0, textAlign: 'center', fontFamily: latin, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.green, ...pop(t, 1.9)}}>
          ISISPHARMA
        </div>

        {/* call-outs */}
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - focus}}>
          {BENEFITS.map((b) => {
            const d = prog(t, b.at, 0.5);
            const endX = b.side > 0 ? 740 : 350;
            return (
              <g key={b.text}>
                <circle cx={b.dot.x} cy={b.dot.y} r={12 * prog(t, b.at - 0.15, 0.3, Easing.out(Easing.back(3)))} fill={C.green} />
                <circle cx={b.dot.x} cy={b.dot.y} r={12 + 26 * prog(t, b.at - 0.15, 0.9)} fill="none" stroke={C.green} strokeWidth={3} opacity={1 - prog(t, b.at - 0.15, 0.9)} />
                <path
                  d={`M${b.dot.x},${b.dot.y} L${(b.dot.x + endX) / 2},${b.y} L${endX},${b.y}`}
                  fill="none"
                  stroke={C.green}
                  strokeWidth={4}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - d}
                />
              </g>
            );
          })}
        </svg>
        {BENEFITS.map((b) => (
          <div
            key={b.text}
            dir="rtl"
            style={{
              position: 'absolute',
              top: b.y - 46,
              ...(b.side > 0 ? {left: 750} : {right: 1080 - 345}),
              maxWidth: 325,
              background: '#fff',
              borderRadius: 26,
              padding: '14px 24px',
              fontFamily,
              fontWeight: 800,
              fontSize: 36,
              lineHeight: 1.3,
              color: C.ink,
              boxShadow: '0 14px 30px rgba(31,92,139,0.14)',
              borderInlineStart: `8px solid ${C.green}`,
              ...pop(t, b.at + 0.4, {x: b.side * 40, y: 0, s: 0.85}),
              opacity: prog(t, b.at + 0.4) * (1 - focus),
            }}
          >
            {b.text}
          </div>
        ))}

        {/* claim + price */}
        <Text top={1300} size={66} style={{...pop(t, 9.6), opacity: prog(t, 9.6)}}>
          قوة <Green>حمض الأزيليك</Green>
        </Text>
        <Text top={1395} size={50} color={C.ink} weight={700} style={{...pop(t, 10.0), opacity: prog(t, 10.0)}}>
          لبشرة أنقى ولون أكثر توحيداً
        </Text>
        <PriceTag value="35,000" style={{position: 'absolute', top: 1530, left: 0, right: 0, ...pop(t, 10.5, {s: 0.6})}} />
      </AbsoluteFill>

      <EndCard t={t} at={12.2} />
      <Audio src={staticFile('audio/r2.m4a')} />
    </AbsoluteFill>
  );
};
