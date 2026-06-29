# Raven Gym — Landing Website

موقع تعريفي لـ Raven Gym، السنبلاوين، الدقهلية.

## هيكل المشروع

```
Raven-Gym/
├── index.html          ← الصفحة الرئيسية
├── css/
│   ├── variables.css   ← CSS variables (ألوان، spacing)
│   ├── global.css      ← Reset + base styles
│   ├── animations.css  ← Intro animation + scroll reveals
│   ├── style.css       ← Component styles
│   └── responsive.css  ← Mobile breakpoints
├── js/
│   ├── animation.js    ← Raven canvas intro animation
│   ├── app.js          ← Language toggle + scroll reveal
│   └── bmi.js          ← BMI calculator
└── assets/
    ├── images/         ← صور الجيم (hero, gallery, coaches...)
    ├── videos/         ← hero.mp4
    └── icons/
```

## الفيتشرز

- **Raven Intro Animation** — غراب يطير بـ canvas ويتحول لجزيئات ذهبية
- **ثنائي اللغة** — عربي (RTL) / English (LTR) بزرار واحد
- **Scroll Reveal** — sections تظهر تدريجياً عند التصفح
- **Pricing** — الباقات الحقيقية (Basic 550 / Plus 1000 / VIP 1800)
- **BMI Calculator** — بنصيحة مخصصة لكل نتيجة
- **Navbar** — يتبعك أثناء التصفح ويغمق عند السكرول
- **Responsive** — يشتغل على موبايل وديسكتوب

## الخطوات الجاية

1. ضع صور الجيم في `assets/images/`
2. ضع فيديو الهيرو في `assets/videos/hero.mp4` وأضف `<video>` tag في Hero section
3. ارفع الفولدر على أي هوست (Netlify, Vercel, cPanel...)
4. ربطه بتطبيق Raven Gym بزرار "تسجيل الدخول"

## تواصل

📞 01036605024  
📍 السنبلاوين، الدقهلية
