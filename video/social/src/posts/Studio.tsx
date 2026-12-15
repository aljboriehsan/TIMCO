import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Product} from '../components';
import {C, fontFamily, latin} from '../theme';

/*
 * The timco "studio" template (README §3), rebuilt at 1080 × 1350:
 * bokeh background with a white table, maker logo top-left, timco logo top-centre,
 * the product on the table with a reflection, the glass timco stand bottom-left,
 * and the marketing line in two lines with names in green.
 */
export type StudioProps = {
  id: string;
  maker: {svg?: string; text?: string};
  lines: React.ReactNode[];
  h?: number;
  size?: number;
};

const G: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.green}}>{children}</span>;
export const StudioG = G;

const Stand: React.FC = () => (
  <div style={{position: 'absolute', left: 52, top: 905}}>
    <div
      style={{
        position: 'relative',
        width: 250,
        height: 140,
        borderRadius: 10,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.78), rgba(255,255,255,0.32) 55%, rgba(255,255,255,0.6))',
        border: '2px solid rgba(255,255,255,0.95)',
        boxShadow: 'inset 0 0 18px rgba(255,255,255,0.8), 0 10px 18px rgba(27,36,48,0.10)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Img src={staticFile('brand/logo-en.png')} style={{width: 200, opacity: 0.92}} />
    </div>
    <div style={{width: 280, height: 18, marginLeft: -15, borderRadius: 4, background: 'linear-gradient(180deg,#FFFFFF,#C9D2D8)', boxShadow: '0 8px 12px rgba(27,36,48,0.18)'}} />
    <div style={{width: 250, height: 70, marginTop: 6, display: 'flex', justifyContent: 'center', transform: 'scaleY(-1)', opacity: 0.18, maskImage: 'linear-gradient(to top, #000, transparent)', WebkitMaskImage: 'linear-gradient(to top, #000, transparent)'}}>
      <Img src={staticFile('brand/logo-en.png')} style={{width: 200, height: 84, objectFit: 'cover', objectPosition: 'top'}} />
    </div>
  </div>
);

export const Studio: React.FC<StudioProps> = ({id, maker, lines, h = 660, size = 50}) => (
  <AbsoluteFill>
    <Img src={staticFile('studio/studio-background-empty.png')} style={{position: 'absolute', left: 0, top: -100, width: 1080, height: 1450, filter: 'blur(2px) saturate(1.05)'}} />
    {/* maker logo, white */}
    <div style={{position: 'absolute', top: 48, left: 48, height: 90, display: 'flex', alignItems: 'center'}}>
      {maker.svg ? (
        <Img src={staticFile(maker.svg)} style={{width: 210}} />
      ) : (
        <span style={{fontFamily: latin, fontWeight: 800, fontSize: 44, color: '#fff', letterSpacing: 2}}>{maker.text}</span>
      )}
    </div>
    <Img src={staticFile('brand/logo-en-white.png')} style={{position: 'absolute', top: 52, left: 540 - 170, width: 340}} />
    <Stand />
    <Product id={id} cx={620} bottom={1045} h={h} maxW={600} reflect shadow="drop-shadow(0 18px 18px rgba(27,36,48,0.18))" />
    <div dir="rtl" style={{position: 'absolute', bottom: 48, left: 40, right: 40, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1.45, color: C.blue}}>
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  </AbsoluteFill>
);

const ISIS = {svg: 'partners/isispharma-white.svg'};
export const STUDIO_POSTS: (StudioProps & {key: string})[] = [
  {key: '201', id: '201', maker: ISIS, lines: ['حمض الأزيليك لبشرة أنقى ولون موحّد', <>مع <G>TEEN DERM A.Z</G> من <G>ISISPHARMA</G></>]},
  {key: '207', id: '207', maker: ISIS, lines: ['نظافة عميقة ولطيفة كل يوم', <>مع <G>TEEN DERM Gel</G> من <G>ISISPHARMA</G></>]},
  {key: '211', id: '211', maker: ISIS, size: 46, lines: ['حماية معدنية لطيفة للبشرة الحساسة', <><G>UVEBLOCK SPF 50+ Mineral</G> من <G>ISISPHARMA</G></>]},
  {key: '209', id: '209', maker: ISIS, h: 600, lines: ['عيون أكثر إشراقاً وأقل إرهاقاً', <>مع <G>NEOTONE Eyes</G> من <G>ISISPHARMA</G></>]},
  {key: '401', id: '401', maker: {text: 'StarVille'}, h: 700, size: 46, lines: ['اشتغلي على إشراقتك وانتِ نايمة', <>مع <G>StarVille Whitening Gel Night Care</G></>]},
  {key: '411', id: '411', maker: {text: 'SHAAN'}, h: 600, size: 48, lines: ['قوة السيكا لتهدئة وترميم البشرة', <>مع <G>SHAAN CICA Cream</G> من <G>Parkville</G></>]},
];

// Compositions get only the key (props must stay JSON-serialisable).
export const StudioPost: React.FC<{k: string}> = ({k}) => {
  const {key: _key, ...p} = STUDIO_POSTS.find((s) => s.key === k)!;
  return <Studio {...p} />;
};
