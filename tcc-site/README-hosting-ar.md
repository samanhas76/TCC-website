# نشر موقع TCC عالميًا (دليل مختصر)

هذا المجلد يحتوي موقعًا ثابتًا (Static Website):
- `index.html` (العربية)
- `index-en.html` (الإنجليزية)
- `styles.css`
- `script.js`
- `assets/`
- `sitemap.xml`
- `robots.txt`

## 1) إعداد المحتوى قبل النشر
1. راجع النصوص والصور في الصفحتين.
2. حدّث بيانات التواصل إذا لزم.
3. استبدل `https://your-domain.com` داخل الملفات التالية بدومينك الحقيقي:
   - `index.html`
   - `index-en.html`
   - `sitemap.xml`
   - `robots.txt`

## 2) نشر عالمي (Cloudflare Pages - موصى به)
1. أنشئ مستودع GitHub وارفع كل ملفات `tcc-site` في الجذر.
2. من Cloudflare Pages:
   - Create project -> Connect Git
   - Build command: فارغ
   - Output directory: `/`
3. انشر المشروع.
4. اربط الدومين المخصص من Custom domains.
5. SSL يتم تفعيله تلقائيًا.

## 3) تفعيل نموذج التواصل (يرسل للبريد مباشرة)
النموذج يستخدم `FormSubmit` على البريد `tcciniraq@gmail.com`.
1. بعد أول إرسال من الموقع، ستصل رسالة تفعيل إلى البريد.
2. افتح رسالة FormSubmit واضغط رابط التفعيل.
3. بعد التفعيل، كل الرسائل الجديدة ستصل مباشرة لصندوق البريد.

## 4) SEO
1. `sitemap.xml` مضاف ويحتوي الصفحتين (AR/EN).
2. `robots.txt` مضاف ويشير إلى Sitemap.
3. أضف الدومين في Google Search Console ثم قدّم رابط Sitemap.

## 5) اختبار سريع قبل النشر
1. افتح `index.html` و`index-en.html` وتأكد من:
   - التبديل بين اللغتين.
   - عمل نموذج التواصل.
   - ظهور رسالة النجاح بعد الإرسال.
   - توافق الصفحة مع الجوال.
