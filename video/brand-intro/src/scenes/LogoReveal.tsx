import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {pop, prog, lerp} from '../anim';
import {useGlobalTime} from '../components';
import {C, fontFamily} from '../theme';

// Full Arabic logo is 2603 × 1076; scaled to 860 px wide → k = 0.3304.
const K = 860 / 2603;
const SYM = {w: 1218 * K, h: 1076 * K};
const WM = {w: 1252 * K, h: 475 * K, dx: 1351 * K, dy: 319 * K};
const LEFT = 110;
const TOP = 690 - SYM.h / 2;

const Chip: React.FC<{label: string; style: React.CSSProperties}> = ({label, style}) => (
  <div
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
      ...style,
    }}
  >
    <span style={{width: 18, height: 18, borderRadius: '50%', background: C.green}} />
    {label}
  </div>
);

export const LogoReveal: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  const draw = prog(t, 5.95, 1.1);
  const slide = prog(t, 6.75, 0.8);
  const wipe = prog(t, 6.95, 0.8);
  // symbol starts centred and larger, then moves to its place in the lock-up
  const symScale = lerp(1.3, 1, slide);
  const symLeft = lerp(540 - SYM.w / 2, LEFT, slide);
  const mask = `conic-gradient(from 200deg, #000 ${draw * 360}deg, transparent ${draw * 360}deg)`;

  return (
    <AbsoluteFill>
      <Img
        src={staticFile('brand/symbol.png')}
        style={{
          position: 'absolute',
          left: symLeft,
          top: TOP,
          width: SYM.w,
          height: SYM.h,
          scale: String(symScale),
          rotate: `${lerp(-35, 0, prog(t, 5.95, 1.3))}deg`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <Img
        src={staticFile('brand/wordmark-ar.png')}
        style={{
          position: 'absolute',
          left: LEFT + WM.dx,
          top: TOP + WM.dy,
          width: WM.w,
          height: WM.h,
          // Arabic is written right to left: reveal from the right edge
          clipPath: `inset(-10% 0 -10% ${(1 - wipe) * 100}%)`,
          translate: `${(1 - wipe) * 30}px 0`,
        }}
      />
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          top: 960,
          left: 80,
          right: 80,
          textAlign: 'center',
          fontFamily,
          fontWeight: 800,
          fontSize: 66,
          lineHeight: 1.3,
          color: C.ink,
          ...pop(t, 7.7),
        }}
      >
        متجرُ العنايةِ الصيدلانية
      </div>
      <div dir="rtl" style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
        <Chip label="البشرة" style={pop(t, 9.45, {y: 30, s: 0.6})} />
        <Chip label="الشعر" style={pop(t, 10.05, {y: 30, s: 0.6})} />
      </div>
    </AbsoluteFill>
  );
};
