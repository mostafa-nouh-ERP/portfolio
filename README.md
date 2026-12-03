# Mostafa Nouh — Portfolio site

صفحة واحدة (one page) بتصميم غامق، فيها:
شاشة تحميل، شريط تنقل زجاجي، هيرو بعنوان متدرج وكتابة متحركة، بادج هوية 3D معلّق بيتحرك وبينسحب بالماوس، قسم About، كروت أرقام، تبويبات (Projects / Certificates / Achievements)، فورم تواصل، وفوتر.

## الملفات

- `index.html` — كل محتوى الصفحة
- `style.css` — كل التصميم
- `script.js` — التحميل، النجوم، الكتابة المتحركة، البادج 3D، التبويبات، الفورم
- `assets/avatar.jpg` — صورتك في البادج
- `assets/portrait.jpg` — صورتك في قسم About
- `assets/naseej-production.jpg` — سكرين شوت من حساب الديمو بتاع نسيج (بيانات تجريبية، مفيش أسماء ولا أرقام حقيقية)

مفيش أي مكتبات ولا Bootstrap ولا إنترنت مطلوب غير خط Google Fonts (ولو مفيش نت، الخط بيرجع لخط النظام).

## تشغيله على جهازك

افتح `index.html` بدبل كليك. خلاص.

## تغيير البيانات

- **الاسم أو اللقب**: في `index.html` دوّر على `Mostafa Nouh` و `Front-End Developer`.
- **صورة البادج**: بدّل `assets/avatar.jpg` (مربعة أفضل).
- **صورة About**: بدّل `assets/portrait.jpg` (نسبة 4:5).
- **صورة نسيج**: بدّل `assets/naseej-production.jpg` بأي سكرين شوت تاني من حساب الديمو (بلاش أي بيانات مصنع حقيقي).
- **صورة الشهادة**: حط الصورة في `assets/certificate.jpg`، وفي قسم Certificates بدّل البلوك `<div class="cert-doc">...</div>` بـ `<img class="work-shot" src="assets/certificate.jpg" alt="Route Academy certificate">`.
- **لينكدإن**: اللينك https://www.linkedin.com/in/mostafa-nooh محطوط في الكارت وفي أيقونات الهيرو والفوتر. لو غيّرته، دوّر على `mostafa-nooh` في `index.html`.
- **التليفون / واتساب**: الرقم `01098031958` في كرتين في قسم Contact: كارت Phone بيفتح الاتصال (`tel:+201098031958`) وكارت WhatsApp بيفتح الشات (`https://wa.me/201098031958`). لو غيّرت الرقم، غيّره في الاتنين.
- **الإيميل**: الإيميل الأساسي `mostafanooh75@gmail.com` (الفورم وأيقونات الإيميل بيبعتوا عليه). وفيه كارت تاني بالإيميل `mostafanouh905@gmail.com`. لو عايز تشيل التاني، امسح الكارت بتاعه من `index.html`، ولو عايز تغيّر إيميل الفورم عدّل `mailto:` في `script.js`.
- **المهارات (Skills)**: قسم `id="skills"` فيه 4 كروت (Core web / Styling & UI / React & ecosystem / Tools & practice). عدّل الـ tags اللي جواه، وعدّل رقم `data-count="17"` في كارت Technologies لو زوّدت أو قلّلت.
- **المشاريع**: في قسم `panel is-active` تحت `data-panel="projects"` كل مشروع `<article>` — انسخه وعدّل النصوص والـ tags.
- **الأرقام في كروت الإحصاء**: `data-count="2"` و `data-count="1"` و `data-count="6"`.
- **نص الفورم**: بيبعت رسالة على الإيميل اللي في `script.js` (دوّر على `mailto:`).

## نشره على لينك حقيقي

أي واحد من دول مجاني وبيدي لينك:

1. **GitHub Pages**: اعمل ريبو جديد، ارفع الملفات، Settings ← Pages ← Deploy from branch ← main.
2. **Cloudflare Pages**: نفس حسابك، Pages ← Create project ← Upload assets، وارفع الفولدر.
3. **Netlify Drop**: اسحب الفولدر على app.netlify.com/drop.

بعد ما يبقى ليه لينك، عدّل `og:image` في أول `index.html` وحط اللينك الكامل للصورة.

## ملاحظات

- البادج 3D معمول بـ CSS 3D + حركة فيزيائية بسيطة في `script.js` (مش مكتبة three.js)، فبيشتغل بسرعة على الموبايل. تقدر تسحبه بالماوس أو بالإصبع.
- الشاشة اللي بتظهر أول مرة (`loader`) بتختفي لوحدها في أقل من ثانية.
- لو عايز تقفل الحركات: `prefers-reduced-motion` مدعوم.
