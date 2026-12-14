import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pop, prog} from '../anim';
import {Headline, TopLogo, useGlobalTime} from '../components';
import {C, fontFamily} from '../theme';

const WhatsAppIcon: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
  </svg>
);
const InstagramIcon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none" />
  </svg>
);
const FacebookIcon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff">
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
  </svg>
);

const Circle: React.FC<{bg: string; style: React.CSSProperties; children: React.ReactNode}> = ({bg, style, children}) => (
  <div
    style={{
      width: 150,
      height: 150,
      borderRadius: '50%',
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 16px 32px rgba(27,36,48,0.16)',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Cta: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  // gentle pulse on the WhatsApp button once it is on screen
  const pulse = 1 + 0.025 * Math.sin(Math.max(0, t - 26.9) * 4.2) * prog(t, 26.9, 0.4);
  return (
    <AbsoluteFill>
      <TopLogo />
      <Headline top={300} size={124} style={pop(t, 25.8)}>
        اطلبي الآن
      </Headline>

      <div style={{position: 'absolute', top: 620, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...pop(t, 26.3, {y: 50, s: 0.8})}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            background: '#25D366',
            borderRadius: 999,
            padding: '26px 56px 26px 40px',
            boxShadow: '0 24px 48px rgba(37,211,102,0.30)',
            scale: String(pulse),
          }}
        >
          <WhatsAppIcon size={92} />
          <span dir="ltr" style={{fontFamily, fontWeight: 800, fontSize: 76, color: '#fff', letterSpacing: 1}}>
            0774 699 0111
          </span>
        </div>
      </div>

      <Headline top={900} size={56} style={{color: C.inkSoft, fontWeight: 800, ...pop(t, 27.85)}}>
        أو صفحاتنا على مواقع التواصل
      </Headline>

      <div style={{position: 'absolute', top: 1030, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 56}}>
        <Circle bg="linear-gradient(45deg,#F9A825 0%,#E1306C 50%,#833AB4 100%)" style={pop(t, 28.3, {y: 40, s: 0.6})}>
          <InstagramIcon size={92} />
        </Circle>
        <Circle bg="#1877F2" style={pop(t, 28.45, {y: 40, s: 0.6})}>
          <FacebookIcon size={100} />
        </Circle>
      </div>

      <div
        dir="ltr"
        style={{
          position: 'absolute',
          top: 1225,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily,
          fontWeight: 800,
          fontSize: 80,
          color: C.blue,
          ...pop(t, 28.65),
        }}
      >
        @timcoiq
      </div>
    </AbsoluteFill>
  );
};
