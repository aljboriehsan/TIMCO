import React from 'react';
import {AbsoluteFill, Easing, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {noise2D} from '@remotion/noise';
import {lerp, pop, prog} from '../anim';
import {EndCard, PriceTag, Product, Text, useTime} from '../components';
import {fontFamily, latin} from '../theme';

/*
 * Reel 4 — the night routine: StarVille Whitening Gel Night Care (401) under a
 * starry sky. 15 s, music: spa-01.
 */
const STARS = Array.from({length: 70}).map((_, i) => ({
  x: (Math.abs(noise2D('sx', i, 0)) * 1.7 * 1080 + i * 97) % 1080,
  y: (Math.abs(noise2D('sy', 0, i)) * 1.3 * 1500 + i * 53) % 1500,
  r: 1.5 + (i % 4),
  seed: `s${i}`,
}));
const POINTS = [
  {text: 'يفتّح ويوحّد لون البشرة', at: 5.6},
  {text: 'جل خفيف ومريح', at: 6.5},
  {text: 'يعمل مع تجدّد البشرة ليلاً', at: 7.4},
];

const Sparkle: React.FC<{size: number; color?: string}> = ({size, color = '#F2E7B6'}) => (
  <svg width={size} height={size} viewBox="-10 -10 20 20">
    <path d="M0,-10 C1,-2 2,-1 10,0 C2,1 1,2 0,10 C-1,2 -2,1 -10,0 C-2,-1 -1,-2 0,-10 Z" fill={color} />
  </svg>
);

export const R4Night: React.FC = () => {
  const t = useTime();
  const moon = prog(t, 0.2, 1.6, Easing.out(Easing.cubic));
  const prod = prog(t, 2.4, 1.2, Easing.out(Easing.cubic));
  const out = prog(t, 11.9, 0.5);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#0B2238 0%,#123B5C 55%,#1F5C8B 100%)'}}>
      {/* stars */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {STARS.map((s) => (
          <circle key={s.seed} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={(0.35 + 0.65 * Math.abs(noise2D(s.seed, t * 0.6, 0))) * prog(t, 0, 1.5)} />
        ))}
      </svg>
      {/* moon */}
      <div style={{position: 'absolute', left: 90, top: lerp(500, 190, moon), opacity: moon}}>
        <div style={{position: 'absolute', left: -60, top: -60, width: 330, height: 330, borderRadius: '50%', background: 'radial-gradient(circle, rgba(242,231,182,0.35), rgba(242,231,182,0) 65%)'}} />
        <svg width={210} height={210} viewBox="-50 -50 100 100">
          <path d="M10,-38 A38,38 0 1,0 34,22 A30,30 0 1,1 10,-38 Z" fill="#F2E7B6" />
        </svg>
      </div>

      <AbsoluteFill style={{opacity: 1 - out}}>
        <Text top={250} size={120} color="#fff" align="right" left={80} right={80} style={pop(t, 0.6)}>
          روتين الليل
        </Text>
        <Text top={410} size={58} color="#BFE3C4" weight={800} align="right" left={80} right={80} style={pop(t, 1.2)}>
          إشراقتك تشتغل وانتِ نايمة
        </Text>

        {/* product with a soft halo */}
        <div
          style={{
            position: 'absolute',
            left: 540 - 420,
            top: 1060 - 420,
            width: 840,
            height: 840,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.28), rgba(255,255,255,0) 62%)',
            opacity: prod,
            scale: String(0.9 + 0.05 * Math.sin(t * 1.6)),
          }}
        />
        <Product
          id="401"
          cx={lerp(540, 360, prog(t, 5.0, 0.8, Easing.inOut(Easing.cubic)))}
          bottom={1420}
          h={760}
          maxW={420}
          shadow="drop-shadow(0 30px 40px rgba(0,0,0,0.45))"
          style={{opacity: prod, translate: `0 ${(1 - prod) * -300}px`}}
        />
        <div style={{position: 'absolute', top: 1470, left: 0, right: 0, textAlign: 'center', fontFamily: latin, color: '#fff', ...pop(t, 3.2)}}>
          <div style={{fontWeight: 800, fontSize: 52}}>StarVille Whitening Gel</div>
          <div style={{fontWeight: 600, fontSize: 38, color: '#BFE3C4', letterSpacing: 6, marginTop: 6}}>NIGHT CARE</div>
        </div>

        {/* benefit "stars" */}
        {POINTS.map((p, k) => (
          <div
            key={p.text}
            dir="rtl"
            style={{
              position: 'absolute',
              right: 50,
              top: 760 + k * 150,
              width: 440,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              fontFamily,
              fontWeight: 800,
              fontSize: 42,
              lineHeight: 1.25,
              color: '#fff',
              ...pop(t, p.at, {x: 60, y: 0}),
              opacity: prog(t, p.at) * (1 - prog(t, 9.0, 0.4)),
            }}
          >
            <span style={{flex: 'none', rotate: `${t * 40}deg`}}>
              <Sparkle size={46} />
            </span>
            {p.text}
          </div>
        ))}

        <Text top={780} size={54} color="#fff" weight={800} align="right" left={600} right={60} style={{...pop(t, 9.3), opacity: prog(t, 9.3)}}>
          يُوضع مساءً قبل النوم
        </Text>
        <Text top={940} size={42} color="#BFE3C4" weight={700} align="right" left={600} right={60} style={{...pop(t, 9.6), opacity: prog(t, 9.6)}}>
          وواقي الشمس في الصباح
        </Text>
        <div style={{position: 'absolute', top: 1110, right: 60, ...pop(t, 10.1, {s: 0.6})}}>
          <PriceTag value="64,000" size={64} />
        </div>
      </AbsoluteFill>

      <EndCard t={t} at={12.2} dark />
      <Audio src={staticFile('audio/r4.m4a')} />
    </AbsoluteFill>
  );
};

