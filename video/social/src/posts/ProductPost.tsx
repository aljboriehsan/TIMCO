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
const NOREVA = {svg: 'partners/noreva.svg', w: 230};
const txt = (text: string) => ({text});
const NONE = {};

export const PRODUCT_POSTS: ProductPostData[] = [
  {id: '100', name: 'Sébionex Hydra', maker: ACM, category: 'العناية بالبشرة', head: 'ترطيب يهدّئ ولا يسدّ المسام', sub: 'الشريك المثالي لبشرتك الدهنية خلال علاج الحبوب', price: '32,000'},
  {id: '101', name: 'Dépiwhite Activegel', maker: ACM, category: 'التفتيح وتوحيد اللون', head: 'قطرات قليلة كل مساء لبشرة أنقى', sub: 'يستهدف التصبغات من جذورها', price: '30,000'},
  {id: '102', name: 'Sébionex Pain', maker: ACM, category: 'العناية بالبشرة', head: 'نظافة عميقة بلطف الصابون الطبي', sub: 'لبشرة دهنية خالية من الشوائب', price: '17,000', h: 330, maxW: 800},
  {id: '103', name: 'Novophane Capsules', maker: ACM, category: 'العناية بالشعر', head: 'جمال شعرك يبدأ من الداخل', sub: 'غذاء متكامل لبصيلات أقوى وشعر أكثف', price: '14,000', h: 380, maxW: 780},
  {id: '104', name: 'Molutrex', maker: ACM, category: 'علاجات خاصة', head: 'علاج موضعي مخصص وسريع', sub: 'للثآليل الرخوة (المليساء المعدية)', price: '35,000'},
  {id: '105', name: 'Sébionex Gel Nettoyant', maker: ACM, category: 'العناية بالبشرة', head: 'صباحك يبدأ ببشرة نظيفة ومنتعشة', sub: 'يزيل الدهون والشوائب بلطف', price: '30,000'},
  {id: '106', name: 'Sébionex Trio', maker: ACM, category: 'العناية بالبشرة', head: 'ثلاثة أفعال في كريم واحد', sub: 'ينقّي، يقشّر بلطف، ويقلل اللمعان', price: '29,000'},
  {id: '107', name: 'Novophane.DS', maker: ACM, category: 'العناية بالشعر', head: 'وداعاً للقشرة والحكة', sub: 'يهدّئ فروة الرأس ويعيد توازنها', price: '26,000'},
  {id: '108', name: 'Medisun SPF 50+', maker: ACM, category: 'الحماية من الشمس', head: 'درعك اليومي ضد الشمس', sub: 'لا تصبغات ولا حروق ولا تجاعيد مبكرة', price: '29,000'},
  {id: '109', name: 'Dépiwhite Lait Corporel', maker: ACM, category: 'التفتيح وتوحيد اللون', head: 'الجسم يستحق اهتمام الوجه نفسه', sub: 'لتفتيح وتوحيد لون الجسم', price: '32,000'},
  {id: '120', name: 'Novophane Reactional', maker: ACM, category: 'العناية بالشعر', head: 'قوّي شعرك من الجذور كل يوم', sub: 'لوشن مكثف ضد التساقط', price: '41,000'},
  {id: '121', name: 'Viticolor Skin Camouflage Gel', maker: ACM, category: 'علاجات خاصة', head: 'ثقتك تبدأ من لونك الطبيعي', sub: 'يغطي البقع البيضاء بلون يشبه بشرتك', price: '47,000'},
  {id: '122', name: 'Vitix Regulating Gel', maker: ACM, category: 'علاجات خاصة', head: 'خطوة علمية نحو استعادة لون بشرتك', sub: 'يساعد على إعادة التصبغ في حالات البهاق', price: '61,000'},
  // the nominated products, moved off the studio template
  {id: '201', name: 'TEEN DERM A.Z', maker: ISIS, category: 'العناية بالبشرة', head: 'بشرة أنقى ولون أكثر توحيداً', sub: 'بقوة حمض الأزيليك', price: '35,000'},
  {id: '207', name: 'TEEN DERM Gel', maker: ISIS, category: 'العناية بالبشرة', head: 'نظافة عميقة ولطيفة كل يوم', sub: 'أساس روتين البشرة المعرّضة للحبوب', price: '29,000'},
  {id: '211', name: 'UVEBLOCK SPF 50+ Mineral', maker: ISIS, category: 'الحماية من الشمس', head: 'حماية معدنية نقية ولطيفة', sub: 'للبشرة الحساسة والأطفال', price: '32,000'},
  {id: '209', name: 'NEOTONE Eyes', maker: ISIS, category: 'العناية بالبشرة', head: 'عيون أكثر إشراقاً وأقل إرهاقاً', sub: 'للهالات والانتفاخات', price: '23,000', h: 560},
  {id: '401', name: 'StarVille Whitening Gel Night Care', maker: {text: 'StarVille'}, category: 'التفتيح وتوحيد اللون', head: 'اشتغلي على إشراقتك وانتِ نايمة', sub: 'جل ليلي لتفتيح وتوحيد اللون', price: '64,000'},
  {id: '411', name: 'SHAAN CICA Cream', maker: {text: 'SHAAN'}, category: 'العناية بالبشرة', head: 'قوة السيكا لتهدئة البشرة المتعبة', sub: 'يرمم حاجز البشرة ويرطّبها', price: '25,000', h: 560},
  // the rest of the catalogue
  {id: '200', name: 'TEEN DERM K Concentrate', maker: ISIS, category: 'العناية بالبشرة', head: 'مركّز مسائي قوي للحبوب', sub: 'يستهدف الحبوب وآثارها', price: '21,000'},
  {id: '203', name: 'GLYCO-A Medium Peeling', maker: ISIS, category: 'العناية بالبشرة', head: 'تقشير احترافي في بيتك', sub: 'لبشرة متجددة ونضرة', price: '26,000'},
  {id: '204', name: 'RUBORIL Expert SPF 50+', maker: ISIS, category: 'الحماية من الشمس', head: 'حماية قصوى وتهدئة', sub: 'للبشرة الحمراء والحساسة', price: '35,000'},
  {id: '205', name: 'URELIA 10', maker: ISIS, category: 'العناية بالبشرة', head: 'وداعاً للجلد الخشن والمتشقق', sub: 'بقوة اليوريا 10% لنعومة تدوم', price: '32,000'},
  {id: '206', name: 'SECALIA ATO Balm', maker: ISIS, category: 'العناية بالبشرة', head: 'راحة فورية للبشرة الأتوبية', sub: 'للبشرة الجافة جداً، للكبار والأطفال', price: '34,000'},
  {id: '208', name: 'UVEBLOCK SPF 50+ Tinted', maker: ISIS, category: 'الحماية من الشمس', head: 'حماية ولون في خطوة واحدة', sub: 'يحمي ويوحّد لون البشرة', price: '21,000'},
  {id: '210', name: 'NEOTONE Sensitive', maker: ISIS, category: 'التفتيح وتوحيد اللون', head: 'تفتيح فعّال بلطف', sub: 'يناسب البشرة الحساسة', price: '26,000'},
  {id: '212', name: 'UVEBLOCK SPF 30 Dry Touch', maker: ISIS, category: 'الحماية من الشمس', head: 'لمسة جافة بلا لمعة', sub: 'حماية يومية خفيفة للبشرة الدهنية', price: '27,000'},
  {id: '213', name: 'UNITONE 4 White', maker: ISIS, category: 'التفتيح وتوحيد اللون', head: 'لبشرة موحدة ومشرقة', sub: 'عناية متقدمة ضد البقع الداكنة', price: '32,000'},
  {id: '214', name: 'NEOTONE Body', maker: ISIS, category: 'التفتيح وتوحيد اللون', head: 'توحيد لون الجسم بعناية الخبراء', sub: 'للمناطق الداكنة', price: '32,000'},
  {id: '215', name: 'NEOTONE Serum', maker: ISIS, category: 'التفتيح وتوحيد اللون', head: 'سيروم مسائي مركّز', sub: 'يستهدف التصبغات بعمق', price: '32,000'},
  {id: '300', name: 'Trio A Intensive Depigmenting', maker: NOREVA, category: 'التفتيح وتوحيد اللون', head: 'العلاج المكثّف للبقع العنيدة', sub: 'للبقع البنية في الوجه', price: '27,000'},
  {id: '301', name: 'Trio D Depigmenting Emulsion', maker: NOREVA, category: 'التفتيح وتوحيد اللون', head: 'يفتّح ويرطّب يومياً', sub: 'إيمولشن خفيف ضد التصبغات', price: '38,000'},
  {id: '302', name: 'Trio White XP Anti-Dark Spot', maker: NOREVA, category: 'التفتيح وتوحيد اللون', head: 'سيروم مضاد للبقع', sub: 'يعيد لبشرتك صفاءها', price: '37,000'},
  {id: '303', name: 'Psoriane Intensive Shampoo', maker: NOREVA, category: 'العناية بالشعر', head: 'عناية مكثفة لفروة الرأس', sub: 'لفروة الرأس المتقشرة والمتهيجة', price: '35,000'},
  {id: '304', name: 'Xerodiane AP+ Emollient Cream', maker: NOREVA, category: 'العناية بالبشرة', head: 'ترطيب مرمّم يهدّئ الحكة', sub: 'للبشرة الجافة جداً والأتوبية', price: '34,000'},
  {id: '400', name: 'StarVille Facial Cleanser Gel', maker: txt('StarVille'), category: 'العناية بالبشرة', head: 'غسول يومي منعش', sub: 'لبشرة نظيفة وصافية', price: '21,000'},
  {id: '402', name: 'BOBAI Sunscreen Gel SPF 50+', maker: txt('BOBAI'), category: 'الحماية من الشمس', head: 'حماية عالية بقوام جل خفيف', sub: 'منعش ولا يثقل البشرة', price: '22,000'},
  {id: '403', name: 'SHAAN Rejuvenation Cream', maker: txt('SHAAN'), category: 'العناية بالبشرة', head: 'نضارة وتجدد كل يوم', sub: 'لبشرة ممتلئة بالحيوية', price: '23,000'},
  {id: '404', name: 'StarVille Whitening Care Soap', maker: txt('StarVille'), category: 'التفتيح وتوحيد اللون', head: 'صابون يفتّح وينظف معاً', sub: 'خطوة يومية لبشرة أفتح', price: '12,000'},
  {id: '405', name: 'SHAAN Facial Cleanser', maker: txt('SHAAN'), category: 'العناية بالبشرة', head: 'نظافة لطيفة تحترم بشرتك', sub: 'للبشرة الجافة والحساسة', price: '23,000'},
  {id: '406', name: 'StarVille Whitening Roll-On', maker: txt('StarVille'), category: 'العناية بالجسم', head: 'ثقة تحت الإبط كل يوم', sub: 'يفتّح ويحمي', price: '16,000'},
  {id: '407', name: 'StarVille Acne-Prone Skin Soap', maker: txt('StarVille'), category: 'العناية بالبشرة', head: 'الحل اليومي البسيط', sub: 'للبشرة المعرضة للحبوب', price: '11,000'},
  {id: '408', name: 'StarVille Eye Contour Gel', maker: txt('StarVille'), category: 'العناية بالبشرة', head: 'نظرة منتعشة', sub: 'بلا هالات ولا انتفاخ', price: '33,000'},
  {id: '409', name: 'StarVille Whitening Cream', maker: txt('StarVille'), category: 'التفتيح وتوحيد اللون', head: 'بشرة أفتح يوماً بعد يوم', sub: 'لتفتيح وتوحيد لون البشرة', price: '32,000'},
  {id: '410', name: 'StarVille Whitening Cleanser Foam', maker: txt('StarVille'), category: 'التفتيح وتوحيد اللون', head: 'رغوة غنية تنظف وتفتّح', sub: 'من أول خطوة في روتينك', price: '23,000'},
  {id: '500', name: 'Smart Keto Weight Loss 800mg', maker: NONE, category: 'المكملات والرشاقة', head: 'خطوتك نحو الرشاقة', sub: 'مع نظام صحي متوازن', price: '58,000'},
  {id: '501', name: 'Active Slim Weight Loss Forte', maker: NONE, category: 'المكملات والرشاقة', head: 'دعم إضافي لرحلة الرشاقة', sub: 'مع نظام صحي متوازن', price: '26,000'},
  {id: '502', name: 'Keto Full Fat Ginseng 1500mg', maker: NONE, category: 'المكملات والرشاقة', head: 'لوزن صحي ومظهر حيوي', sub: 'لمن يرغب بزيادة الوزن', price: '26,000'},
  {id: '503', name: 'HYDROXYCUT Weight Gainer', maker: NONE, category: 'المكملات والرشاقة', head: 'الطريق الأسهل نحو الوزن المثالي', sub: 'لمن يرغب بزيادة الوزن', price: '26,000'},
  {id: '504', name: 'Keto Fat Face Ginseng 1500mg', maker: NONE, category: 'المكملات والرشاقة', head: 'لوجه ممتلئ ونضر', sub: 'مكمل غذائي بالجينسنغ', price: '26,000'},
  {id: '505', name: 'Hydroxycut Fat Face AM/PM', maker: NONE, category: 'المكملات والرشاقة', head: 'نظام صباحي ومسائي متكامل', sub: 'لوجه أكثر امتلاءً', price: '21,000'},
];

export const ProductPostView: React.FC<ProductPostData> = ({id, name, maker, category, head, sub, price, h = 580, maxW = 620}) => {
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

// Compositions get only the id (props stay JSON-serialisable).
export const ProductPost: React.FC<{id: string}> = ({id}) => <ProductPostView {...PRODUCT_POSTS.find((p) => p.id === id)!} />;
