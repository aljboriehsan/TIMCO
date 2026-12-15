import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Background, Lat, Product, WhatsAppIcon} from '../components';
import {C, fontFamily, latin} from '../theme';

/*
 * Product post in the brand identity (replaces the studio template):
 * timco + maker logos, category chip, the product on a white stage,
 * name, a two-part marketing line, price, and the contact bar.
 */
export type ProductPostData = {
  id: string;
  name: string;
  maker: {svg?: string; text?: string; w?: number};
  category: string;
  head: string;
  sub: string;
  price: string;
  h?: number;
  maxW?: number;
};

const ACM = {svg: 'partners/acm.svg', w: 190};
const ISIS = {svg: 'partners/isispharma.svg', w: 170};

export const PRODUCT_POSTS: ProductPostData[] = [
  {id: '100', name: 'Sébionex Hydra', maker: ACM, category: 'العناية بالبشرة', head: 'ترطيب يهدّئ ولا يسدّ المسام', sub: 'الشريك المثالي لبشرتك الدهنية خلال علاج الحبوب', price: '32,000', h: 600},
  {id: '101', name: 'Dépiwhite Activegel', maker: ACM, category: 'التفتيح وتوحيد اللون', head: 'قطرات قليلة كل مساء لبشرة أنقى', sub: 'يستهدف التصبغات من جذورها', price: '30,000'},
  {id: '102', name: 'Sébionex Pain', maker: ACM, category: 'العناية بالبشرة', head: 'نظافة عميقة بلطف الصابون الطبي', sub: 'لبشرة دهنية خالية من الشوائب', price: '17,000', h: 330, maxW: 800},
  {id: '103', name: 'Novophane Capsules', maker: ACM, category: 'العناية بالشعر', head: 'جمال شعرك يبدأ من الداخل', sub: 'غذاء متكامل لبصيلات أقوى وشعر أكثف', price: '14,000', h: 380, maxW: 780},
  {id: '104', name: 'Molutrex', maker: ACM, category: 'علاجات خاصة', head: 'علاج موضعي مخصص وسريع', sub: 'للثآليل الرخوة (المليساء المعدية)', price: '35,000', h: 520},
  {id: '105', name: 'Sébionex Gel Nettoyant', maker: ACM, category: 'العناية بالبشرة', head: 'صباحك يبدأ ببشرة نظيفة ومنتعشة', sub: 'يزيل الدهون والشوائب بلطف', price: '30,000', h: 600},
  {id: '106', name: 'Sébionex Trio', maker: ACM, category: 'العناية بالبشرة', head: 'ثلاثة أفعال في كريم واحد', sub: 'ينقّي، يقشّر بلطف، ويقلل اللمعان', price: '29,000'},
  {id: '107', name: 'Novophane.DS', maker: ACM, category: 'العناية بالشعر', head: 'وداعاً للقشرة والحكة', sub: 'يهدّئ فروة الرأس ويعيد توازنها', price: '26,000'},
  {id: '108', name: 'Medisun SPF 50+', maker: ACM, category: 'الحماية من الشمس', head: 'درعك اليومي ضد الشمس', sub: 'لا تصبغات ولا حروق ولا تجاعيد مبكرة', price: '29,000', h: 600},
  {id: '109', name: 'Dépiwhite Lait Corporel', maker: ACM, category: 'التفتيح وتوحيد اللون', head: 'الجسم يستحق اهتمام الوجه نفسه', sub: 'لتفتيح وتوحيد لون الجسم', price: '32,000'},
  {id: '120', name: 'Novophane Reactional', maker: ACM, category: 'العناية بالشعر', head: 'قوّي شعرك من الجذور كل يوم', sub: 'لوشن مكثف ضد التساقط', price: '41,000'},
  {id: '121', name: 'Viticolor Skin Camouflage Gel', maker: ACM, category: 'علاجات خاصة', head: 'ثقتك تبدأ من لونك الطبيعي', sub: 'يغطي البقع البيضاء بلون يشبه بشرتك', price: '47,000', h: 540},
  {id: '122', name: 'Vitix Regulating Gel', maker: ACM, category: 'علاجات خاصة', head: 'خطوة علمية نحو استعادة لون بشرتك', sub: 'يساعد على إعادة التصبغ في حالات البهاق', price: '61,000', h: 540},
  // the nominated products, moved off the studio template
  {id: '201', name: 'TEEN DERM A.Z', maker: ISIS, category: 'العناية بالبشرة', head: 'بشرة أنقى ولون أكثر توحيداً', sub: 'بقوة حمض الأزيليك', price: '35,000'},
  {id: '207', name: 'TEEN DERM Gel', maker: ISIS, category: 'العناية بالبشرة', head: 'نظافة عميقة ولطيفة كل يوم', sub: 'أساس روتين البشرة المعرّضة للحبوب', price: '29,000'},
  {id: '211', name: 'UVEBLOCK SPF 50+ Mineral', maker: ISIS, category: 'الحماية من الشمس', head: 'حماية معدنية نقية ولطيفة', sub: 'للبشرة الحساسة والأطفال', price: '32,000'},
  {id: '209', name: 'NEOTONE Eyes', maker: ISIS, category: 'العناية بالبشرة', head: 'عيون أكثر إشراقاً وأقل إرهاقاً', sub: 'للهالات والانتفاخات', price: '23,000', h: 560},
  {id: '401', name: 'StarVille Whitening Gel Night Care', maker: {text: 'StarVille'}, category: 'التفتيح وتوحيد اللون', head: 'اشتغلي على إشراقتك وانتِ نايمة', sub: 'جل ليلي لتفتيح وتوحيد اللون', price: '64,000'},
  {id: '411', name: 'SHAAN CICA Cream', maker: {text: 'SHAAN'}, category: 'العناية بالبشرة', head: 'قوة السيكا لتهدئة البشرة المتعبة', sub: 'يرمم حاجز البشرة ويرطّبها', price: '25,000', h: 560},
];

export const ProductPostView: React.FC<ProductPostData> = ({id, name, maker, category, head, sub, price, h = 600, maxW = 640}) => {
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
      <Product id={id} cx={540} bottom={930} h={h} maxW={maxW} shadow="drop-shadow(0 14px 16px rgba(27,36,48,0.18))" />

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

// Compositions get only the id (props stay JSON-serialisable).
export const ProductPost: React.FC<{id: string}> = ({id}) => <ProductPostView {...PRODUCT_POSTS.find((p) => p.id === id)!} />;
