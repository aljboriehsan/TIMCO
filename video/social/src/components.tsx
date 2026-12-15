import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {noise2D} from '@remotion/noise';
import {C, fontFamily, latin} from './theme';

export const useTime = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps;
};

// Light brand background with slowly drifting blue / green light.
export const Background: React.FC<{still?: boolean; tint?: number}> = ({still, tint = 1}) => {
  const frame = useCurrentFrame();
  const t = still ? 0 : frame / 30;
  const blobs = [
    {seed: 'a', x: -200, y: 60, r: 860, c: `rgba(31,92,139,${0.26 * tint})`},
    {seed: 'b', x: 600, y: -160, r: 760, c: `rgba(79,167,90,${0.22 * tint})`},
    {seed: 'c', x: 500, y: 900, r: 800, c: `rgba(31,92,139,${0.13 * tint})`},
    {seed: 'd', x: -180, y: 1250, r: 740, c: `rgba(79,167,90,${0.15 * tint})`},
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

export const Logo: React.FC<{top?: number; width?: number; white?: boolean; style?: React.CSSProperties}> = ({top = 80, width = 250, white, style}) => (
  <Img
    src={staticFile(white ? 'brand/logo-en-white.png' : 'brand/logo-en.png')}
    style={{position: 'absolute', top, left: 540 - width / 2, width, ...style}}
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
  shadow?: string | false;
  reflect?: boolean;
  fill?: boolean;
}> = ({id, cx, bottom, h, maxW = 900, style, shadow = 'drop-shadow(0 26px 26px rgba(27,36,48,0.22))', reflect, fill}) => (
  <div
    style={{
      position: 'absolute',
      left: cx - maxW / 2,
      top: bottom - h,
      width: maxW,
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
      style={
        fill
          ? {width: maxW, height: h, objectFit: 'contain', objectPosition: '50% 100%', filter: shadow || undefined}
          : {maxHeight: h, maxWidth: maxW, objectFit: 'contain', filter: shadow || undefined}
      }
    />
    {reflect && (
      <Img
        src={staticFile(`products/${id}.png`)}
        style={{
          position: 'absolute',
          top: '100%',
          maxHeight: h,
          maxWidth: maxW,
          objectFit: 'contain',
          transform: 'scaleY(-1)',
          opacity: 0.22,
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 28%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 28%)',
        }}
      />
    )}
  </div>
);

export const Text: React.FC<{
  top: number;
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
  left?: number;
  right?: number;
  align?: 'center' | 'right' | 'left';
  children: React.ReactNode;
}> = ({top, size = 92, color = C.blue, weight = 900, style, left = 70, right = 70, align = 'center', children}) => (
  <div
    dir="rtl"
    lang="ar"
    style={{position: 'absolute', top, left, right, textAlign: align, fontFamily, fontWeight: weight, fontSize: size, lineHeight: 1.3, color, ...style}}
  >
    {children}
  </div>
);

export const Green: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.green}}>{children}</span>;
export const Lat: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <span dir="ltr" style={{fontFamily: latin, fontWeight: 800, unicodeBidi: 'isolate', whiteSpace: 'nowrap', ...style}}>
    {children}
  </span>
);

export const Chip: React.FC<{children: React.ReactNode; style?: React.CSSProperties; size?: number; num?: string; color?: string}> = ({
  children,
  style,
  size = 46,
  num,
  color = C.green,
}) => (
  <div
    dir="rtl"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      background: '#fff',
      border: `3px solid ${color}`,
      borderRadius: 999,
      padding: num ? '8px 28px 8px 12px' : '10px 32px',
      fontFamily,
      fontWeight: 800,
      fontSize: size,
      color: C.ink,
      boxShadow: '0 12px 26px rgba(31,92,139,0.12)',
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {num && (
      <span
        style={{
          width: size * 1.2,
          height: size * 1.2,
          borderRadius: '50%',
          background: color,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: size * 0.72,
        }}
      >
        {num}
      </span>
    )}
    {children}
  </div>
);

// Price badge: "35,000 د.ع", with an optional crossed-out old price.
export const PriceTag: React.FC<{value: string; old?: string; style?: React.CSSProperties; size?: number}> = ({value, old, style, size = 74}) => (
  <div dir="rtl" style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 22, fontFamily, ...style}}>
    <span style={{background: C.blue, color: '#fff', borderRadius: 999, padding: `${size * 0.12}px ${size * 0.55}px`, fontWeight: 900, fontSize: size, lineHeight: 1.25}}>
      <Lat style={{fontWeight: 800}}>{value}</Lat> <span style={{fontSize: size * 0.6}}>د.ع</span>
    </span>
    {old && (
      <span style={{color: C.inkSoft, fontSize: size * 0.55, fontWeight: 700}}>
        بدل <Lat style={{fontWeight: 700, textDecoration: 'line-through', textDecorationThickness: 3}}>{old}</Lat>
      </span>
    )}
  </div>
);

export const WhatsAppIcon: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
  </svg>
);

// End card shared by the reels: logo, WhatsApp, handle.
export const EndCard: React.FC<{t: number; at: number; dark?: boolean}> = ({t, at, dark}) => {
  const p = (d: number) => Math.max(0, Math.min(1, (t - at - d) / 0.5));
  const e = (x: number) => 1 - Math.pow(1 - x, 3);
  return (
    <AbsoluteFill>
      <Img
        src={staticFile(dark ? 'brand/logo-ar-white.png' : 'brand/logo-ar.png')}
        style={{position: 'absolute', top: 640, left: 540 - 330, width: 660, opacity: e(p(0)), scale: String(0.9 + 0.1 * e(p(0)))}}
      />
      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: e(p(0.3)), translate: `0 ${(1 - e(p(0.3))) * 30}px`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: C.whatsapp, borderRadius: 999, padding: '16px 38px 16px 28px', boxShadow: '0 18px 36px rgba(37,211,102,0.28)'}}>
          <WhatsAppIcon size={54} />
          <span dir="ltr" style={{fontFamily: latin, fontWeight: 700, fontSize: 46, color: '#fff'}}>
            0774 699 0111
          </span>
        </div>
      </div>
      <div
        dir="ltr"
        style={{position: 'absolute', top: 1135, left: 0, right: 0, textAlign: 'center', fontFamily: latin, fontWeight: 700, fontSize: 48, color: dark ? '#fff' : C.blue, opacity: e(p(0.5))}}
      >
        @timcoiq
      </div>
    </AbsoluteFill>
  );
};

// Small social glyphs (single colour) for the contact line.
export const SocialIcon: React.FC<{name: 'facebook' | 'instagram' | 'tiktok'; size: number; color?: string}> = ({name, size, color = '#fff'}) => {
  if (name === 'instagram') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="17.6" cy="6.4" r="1.2" fill={color} stroke="none" />
      </svg>
    );
  }
  const d =
    name === 'facebook'
      ? 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'
      : 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d={d} />
    </svg>
  );
};
