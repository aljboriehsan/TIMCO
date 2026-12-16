import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {pop, prog} from '../anim';
import {Green, Headline, Product, TopLogo, useGlobalTime} from '../components';
import {C} from '../theme';

type Brand = {name: string; logo: string; logoW: number; at: number; products: string[]};

// "at" = second the brand name is spoken in the voice-over
const BRANDS: Brand[] = [
  {name: 'ACM', logo: 'partners/acm.svg', logoW: 270, at: 15.87, products: ['106', '107', '120']},
  {name: 'ISISPHARMA', logo: 'partners/isispharma.svg', logoW: 220, at: 16.89, products: ['201', '209', '211']},
  {name: 'Noreva', logo: 'partners/noreva.svg', logoW: 290, at: 18.26, products: ['302', '303', '301']},
];
const CARD_TOP = [560, 920, 1280];
const CARD_H = 330;
const PRODUCT_X = [545, 360, 175]; // right to left inside the product area

const Card: React.FC<{b: Brand; i: number; t: number}> = ({b, i, t}) => {
  const top = CARD_TOP[i];
  const frame = prog(t, 12.6 + i * 0.18, 0.7);
  const active = prog(t, b.at - 0.05, 0.35);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 80,
          top,
          width: 920,
          height: CARD_H,
          borderRadius: 36,
          background: `rgba(255,255,255,${0.35 + 0.57 * active})`,
          border: `2px solid rgba(31,92,139,${0.10 + 0.05 * active})`,
          boxShadow: `0 ${18 * active}px ${40 * active}px rgba(31,92,139,0.12)`,
          opacity: frame,
          translate: `0 ${(1 - frame) * 30}px`,
        }}
      />
      <div style={{position: 'absolute', left: 625, top: top + 50, width: 2, height: CARD_H - 100, background: C.line, opacity: active}} />
      <Img
        src={staticFile(b.logo)}
        style={{
          position: 'absolute',
          left: 812 - b.logoW / 2,
          top: top + CARD_H / 2,
          width: b.logoW,
          opacity: prog(t, b.at, 0.5),
          translate: `${(1 - prog(t, b.at)) * 60}px -50%`,
        }}
      />
      {b.products.map((id, k) => (
        <Product key={id} id={id} cx={PRODUCT_X[k]} bottom={top + CARD_H - 28} h={270} maxW={185} style={pop(t, b.at + 0.12 + k * 0.1, {y: 60, s: 0.8})} />
      ))}
    </>
  );
};

export const Brands: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  return (
    <AbsoluteFill>
      <TopLogo />
      <Headline top={225} size={88} style={pop(t, 11.7)}>
        منتجاتٌ من مختبرات
      </Headline>
      <Headline top={340} size={88} style={pop(t, 13.55)}>
        <Green>فرنسية متخصصة</Green>
      </Headline>
      {BRANDS.map((b, i) => (
        <Card key={b.name} b={b} i={i} t={t} />
      ))}
    </AbsoluteFill>
  );
};
