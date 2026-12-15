import React from 'react';
import {AbsoluteFill, Easing, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {lerp, pop, prog} from '../anim';
import {EndCard, Green, Lat, Logo, PriceTag, Product, Text, useTime} from '../components';
import {C, fontFamily, latin} from '../theme';

/*
 * Reel 5 — sun protection: UVEBLOCK SPF 50+ Mineral (211). The sun sends UV rays,
 * a shield is drawn round the product and the rays bounce off it.
 * 15 s, music: calm-ambient-01.
 */
const SUN = {x: 275, y: 345};
const SHIELD = 'M540,700 C650,740 760,760 820,760 C820,1020 760,1260 540,1400 C320,1260 260,1020 260,760 C320,760 430,740 540,700 Z';
const RAYS = [
  {at: 4.4, to: {x: 380, y: 790}, label: 'UVA'},
  {at: 4.9, to: {x: 280, y: 900}, label: 'UVB'},
  {at: 5.4, to: {x: 460, y: 745}, label: ''},
];

export const R5Sun: React.FC = () => {
  const t = useTime();
  const sunIn = prog(t, 0.1, 1.2, Easing.out(Easing.back(1.3)));
  const prod = prog(t, 2.0, 0.9, Easing.out(Easing.back(1.1)));
  const shield = prog(t, 3.0, 1.2, Easing.inOut(Easing.cubic));
  const tips = prog(t, 7.4, 0.6);
  const out = prog(t, 11.9, 0.5);
  const warm = 'linear-gradient(180deg,#FFF4DC 0%,#FDF8EE 40%,#F6F8F9 80%)';
  return (
    <AbsoluteFill style={{background: warm}}>
      <Logo top={70} />
      <AbsoluteFill style={{opacity: 1 - out}}>
       <AbsoluteFill style={{opacity: 1 - tips}}>
        {/* sun */}
        <div style={{position: 'absolute', left: SUN.x - 260, top: SUN.y - 260, width: 520, height: 520, scale: String(sunIn), opacity: Math.min(1, sunIn)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,181,63,0.45), rgba(245,181,63,0) 65%)'}} />
          <svg width={520} height={520} viewBox="-130 -130 260 260" style={{position: 'absolute', inset: 0, rotate: `${t * 12}deg`}}>
            <circle r={62} fill="#F5B53F" />
            {Array.from({length: 14}).map((_, i) => (
              <line key={i} x1={0} y1={-80} x2={0} y2={-110 - (i % 2) * 14} stroke="#F5B53F" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * (360 / 14)})`} />
            ))}
          </svg>
        </div>

        <Text top={230} size={84} align="right" left={480} right={70} style={pop(t, 0.5)}>
          آخر خطوة
        </Text>
        <Text top={335} size={84} align="right" left={480} right={70} style={pop(t, 0.9)}>
          <Green>كل صباح</Green>
        </Text>

        {/* shield */}
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={C.green} stopOpacity={0.16} />
              <stop offset="1" stopColor={C.blue} stopOpacity={0.06} />
            </linearGradient>
          </defs>
          <path d={SHIELD} fill="url(#sh)" opacity={prog(t, 3.8, 0.6)} />
          <path d={SHIELD} fill="none" stroke={C.green} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - shield} />
          {/* UV rays: in from the sun, then bounce off the shield */}
          {RAYS.map((r, k) => {
            const inP = prog(t, r.at, 0.45, Easing.in(Easing.quad));
            const outP = prog(t, r.at + 0.45, 0.5, Easing.out(Easing.quad));
            const bx = r.to.x + 170 + k * 40;
            const by = r.to.y - 40 - k * 60;
            const hit = inP >= 1;
            return (
              <g key={k} opacity={1 - prog(t, 6.6, 0.4)}>
                <line x1={SUN.x} y1={SUN.y} x2={lerp(SUN.x, r.to.x, inP)} y2={lerp(SUN.y, r.to.y, inP)} stroke="#E8A21C" strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" opacity={inP > 0 ? 0.9 : 0} />
                {hit && <line x1={r.to.x} y1={r.to.y} x2={lerp(r.to.x, bx, outP)} y2={lerp(r.to.y, by, outP)} stroke="#E8A21C" strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" opacity={0.9 * (1 - outP * 0.6)} />}
                {hit && <circle cx={r.to.x} cy={r.to.y} r={10 + 40 * outP} fill="none" stroke={C.green} strokeWidth={4} opacity={1 - outP} />}
              </g>
            );
          })}
        </svg>
        {RAYS.filter((r) => r.label).map((r, k) => (
          <div
            key={r.label}
            style={{position: 'absolute', left: [70, 40][k], top: [600, 720][k], fontFamily: latin, fontWeight: 800, fontSize: 40, color: '#C98410', ...pop(t, r.at + 0.1, {s: 0.6}), opacity: prog(t, r.at + 0.1) * (1 - prog(t, 6.6, 0.4))}}
          >
            {r.label}
          </div>
        ))}

        <Product id="211" cx={540} bottom={1300} h={520} maxW={340} style={{...pop(t, 2.0, {y: -300, s: 0.8, dur: 0.9}), opacity: prod}} />

        <div style={{position: 'absolute', top: 1440, left: 0, right: 0, textAlign: 'center', fontFamily: latin, ...pop(t, 2.8)}}>
          <div style={{fontWeight: 800, fontSize: 56, color: C.blue}}>UVEBLOCK SPF 50+ Mineral</div>
          <div style={{fontWeight: 700, fontSize: 36, color: C.green, letterSpacing: 6, marginTop: 4}}>ISISPHARMA</div>
        </div>
        <Text top={1590} size={50} color={C.ink} weight={800} style={pop(t, 3.6)}>
          فلتر معدني لطيف على البشرة الحساسة
        </Text>

       </AbsoluteFill>
        {/* tips */}
        <AbsoluteFill style={{opacity: tips}}>
          <Text top={330} size={84} style={pop(t, 7.4)}>
            طريقة الاستخدام
          </Text>
          {[
            {n: '15–20', u: 'دقيقة', s: 'قبل الخروج', at: 7.6, textFirst: false},
            {n: 'ساعتين', u: '', s: 'يُجدَّد كل', at: 8.3, textFirst: true},
          ].map((x, k) => (
            <div key={k} dir="rtl" style={{position: 'absolute', top: 560 + k * 340, left: 90, right: 90, display: 'flex', flexDirection: x.textFirst ? 'row-reverse' : 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 36, ...pop(t, x.at, {x: 80, y: 0})}}>
              <div
                style={{
                  flex: 'none',
                  width: 250,
                  height: 250,
                  borderRadius: '50%',
                  background: '#fff',
                  border: `8px solid ${k ? C.green : '#F5B53F'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 18px 40px rgba(31,92,139,0.14)',
                }}
              >
                {k ? <span style={{fontFamily, fontWeight: 900, fontSize: 62, color: C.blue}}>{x.n}</span> : <Lat style={{fontSize: 66, color: C.blue}}>{x.n}</Lat>}
                {x.u && <span style={{fontFamily, fontWeight: 800, fontSize: 38, color: C.inkSoft, marginTop: -6}}>{x.u}</span>}
              </div>
              <div style={{fontFamily, fontWeight: 900, fontSize: 64, color: C.blue, lineHeight: 1.2}}>{x.s}</div>
            </div>
          ))}
          <Text top={1290} size={56} color={C.ink} weight={800} style={pop(t, 9.4)}>
            حماية عالية من <Lat>UVA</Lat> و<Lat>UVB</Lat>
          </Text>
          <PriceTag value="32,000" style={{position: 'absolute', top: 1420, left: 0, right: 0, ...pop(t, 9.9, {s: 0.6})}} />
        </AbsoluteFill>
      </AbsoluteFill>

      <EndCard t={t} at={12.2} />
      <Audio src={staticFile('audio/r5.m4a')} />
    </AbsoluteFill>
  );
};
