 Mohamed Khalid Hamdy — Portfolio (React )


## التشغيل في VS Code — 3 خطوات

1. افتح فولدر `mohamed-portfolio` في VS Code.
2. من التيرمينال:
   ```
   npm install
   ```
3. شغّل:
   ```
   npm run dev
## تقسيمة الفايلات وفين تعدّل إيه؟

```
src/
├── App.jsx              # بيجمع الأقسام كلها
├── components/          # Header, Footer, ProjectCard, SectionTitle
├── sections/            # Hero, About, Projects, Skills, Certificates, Languages, Contact
├── data/
│   ├── profile.js       # بياناتك والمهارات واللغات والشهادات — عدّل هنا
│   └── projects.js      # المشاريع المحلية الاحتياطية
├── services/            # توصيل Firebase وجلب المشاريع من Firestore
├── hooks/useReveal.js   # أنيميشن الظهور عند السكرول
└── styles/index.css     # التصميم كله — الألوان في أول الملف في :root
```

- **بياناتك واللغات والشهادات:** `src/data/profile.js`
- **صورتك:** `public/profile.jpg`
- **صور المشاريع:** حط لينك الصورة في حقل `imageUrl` في Firestore، أو حط الصورة في `public` واكتب اسمها كده `/gold-store.jpg`

## النشر

```
npm run build
```

والمجلد الناتج `dist/` يترفع على Cloudflare Pages أو Vercel أو Firebase Hosting مجانًا.
