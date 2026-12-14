import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {noise2D} from '@remotion/noise';
import {C, fontFamily} from './theme';

// Animations are timed to the voice-over in seconds. Entrances take ~0.5 s to
// settle, so the picture runs LEAD seconds ahead: an element is in place when
// its word is spoken instead of arriving after it.
export const LEAD = 0.35;

// Animation time in seconds for a scene whose sequence starts at `offset` seconds.
export const useGlobalTime = (offset: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps + offset + LEAD;
};

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const blobs = [
    {seed: 'a', x: -180, y: 80, r: 820, c: 'rgba(31,92,139,0.28)'},
    {seed: 'b', x: 620, y: -120, r: 720, c: 'rgba(79,167,90,0.24)'},
    {seed: 'c', x: 520, y: 900, r: 760, c: 'rgba(31,92,139,0.14)'},
    {seed: 'd', x: -160, y: 1280, r: 700, c: 'rgba(79,167,90,0.16)'},
  ];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#E4EEF5 0%,#EEF4F7 45%,#F7F9FA 75%)'}}>
      {blobs.map((b) => (
        <div
          key={b.seed}
          style={{
            position: 'absolute',
            left: b.x + noise2D(b.seed, t * 0.08, 0) * 90,
            top: b.y + noise2D(b.seed, 0, t * 0.08) * 90,
            width: b.r,
            height: b.r,
            borderRadius: '50%',
            background: `radial-gradient(circle at center, ${b.c} 0%, rgba(255,255,255,0) 68%)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

export const TopLogo: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <Img
    src={staticFile('brand/logo-en.png')}
    style={{position: 'absolute', top: 80, left: 540 - 125, width: 250, opacity}}
  />
);

// A cut-out product standing on its baseline (bottom-centre anchored).
export const Product: React.FC<{
  id: string;
  cx: number;
  bottom: number;
  h: number;
  maxW?: number;
  style?: React.CSSProperties;
  shadow?: boolean;
}> = ({id, cx, bottom, h, maxW = 9999, style, shadow = true}) => (
  <div
    style={{
      position: 'absolute',
      left: cx - maxW / 2,
      top: bottom - h,
      width: maxW === 9999 ? undefined : maxW,
      height: h,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      transformOrigin: '50% 100%',
      ...style,
    }}
  >
    <Img
      src={staticFile(`products/${id}.png`)}
      style={{
        maxHeight: h,
        maxWidth: maxW === 9999 ? undefined : maxW,
        objectFit: 'contain',
        filter: shadow ? 'drop-shadow(0 22px 22px rgba(27,36,48,0.20))' : undefined,
      }}
    />
  </div>
);

export const Headline: React.FC<{top: number; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  top,
  size = 92,
  style,
  children,
}) => (
  <div
    dir="rtl"
    lang="ar"
    style={{
      position: 'absolute',
      top,
      left: 80,
      right: 80,
      textAlign: 'center',
      fontFamily,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.25,
      color: C.blue,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Green: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.green}}>{children}</span>;
