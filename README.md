# Mohamed Khalid Hamdy — Portfolio (React + Firebase)

بورتفوليو شخصي بـ React، والمشاريع بتتعرّض من **Firebase Firestore**، مع أنيميشن هادية عند السكرول وHover على الكروت وصورة شخصية.

## التشغيل في VS Code — 3 خطوات

1. افتح فولدر `mohamed-portfolio-firebase` في VS Code.
2. من التيرمينال:
   ```
   npm install
   ```
3. شغّل:
   ```
   npm run dev
   ```
   وافتح اللينك اللي هيظهر (عادة `http://localhost:5173`).

الموقع هيشتغل على طول بالمشاريع المحلية اللي في `src/data/projects.js` حتى قبل ما توصّل Firebase.

## صورتك الشخصية

حط صورتك في فولدر `public` وسميها بالظبط:

```
public/profile.jpg
```

هتظهر في أول الصفحة على طول. لو مفيش صورة، هيظهر مكانها مربع مكتوب عليه MK.

## توصيل Firebase عشان المشاريع تيجي منه

1. ادخل [Firebase Console](https://console.firebase.google.com) واعمل مشروع جديد.
2. من القائمة اختار **Firestore Database** ثم **Create database** واختار Production mode.
3. اعمل Collection اسمها بالظبط: `projects`
4. كل مشروع = Document فيه الحقول دي:

   | الحقل | النوع | مثال |
   |---|---|---|
   | `order` | number | 1 |
   | `title` | string | Saudi Gold Ingots Store |
   | `category` | string | E-commerce |
   | `description` | string | وصف قصير للمشروع |
   | `tech` | array of strings | React.js, JavaScript |
   | `imageUrl` | string | لينك صورة المشروع أو سيبه فاضي |
   | `liveUrl` | string | لينك الموقع أو سيبه فاضي |
   | `githubUrl` | string | لينك جيتهب أو سيبه فاضي |
   | `featured` | boolean | true أو false |

5. من **Project settings** اعمل Web App (`</>`) وخد بيانات الـ config.
6. انسخ ملف `.env.example` وسمي النسخة `.env` وحط فيه البيانات:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
7. اقفل السيرفر وشغّله تاني (`npm run dev`) عشان يقرأ ملف `.env`.

## قواعد Firestore — مهم

من Firestore ثم **Rules** حط القواعد دي، عشان أي حد يقدر يشوف المشاريع بس محدش يقدر يعدّل عليها غيرك من الكونسول:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{projectId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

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
