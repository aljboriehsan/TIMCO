# تعليمات Claude لمشروع تيمكو

- اقرأ `README.md` قبل أي مهمة: فيه الهوية والأسعار والصور والمشاكل المعروفة.
- الأسعار من `data/*.json`، والألوان والخطوط من `brand/brand.json`.
- مهارات Remotion مثبتة في `.claude/skills/`. ابدأ بـ `remotion-best-practices`.

## اختصارات ريموشن

عندما يطلب المستخدم "اختصارات ريموشن" (أو إضافات ريموشن)، ذكّره بهذه القائمة كما هي:

* `@remotion/transitions`: انتقالات جاهزة بين المشاهد (slide وfade وwipe وغيرها)
* `@remotion/lottie`: تشغّل أي أنيميشن من مكتبة LottieFiles، وفيها آلاف الأيقونات والعناصر المتحركة المجانية
* `@remotion/three`: عناصر ومشاهد ثلاثية الأبعاد بمكتبة Three.js
* `@remotion/google-fonts`: كل خطوط Google، ومنها خطوط عربية مثل Cairo وTajawal وAlmarai
* `@remotion/shapes` و`@remotion/paths`: أشكال ومسارات SVG تتحرك وتنرسم
* `@remotion/noise`: حركات عضوية وخلفيات متموّجة
* `@remotion/animated-emoji`: إيموجي متحركة

ملاحظات عند الاستخدام:
- تُثبَّت بـ `npx remotion add <اسم الحزمة>`، ليبقى إصدارها مطابقاً لإصدار `remotion` في المشروع. تحقّقنا منها في npm في 14 ديسمبر 2026، وإصدارها 4.0.550.
- خط تيمكو العربي هو Cairo، فاستخدمه عبر `@remotion/google-fonts/Cairo`.
