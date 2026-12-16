import React from 'react';
import {AbsoluteFill, Easing, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {wipe} from '@remotion/transitions/wipe';
import {pop, prog} from '../anim';
import {Background, EndCard, Green, Lat, Logo, Product, Text, useTime} from '../components';
import {C, FPS, fontFamily, latin} from '../theme';

/*
 * Reel 3 — "لكل بشرة عنايتها": four skin needs, each answered by one product,
 * on full-colour panels joined by wipes. 15 s, music: corporate-02.
 */
type Panel = {need: string; needGreen: string; id: string; name: string; brand: string; price: string; bg: string; dark: boolean};
const PANELS: Panel[] = [
  {need: 'للبشرة', needGreen: 'الجافة والحساسة', id: '405', name: 'SHAAN Facial Cleanser', brand: 'Parkville', price: '23,000', bg: '#FFFFFF', dark: false},
  {need: 'للبشرة', needGreen: 'المتهيجة والمحمرّة', id: '411', name: 'SHAAN CICA Cream', brand: 'Parkville', price: '25,000', bg: '#1F5C8B', dark: true},
  {need: 'للهالات', needGreen: 'والانتفاخات', id: '209', name: 'NEOTONE Eyes', brand: 'ISISPHARMA', price: '23,000', bg: '#EAF4EC', dark: false},
  {need: 'للتصبغات', needGreen: 'على البشرة الحساسة', id: '210', name: 'NEOTONE Sensitive', brand: 'ISISPHARMA', price: '26,000', bg: '#123B5C', dark: true},
];
const INTRO = 1.8;
const PANEL = 2.6; // seconds each
const T = 12; // transition frames

const Intro: React.FC = () => {
  const t = useTime();
  return (
    <AbsoluteFill>
      <Background />
      <Logo />
      <Text top={700} size={140} style={pop(t, 0.1, {y: 0, s: 1.5, dur: 0.5})}>
        لكل بشرة
      </Text>
      <Text top={900} size={140} style={pop(t, 0.55, {y: 0, s: 1.5, dur: 0.5})}>
        <Green>عنايتها</Green>
      </Text>
    </AbsoluteFill>
  );
};

const PanelScene: React.FC<{p: Panel; i: number}> = ({p, i}) => {
  const t = useTime();
  const fg = p.dark ? '#fff' : C.blue;
  return (
    <AbsoluteFill style={{background: p.bg}}>
      <Logo white={p.dark} width={220} top={70} style={{left: 1080 - 60 - 220}} />
      {/* big index number in outline */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 50,
          fontFamily: latin,
          fontWeight: 900,
          fontSize: 300,
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: `3px ${p.dark ? 'rgba(255,255,255,0.35)' : 'rgba(31,92,139,0.25)'}`,
          ...pop(t, 0.1, {x: -60, y: 0, s: 1}),
        }}
      >
        0{i + 1}
      </div>
      <Text top={470} size={92} color={fg} style={pop(t, 0.15)}>
        {p.need}
      </Text>
      <Text top={590} size={92} style={pop(t, 0.3)}>
        <span style={{color: p.dark ? '#7FD18A' : C.green}}>{p.needGreen}</span>
      </Text>
      <div
        style={{
          position: 'absolute',
          left: 540 - 300,
          top: 790,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: p.dark ? 'radial-gradient(circle, rgba(255,255,255,0.22), rgba(255,255,255,0) 68%)' : 'radial-gradient(circle, rgba(255,255,255,1), rgba(255,255,255,0) 68%)',
          scale: String(0.6 + 0.4 * prog(t, 0.2, 0.8)),
        }}
      />
      <Product id={p.id} cx={540} bottom={1480} h={640} maxW={600} style={{...pop(t, 0.3, {y: 160, s: 0.7, dur: 0.7}), rotate: `${(1 - prog(t, 0.3, 0.8)) * 10}deg`}} />
      <div style={{position: 'absolute', top: 1530, left: 0, right: 0, textAlign: 'center', fontFamily: latin, fontWeight: 800, fontSize: 58, color: fg, ...pop(t, 0.6)}}>
        {p.name}
      </div>
      <div dir="rtl" style={{position: 'absolute', top: 1620, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 42, color: p.dark ? 'rgba(255,255,255,0.8)' : C.inkSoft, ...pop(t, 0.75)}}>
        <Lat style={{fontWeight: 600}}>{p.brand}</Lat> · <Lat style={{fontWeight: 800}}>{p.price}</Lat> د.ع
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const t = useTime();
  return (
    <AbsoluteFill>
      <Background />
      <EndCard t={t} at={0.2} />
    </AbsoluteFill>
  );
};

export const R3Guide: React.FC = () => {
  const total = 15 * FPS;
  const introF = Math.round(INTRO * FPS);
  const panelF = Math.round(PANEL * FPS);
  const outroF = total - introF - panelF * PANELS.length + T * (PANELS.length + 1);
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={introF + T}>
          <Intro />
        </TransitionSeries.Sequence>
        {PANELS.map((p, i) => (
          <React.Fragment key={p.id}>
            <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={linearTiming({durationInFrames: T, easing: Easing.inOut(Easing.cubic)})} />
            <TransitionSeries.Sequence durationInFrames={panelF + T}>
              <PanelScene p={p} i={i} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
        <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={linearTiming({durationInFrames: T, easing: Easing.inOut(Easing.cubic)})} />
        <TransitionSeries.Sequence durationInFrames={outroF}>
          <Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Audio src={staticFile('audio/r3.m4a')} />
    </AbsoluteFill>
  );
};
