import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Background, Chip, Green, Lat, Logo, PriceTag, Product, Text, WhatsAppIcon} from '../components';
import {C, fontFamily, latin} from '../theme';

const ContactBar: React.FC<{dark?: boolean}> = ({dark}) => (
  <div dir="rtl" style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: dark ? 'rgba(255,255,255,0.08)' : C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <WhatsAppIcon size={46} color="#fff" />
      <span dir="ltr" style={{fontFamily: latin, fontWeight: 700, fontSize: 40, color: '#fff'}}>
        0774 699 0111
      </span>
    </div>
    <span style={{width: 2, height: 44, background: 'rgba(255,255,255,0.4)'}} />
    <span dir="ltr" style={{fontFamily: latin, fontWeight: 700, fontSize: 40, color: '#fff'}}>
      @timcoiq
    </span>
  </div>
);

export const Pkg220: React.FC = () => (
  <AbsoluteFill>
    <Background still />
    <Logo top={50} width={230} />
    <Text top={150} size={78}>
      بكج <Lat>Teen Derm</Lat>
    </Text>
    <Text top={255} size={60}>
      <Green>لعلاج حب الشباب</Green>
    </Text>
    <Text top={345} size={38} color={C.inkSoft} weight={700}>
      تنظيف · علاج ليلي · حماية نهارية
    </Text>
    <div style={{position: 'absolute', left: 70, right: 70, top: 470, height: 560, borderRadius: 48, background: 'rgba(255,255,255,0.75)', boxShadow: '0 30px 60px rgba(31,92,139,0.12)'}} />
    {[
      {id: '207', cx: 805, h: 400, num: '1', label: 'تنظيف'},
      {id: '200t', cx: 540, h: 440, num: '2', label: 'علاج'},
      {id: '211', cx: 275, h: 400, num: '3', label: 'حماية'},
    ].map((p) => (
      <React.Fragment key={p.id}>
        <Product id={p.id} cx={p.cx} bottom={925} h={p.h} maxW={240} />
        <div style={{position: 'absolute', top: 945, left: p.cx - 130, width: 260, display: 'flex', justifyContent: 'center'}}>
          <Chip num={p.num} size={38}>
            {p.label}
          </Chip>
        </div>
      </React.Fragment>
    ))}
    <PriceTag value="81,000" old="82,000" size={70} style={{position: 'absolute', top: 1085, left: 0, right: 0}} />
    <ContactBar />
  </AbsoluteFill>
);

export const Pkg440: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(170deg,#1F5C8B 0%,#123B5C 70%)'}}>
    <div style={{position: 'absolute', left: -260, top: -260, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,167,90,0.35), rgba(79,167,90,0) 65%)'}} />
    <div style={{position: 'absolute', right: -300, bottom: 80, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.14), rgba(255,255,255,0) 65%)'}} />
    <Logo top={50} width={230} white />
    <Text top={150} size={78} color="#fff">
      بكج <Lat>StarVille</Lat>
    </Text>
    <Text top={255} size={58}>
      <span style={{color: '#8BD495'}}>روتين تفتيح كامل بـ 3 خطوات</span>
    </Text>
    {[
      {id: '410', cx: 800, h: 470, label: 'رغوة التنظيف', sub: 'Cleanser Foam'},
      {id: '409', cx: 540, h: 500, label: 'تفتيح الوجه والرقبة', sub: 'Whitening Cream'},
      {id: '408', cx: 280, h: 400, label: 'محيط العين', sub: 'Eye Contour Gel'},
    ].map((p, k) => (
      <React.Fragment key={p.id}>
        <Product id={p.id} cx={p.cx} bottom={870} h={p.h} maxW={270} shadow="drop-shadow(0 26px 26px rgba(0,0,0,0.35))" />
        <div dir="rtl" style={{position: 'absolute', top: 895, left: p.cx - 140, width: 280, textAlign: 'center', fontFamily, color: '#fff'}}>
          <div style={{display: 'inline-flex', width: 50, height: 50, borderRadius: '50%', background: C.green, alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 30}}>{k + 1}</div>
          <div style={{fontWeight: 800, fontSize: 34, lineHeight: 1.3, marginTop: 8}}>{p.label}</div>
          <div style={{fontFamily: latin, fontWeight: 600, fontSize: 24, color: 'rgba(255,255,255,0.7)'}}>{p.sub}</div>
        </div>
      </React.Fragment>
    ))}
    <div dir="rtl" style={{position: 'absolute', top: 1095, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22, fontFamily}}>
      <span style={{background: '#fff', color: C.blue, borderRadius: 999, padding: '8px 40px', fontWeight: 900, fontSize: 66}}>
        <Lat>87,000</Lat> <span style={{fontSize: 40}}>د.ع</span>
      </span>
      <span style={{color: 'rgba(255,255,255,0.75)', fontWeight: 700, fontSize: 38}}>
        بدل <Lat style={{fontWeight: 700, textDecoration: 'line-through'}}>88,000</Lat>
      </span>
    </div>
    <ContactBar dark />
  </AbsoluteFill>
);

export const BrandPost: React.FC = () => (
  <AbsoluteFill>
    <Background still />
    <Img src={staticFile('brand/symbol.png')} style={{position: 'absolute', right: -260, top: -120, width: 900, opacity: 0.07, rotate: '-12deg'}} />
    <Img src={staticFile('brand/logo-ar.png')} style={{position: 'absolute', top: 250, left: 540 - 340, width: 680}} />
    <Text top={590} size={84}>
      الجمال... <Green>برؤية طبية</Green>
    </Text>
    <Text top={710} size={40} color={C.inkSoft} weight={700}>
      عناية صيدلانية بالبشرة والشعر
    </Text>
    <Text top={860} size={36} color={C.ink} weight={800}>
      منتجات من مختبرات فرنسية متخصصة
    </Text>
    <div style={{position: 'absolute', top: 940, left: 70, right: 70, display: 'flex', gap: 24}}>
      {['acm', 'isispharma', 'noreva'].map((n) => (
        <div key={n} style={{flex: 1, height: 170, borderRadius: 28, background: '#fff', boxShadow: '0 18px 36px rgba(31,92,139,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile(`partners/${n}.svg`)} style={{width: n === 'isispharma' ? 150 : 220}} />
        </div>
      ))}
    </div>
    <div dir="ltr" style={{position: 'absolute', bottom: 70, left: 0, right: 0, textAlign: 'center', fontFamily: latin, fontWeight: 700, fontSize: 40, color: C.blue}}>
      @timcoiq
    </div>
  </AbsoluteFill>
);

const StepIcon: React.FC<{k: number}> = ({k}) => {
  const s = {width: 92, height: 92};
  if (k === 0)
    return (
      <svg {...s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
        <path d="M14 17.2l2.2 2.2 4.3-4.6" />
      </svg>
    );
  if (k === 1) return <WhatsAppIcon size={92} />;
  return (
    <svg {...s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5l9 4.5 9-4.5M12 12v9" />
    </svg>
  );
};

export const OrderPost: React.FC = () => (
  <AbsoluteFill>
    <Background still />
    <Logo top={60} width={240} />
    <Text top={190} size={100}>
      اطلبي <Green>بسهولة</Green>
    </Text>
    <Text top={325} size={42} color={C.inkSoft} weight={700}>
      ثلاث خطوات وطلبك عندنا
    </Text>
    {[
      {title: 'اختاري المنتج', sub: 'من صفحاتنا أو من الموقع'},
      {title: 'راسلينا على الواتساب', sub: 'باسم المنتج أو صورته'},
      {title: 'نجهّز طلبك', sub: 'ونتواصل معكِ لتأكيده'},
    ].map((s, k) => (
      <div key={k} dir="rtl" style={{position: 'absolute', top: 450 + k * 220, left: 90, right: 90, height: 180, borderRadius: 36, background: '#fff', boxShadow: '0 18px 40px rgba(31,92,139,0.10)', display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px'}}>
        <div style={{flex: 'none', width: 130, height: 130, borderRadius: 30, background: k === 1 ? C.whatsapp : k === 0 ? C.blue : C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <StepIcon k={k} />
        </div>
        <div style={{fontFamily}}>
          <div style={{fontWeight: 900, fontSize: 50, color: C.blue, lineHeight: 1.25}}>{s.title}</div>
          <div style={{fontWeight: 700, fontSize: 34, color: C.inkSoft}}>{s.sub}</div>
        </div>
        <div style={{marginInlineStart: 'auto', fontFamily: latin, fontWeight: 900, fontSize: 90, color: 'rgba(31,92,139,0.12)'}}>{k + 1}</div>
      </div>
    ))}
    <ContactBar />
  </AbsoluteFill>
);
