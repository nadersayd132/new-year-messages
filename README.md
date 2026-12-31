# New Year Messages

موقع عربي خفيف لاستقبال رسائل السنة الجديدة باستخدام HTML وCSS وJavaScript وSupabase.

## 1) إنشاء مشروع Supabase
1. أنشئ مشروعاً جديداً من https://supabase.com/dashboard
2. افتح SQL Editor.
3. انسخ محتوى `database/schema.sql` بالكامل وشغّله.
4. من Project Settings > API انسخ Project URL و anon/publishable key.
5. ضع القيمتين في `js/config.js`.

> مفتاح anon/publishable مخصص للاستخدام في المتصفح، والحماية تعتمد على RLS. لا تضع service_role key في ملفات الموقع أبداً.

## 2) إعداد حساب الإدارة
1. من Authentication > Providers تأكد أن Email provider مفعّل.
2. من Authentication > Settings عطّل Allow new users to sign up / Enable sign ups.
3. من Authentication > Users أنشئ حساب الإدارة الخاص بك (Invite user أو الطريقة المتاحة في لوحة Supabase)، ثم أكمل إعداد كلمة المرور.
4. استخدم البريد وكلمة المرور في `admin.html`.

ملاحظة أمنية: سياسة القراءة الحالية تسمح لكل مستخدم authenticated بقراءة الرسائل. لذلك لا تنشئ أو تدعُ أي حسابات أخرى، وأبقِ التسجيل العام معطلاً. لو احتجت أكثر من حساب إدارة، نضيف جدول صلاحيات admins ونقصر القراءة عليه.

## 3) اختبار محلي
يمكن فتح `index.html` مباشرة بعد ضبط config، لكن الأفضل تشغيل خادم محلي:
- VS Code: إضافة Live Server ثم Open with Live Server.
- أو Python: `python -m http.server 5500` ثم افتح `http://localhost:5500`.

## 4) النشر على GitHub وVercel
1. أنشئ GitHub repository باسم `new-year-messages`.
2. ارفع الملفات كما هي، ولا ترفع أي مفاتيح سرية.
3. سجّل الدخول إلى https://vercel.com باستخدام GitHub.
4. اختر Add New > Project ثم Import لمستودع المشروع.
5. Framework Preset: Other، وBuild Command وOutput Directory اتركهما فارغين (الموقع static).
6. اضغط Deploy.
7. افتح رابط Vercel واختبر إرسال رسالة، ثم افتح `/admin.html` وسجّل الدخول.

## 5) ملاحظات مهمة
- الرسائل خاصة: الزائر لا يستطيع قراءتها، ولوحة الإدارة تتطلب تسجيل الدخول.
- لا تستخدم service_role key في المتصفح.
- أضف حماية إضافية من السبام/معدل الإرسال قبل مشاركة الرابط على نطاق واسع؛ يمكن لاحقاً إضافة CAPTCHA أو Edge Function مع rate limiting.
- احذف أو عطّل حساب الإدارة إذا فقدت السيطرة عليه، وفعّل MFA لحساب Supabase إن أمكن.
