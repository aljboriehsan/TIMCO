import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {lerp, pop, prog} from '../anim';
import {Background, Chip, EndCard, Green, Lat, Logo, PriceTag, Product, Text, useTime} from '../components';
import {C, fontFamily} from '../theme';

/*
 * Reel 1 — بكج 220 Teen Derm: the routine for acne-prone skin, morning and evening.
 * 16 s, music: corporate-01 (its natural ending closes the reel).
 */
const Sun: React.FC<{t: number; size: number}> = ({t, size}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{rotate: `${t * 25}deg`}}>
    <circle r={18} fill="#F5B53F" />
    {Array.from({length: 10}).map((_, i) => (
      <line key={i} x1={0} y1={-27} x2={0} y2={-40} stroke="#F5B53F" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 36})`} />
    ))}
  </svg>
);
const Moon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <path d="M10,-38 A38,38 0 1,0 34,22 A30,30 0 1,1 10,-38 Z" fill="#F2E7B6" />
  </svg>
);

const Lane: React.FC<{t: number; at: number; night?: boolean; top: number; items: {id: string; label: React.ReactNode; num: string}[]}> = ({t, at, night, top, items}) => {
  const open = prog(t, at, 0.7, Easing.inOut(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top, height: 640}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 48,
          background: night ? 'linear-gradient(160deg,#1F5C8B,#123B5C)' : 'linear-gradient(160deg,#FFFFFF,#FFF7E6)',
          boxShadow: '0 30px 60px rgba(18,59,92,0.18)',
          clipPath: `inset(0 0 0 ${(1 - open) * 100}% round 48px)`,
        }}
      />
      <div style={{position: 'absolute', top: 34, right: 44, display: 'flex', alignItems: 'center', gap: 16, ...pop(t, at + 0.3, {x: -40, y: 0})}}>
        <span style={{fontFamily, fontWeight: 900, fontSize: 64, color: night ? '#fff' : C.blue}}>{night ? 'المساء' : 'الصباح'}</span>
        {night ? <Moon size={84} /> : <Sun t={t} size={96} />}
      </div>
      {items.map((it, k) => {
        const a = at + 0.6 + k * 0.9;
        const cx = k === 0 ? 700 : 280;
        return (
          <React.Fragment key={k}>
            <Product id={it.id} cx={cx} bottom={500} h={330} maxW={300} style={pop(t, a, {y: 80, s: 0.6})} />
            <div style={{position: 'absolute', top: 525, left: cx - 250, width: 500, display: 'flex', justifyContent: 'center', ...pop(t, a + 0.15, {y: 20, s: 0.8})}}>
              <Chip num={it.num} size={34}>
                {it.label}
              </Chip>
            </div>
          </React.Fragment>
        );
      })}
      {/* arrow from step 1 to step 2 */}
      <svg width={980} height={640} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path
          d="M540,330 L440,330"
          stroke={night ? '#fff' : C.green}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - prog(t, at + 1.2, 0.4)}
        />
        <path d="M460,308 L436,330 L460,352" stroke={night ? '#fff' : C.green} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={prog(t, at + 1.5, 0.2)} />
      </svg>
    </div>
  );
};

export const R1Routine: React.FC = () => {
  const t = useTime();
  const introOut = prog(t, 2.6, 0.5);
  const pkg = prog(t, 2.5, 0.8);
  const pkgOut = prog(t, 3.9, 0.5);
  const lanesOut = prog(t, 9.6, 0.5);
  const priceIn = prog(t, 9.9, 0.6);
  const priceOut = prog(t, 12.6, 0.5);
  return (
    <AbsoluteFill>
      <Background />
      <Logo style={{opacity: 1 - prog(t, 12.6, 0.4)}} />

      {/* intro: kinetic title */}
      <AbsoluteFill style={{opacity: 1 - introOut, translate: `0 ${-introOut * 60}px`}}>
        <Text top={560} size={150} style={pop(t, 0.1, {y: 0, s: 1.6, dur: 0.5})}>
          روتين
        </Text>
        <Text top={760} size={120} style={pop(t, 0.6, {y: 60})}>
          <Green>حب الشباب</Green>
        </Text>
        <Text top={940} size={84} color={C.ink} style={pop(t, 1.15)}>
          بـ 3 خطوات
        </Text>
        <Text top={1080} size={52} color={C.inkSoft} weight={700} style={pop(t, 1.6)}>
          بكج <Lat>Teen Derm</Lat> من <Lat>ISISPHARMA</Lat>
        </Text>
      </AbsoluteFill>

      {/* the package drops in, then opens into the lanes */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 330,
          top: 600,
          width: 660,
          height: 660,
          borderRadius: 44,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: '0 30px 60px rgba(31,92,139,0.2)',
          opacity: pkg * (1 - pkgOut),
          translate: `0 ${(1 - pkg) * -500}px`,
          rotate: `${(1 - pkg) * -8}deg`,
          scale: String(lerp(1, 0.6, pkgOut)),
        }}
      >
        <Img src={staticFile('packages/220.jpg')} style={{width: '100%', height: '100%'}} />
      </div>

      <AbsoluteFill style={{opacity: 1 - lanesOut, translate: `0 ${lanesOut * 80}px`}}>
        <Lane
          t={t}
          at={4.1}
          top={300}
          items={[
            {id: '207', num: '1', label: <Lat>Teen Derm Gel</Lat>},
            {id: '211', num: '2', label: <Lat>UVEBLOCK 50+</Lat>},
          ]}
        />
        <Lane
          t={t}
          at={6.6}
          night
          top={1000}
          items={[
            {id: '207', num: '1', label: <Lat>Teen Derm Gel</Lat>},
            {id: '200t', num: '2', label: <Lat>K Concentrate</Lat>},
          ]}
        />
      </AbsoluteFill>

      {/* price */}
      <AbsoluteFill style={{opacity: priceIn * (1 - priceOut)}}>
        <Text top={330} size={96} style={pop(t, 9.9)}>
          الروتين كامل
        </Text>
        <Text top={460} size={64} color={C.ink} weight={800} style={pop(t, 10.2)}>
          غسول · علاج ليلي · <Green>حماية</Green>
        </Text>
        {['207', '200t', '211'].map((id, k) => (
          <Product key={id} id={id} cx={[790, 540, 290][k]} bottom={1240} h={[440, 500, 440][k]} maxW={280} style={pop(t, 10.3 + k * 0.12, {y: 100, s: 0.7})} />
        ))}
        <PriceTag value="81,000" old="82,000" style={{position: 'absolute', top: 1330, left: 0, right: 0, ...pop(t, 11.0, {s: 0.6})}} />
      </AbsoluteFill>

      <EndCard t={t} at={12.9} />
      <Audio src={staticFile('audio/r1.m4a')} />
    </AbsoluteFill>
  );
};
