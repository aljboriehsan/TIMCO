import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {pop} from '../anim';
import {Green, Headline, useGlobalTime} from '../components';
import {C, fontFamily} from '../theme';

const LOGO_W = 760;
const LOGO_H = (LOGO_W * 1076) / 2603;

export const Close: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalTime(offset);
  return (
    <AbsoluteFill>
      <Img
        src={staticFile('brand/logo-ar.png')}
        style={{position: 'absolute', left: 540 - LOGO_W / 2, top: 560, width: LOGO_W, height: LOGO_H, ...pop(t, 31.9, {y: 0, s: 0.85, dur: 0.8})}}
      />
      <Headline top={1000} size={96}>
        <span style={{display: 'inline-block', ...pop(t, 32.8)}}>الجمال...</span>{' '}
        <span style={{display: 'inline-block', ...pop(t, 33.6)}}>
          <Green>برؤية طبية</Green>
        </span>
      </Headline>
      <div dir="ltr" style={{position: 'absolute', top: 1170, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 50, color: C.inkSoft, ...pop(t, 34.6)}}>
        @timcoiq
      </div>
    </AbsoluteFill>
  );
};
