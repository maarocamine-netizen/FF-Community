# مشروع FF Community

## نظرة عامة
هذا المشروع هو واجهة مستخدم تطبيق ويب من نوع صفحة هبوط (Landing Page) عربية موجهة لمجتمع تنافسي يُدعى "FF Community Hub".
تعتمد البنية على React + TypeScript و Vite، مع واجهة مستخدم مصممة باستخدام Tailwind CSS ومجموعة مكونات Radix UI و shadcn.

## المميز في المشروع
- تصميم RTL كامل باللغة العربية.
- مظهر داكن مع هوية بصرية ذهبية ومرئية فاخرة.
- قائمة تنقل ثابتة مع تأثير شفاف متدرج عند التمرير.
- قائمة تنقّل متجاوبة للهواتف المحمولة.
- قسم بطاقات ومؤشرات وأزرار دعوة للإجراء.
- استخدام تأثيرات CSS مخصصة مثل التوهج، التحويم، والحركة الطائرة.
- بنية مُهيأة للعمل مع مسارات استيراد `@` إلى `src`.

## هيكلية المشروع
### ملفات جذرية
- `package.json`: إعداد الحزم والأوامر.
- `vite.config.ts`: إعداد Vite، يتضمن `@vitejs/plugin-react` و alias لـ `@`.
- `tailwind.config.js`: تكوين Tailwind، ألوان مخصصة، خطوط، ظلال، رسوم متحركة.
- `postcss.config.js`: إعداد postcss.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`: إعداد TypeScript.
- `index.html`: نقطة دخول التطبيق.
- `README.md`: وصف template React + Vite.

### مجلد `src`
- `src/main.tsx`: نقطة دخول React، يقوم بإنشاء الجذر وعرض `App`.
- `src/App.tsx`: المكون الرئيسي للتطبيق، يحتوي على واجهة الصفحة الرئيسية الكاملة.
- `src/index.css`: أنماط global للتحكم في اتجاه الصفحة، الألوان، والخطوط.
- `src/App.css`: أنماط خاصة بالتطبيق.
- `src/components/ui/`: مكتبة مكونات واجهة المستخدم المتكاملة، مثل `button`, `card`, `accordion`, `dialog`, `dropdown-menu`, `table`, `tooltip`, وغيرها.
- `src/hooks/use-mobile.ts`: يحتوي على هوك مخصص لمراقبة الجهاز المحمول (لم يتم قراءة محتواه بالتفصيل لكن موجود ضمن البنية).
- `src/lib/utils.ts`: أدوات مساعدة عامة.

### مجلد `public`
- `public/images/`: صور الخلفيات والأفاتارات المستخدمة في الواجهة.

## التقنيات والحزم الرئيسية
### تبعيات الإنتاج
- React 19
- React DOM 19
- Vite
- TypeScript
- Tailwind CSS
- Radix UI (`@radix-ui/react-*`)
- shadcn/ui عبر مكونات `src/components/ui`
- `lucide-react` للأيقونات
- `react-hook-form` و `@hookform/resolvers`
- `date-fns`
- `recharts`
- `sonner` للإشعارات
- `next-themes` للثيمات
- `vaul` للتخزين المحلي أو الحالة الآمنة
- `zod` للتحقق من البُنى

### تبعيات التطوير
- ESLint (`@eslint/js`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- TypeScript وأنواعه
- Vite plugin React
- PostCSS و Autoprefixer
- Tailwind CSS Animate
- `kimi-plugin-inspect-react`

## إعداد التشغيل والبناء
### تثبيت الحزم
```bash
npm install
```

### تطوير محلي
```bash
npm run dev
```

### بناء الإنتاج
```bash
npm run build
```

### معاينة البناء
```bash
npm run preview
```

### فحص الكود
```bash
npm run lint
```

## ملاحظات فنية
- `App.tsx` يعتمد على التعامل المباشر مع `window.scrollY` و `scrollIntoView` لتمرير الصفحة، وهو مناسب لصفحة هبوط بسيطة.
- هناك دعم كامل للعرض المتجاوب باستخدام CSS وTailwind، مع قائمة موبايل وكنترولات زر.
- يوجد اتجاه `rtl` مفعل صراحةً في `App.tsx` و`index.css`، لذا التصميم مهيأ للعربية.
- التكوين في `tailwind.config.js` يضيف ألوان ذهبية مخصصة وُحدات متقدمة للحركة والتوهج.
- لا يوجد نظام توجيه (Router) أو واجهة خلفية على مستوى المشروع الحالي؛ التطبيق عبارة عن واجهة أمامية ثابتة.

## توصيات لتحسين المشروع
- إضافة ملفات وثائق إضافية لمكونات `src/components/ui` إن كانت مُستخدمة داخل التطبيق.
- توحيد موقع الهوية والتسمية: اسم المشروع في `package.json` لا يزال `my-app` بينما الواجهة تعرض `FF Community Hub`.
- إضافة صفحة `About` أو `Features` ديناميكية لتوسيع المشروع إلى نُسخة MVP حقيقية.
- فحص دعم المتصفحات القديمة إن كان مطلوبًا، خاصة مع `Vite` وTailwind.

## خلاصة
المشروع هو قالب واجهة استخدام عربي حديث يعتمد على React وVite وTailwind. البنية قوية وجاهزة للتوسيع، خاصة مع المكتبات المعدة للواجهات التفاعلية و`Radix UI`، ويمكن تحويلها بسهولة إلى موقع تسويقي أو لوحة معلومات خفيفة.
