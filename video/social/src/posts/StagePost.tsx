import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Background, Lat, Product, WhatsAppIcon} from '../components';
import {C, fontFamily, latin} from '../theme';
import {ProductPostData, findProduct} from './product-data';

/*
 * Template "Stage" (first product-post design): timco + maker logos,
 * category chip, the product on a round white stage, name, a two-part
 * marketing line, and a blue bar with the price and contacts.
 */
export const StageView: React.FC<ProductPostData> = ({id, name, maker, category, head, sub, price, h = 580, maxW = 620}) => {
  const nameSize = Math.min(66, 940 / (0.6 * name.length));
  return (
    <AbsoluteFill>
      <Background still />
      <Img src={staticFile('brand/symbol.png')} style={{position: 'absolute', right: -300, top: -160, width: 900, opacity: 0.06, rotate: '-14deg'}} />

      {/* header: timco (right), maker (left) */}
      <Img src={staticFile('brand/logo-en.png')} style={{position: 'absolute', top: 52, right: 60, width: 210}} />
      <div style={{position: 'absolute', top: 52, left: 60, height: 88, display: 'flex', alignItems: 'center'}}>
        {maker.svg ? (
          <Img src={staticFile(maker.svg)} style={{width: maker.w}} />
        ) : (
          <span style={{fontFamily: latin, fontWeight: 800, fontSize: 40, color: C.inkSoft, letterSpacing: 1}}>{maker.text}</span>
        )}
      </div>

      {/* category */}
      <div style={{position: 'absolute', top: 175, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div dir="rtl" style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `2px solid ${C.green}`, borderRadius: 999, padding: '6px 28px', fontFamily, fontWeight: 800, fontSize: 32, color: C.ink}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', background: C.green}} />
          {category}
        </div>
      </div>

      {/* stage */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 350,
          top: 280,
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 50% 40%, #FFFFFF 0%, #FFFFFF 55%, rgba(255,255,255,0.6) 100%)',
          boxShadow: '0 40px 80px rgba(31,92,139,0.14), inset 0 -20px 40px rgba(31,92,139,0.05)',
        }}
      />
      <div style={{position: 'absolute', left: 540 - 230, top: 905, width: 460, height: 50, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(27,36,48,0.22), rgba(27,36,48,0))'}} />
      <Product fill id={id} cx={540} bottom={930} h={h} maxW={maxW} shadow="drop-shadow(0 14px 16px rgba(27,36,48,0.18))" />

      {/* text */}
      <div dir="ltr" style={{position: 'absolute', top: 990, left: 40, right: 40, textAlign: 'center', fontFamily: latin, fontWeight: 800, fontSize: nameSize, lineHeight: 1.1, color: C.blue, letterSpacing: -0.5}}>
        {name}
      </div>
      <div dir="rtl" style={{position: 'absolute', top: 1068, left: 50, right: 50, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 46, lineHeight: 1.3, color: C.green}}>
        {head}
      </div>
      <div dir="rtl" style={{position: 'absolute', top: 1136, left: 50, right: 50, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 34, lineHeight: 1.3, color: C.inkSoft}}>
        {sub}
      </div>

      {/* contact bar with the price */}
      <div dir="rtl" style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 56px'}}>
        <div style={{fontFamily, color: '#fff', fontWeight: 900, fontSize: 52}}>
          <Lat style={{fontWeight: 800}}>{price}</Lat> <span style={{fontSize: 32, fontWeight: 700}}>د.ع</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <WhatsAppIcon size={38} />
            <span dir="ltr" style={{fontFamily: latin, fontWeight: 700, fontSize: 32, color: '#fff'}}>
              0774 699 0111
            </span>
          </div>
          <span style={{width: 2, height: 36, background: 'rgba(255,255,255,0.4)'}} />
          <span dir="ltr" style={{fontFamily: latin, fontWeight: 700, fontSize: 32, color: '#fff'}}>
            @timcoiq
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StagePost: React.FC<{id: string}> = ({id}) => <StageView {...findProduct(id)} />;
