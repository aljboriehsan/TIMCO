import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Background, Lat, Product, SocialIcon, WhatsAppIcon} from '../components';
import {C, fontFamily, latin} from '../theme';
import {ProductPostData, findProduct} from './product-data';

/*
 * Template "Split" (second product-post design): a deep-blue panel on the
 * right holds all the text; the product stands on the light side (wide
 * items run onto the panel's edge). Contacts: WhatsApp, and @timcoiq with
 * Facebook, Instagram and TikTok glyphs.
 */
const PANEL_X = 500; // panel's left edge
const TEXT_L = 590; // text column: 590 to 1020

export const SplitView: React.FC<ProductPostData> = ({id, name, maker, category, head, sub, price, maxW}) => {
  // wide items (soap, boxes) may run onto the panel
  const wide = (maxW ?? 0) > 620 || id === '404' || id === '407';
  // keep 'Roll-On', 'Anti-Dark' and 'SPF 50+' on one line
  const shown = name.replace(/-/g, '\u2011').replace(/SPF /g, 'SPF\u00a0');
  const nameSize = name.length > 22 ? 52 : name.length > 14 ? 60 : 70;
  return (
    <AbsoluteFill>
      <Background still />

      {/* light side: soft green disc + floor */}
      <div style={{position: 'absolute', left: 300 - 330, top: 330, width: 660, height: 660, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,167,90,0.20) 0%, rgba(79,167,90,0.08) 55%, rgba(79,167,90,0) 72%)'}} />
      <div style={{position: 'absolute', left: 60, top: 1150, width: 400, height: 4, borderRadius: 2, background: `linear-gradient(90deg, rgba(31,92,139,0), ${C.line}, rgba(31,92,139,0))`}} />

      {/* panel */}
      <div
        style={{
          position: 'absolute',
          left: PANEL_X,
          top: 0,
          right: 0,
          bottom: 0,
          borderBottomLeftRadius: 140,
          background: `linear-gradient(165deg, ${C.blue} 0%, ${C.blueDeep} 100%)`,
          overflow: 'hidden',
        }}
      >
        <Img src={staticFile('brand/symbol-white.png')} style={{position: 'absolute', right: -260, bottom: -120, width: 760, opacity: 0.07, rotate: '-14deg'}} />
      </div>

      {/* logos */}
      <Img src={staticFile('brand/logo-en-white.png')} style={{position: 'absolute', top: 60, right: 60, width: 200}} />
      <div style={{position: 'absolute', top: 60, left: 60, height: 80, display: 'flex', alignItems: 'center'}}>
        {maker.svg ? (
          <Img src={staticFile(maker.svg)} style={{width: (maker.w ?? 190) * 0.9}} />
        ) : maker.text ? (
          <span style={{fontFamily: latin, fontWeight: 800, fontSize: 38, color: C.inkSoft, letterSpacing: 1}}>{maker.text}</span>
        ) : null}
      </div>

      {/* product, crossing the panel edge */}
      <Product fill id={id} cx={wide ? 340 : 290} bottom={1150} h={740} maxW={wide ? 620 : 470} shadow="drop-shadow(0 22px 22px rgba(18,59,92,0.28))" />

      {/* text column */}
      <div dir="rtl" style={{position: 'absolute', top: 250, left: TEXT_L, right: 60, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 26}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, border: '2px solid rgba(255,255,255,0.55)', borderRadius: 999, padding: '4px 22px', fontFamily, fontWeight: 700, fontSize: 28, color: '#fff'}}>
          <span style={{width: 12, height: 12, borderRadius: '50%', background: C.green}} />
          {category}
        </div>
        <div dir="ltr" style={{alignSelf: 'stretch', textAlign: 'right', fontFamily: latin, fontWeight: 800, fontSize: nameSize, lineHeight: 1.08, color: '#fff', letterSpacing: -0.5}}>
          {shown}
        </div>
        <div style={{width: 90, height: 8, borderRadius: 4, background: C.green}} />
        <div style={{fontFamily, fontWeight: 900, fontSize: 46, lineHeight: 1.3, color: '#fff'}}>{head}</div>
        <div style={{fontFamily, fontWeight: 600, fontSize: 32, lineHeight: 1.4, color: 'rgba(255,255,255,0.78)'}}>{sub}</div>
      </div>

      {/* price */}
      <div dir="rtl" style={{position: 'absolute', top: 1000, left: TEXT_L, right: 60, display: 'flex', alignItems: 'baseline', gap: 12}}>
        <Lat style={{fontSize: 84, color: '#fff', letterSpacing: -1}}>{price}</Lat>
        <span style={{fontFamily, fontWeight: 800, fontSize: 36, color: C.green}}>د.ع</span>
      </div>

      {/* contacts */}
      <div dir="ltr" style={{position: 'absolute', bottom: 64, left: TEXT_L, right: 60, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{fontFamily: latin, fontWeight: 700, fontSize: 32, color: '#fff'}}>0774 699 0111</span>
          <WhatsAppIcon size={36} />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontFamily: latin, fontWeight: 700, fontSize: 32, color: '#fff', marginRight: 4}}>@timcoiq</span>
          <SocialIcon name="facebook" size={30} />
          <SocialIcon name="instagram" size={30} />
          <SocialIcon name="tiktok" size={30} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SplitPost: React.FC<{id: string}> = ({id}) => <SplitView {...findProduct(id)} />;
