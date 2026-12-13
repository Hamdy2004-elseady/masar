# مسار — Masar

منصة خطة طريق على شكل عقد. كل عقدة فيها اللي تتعلمه، الفيديوهات والمسارات، القراءة، اللاب، والشهادة — في مكان واحد، من غير ما تدور في مكان تاني.

A node-based study roadmap. Every node holds what to learn, the videos, the reading, the lab and the certificate — in one place, so you never go hunting.

---

## الفكرة | The idea

خطة التعلّم العادية بتبقى قايمة روابط، والروابط بتتنسى. مسار بيعمل حاجتين مختلفين:

1. **العقدة هي وحدة الشغل.** كل عقدة مقفولة على نفسها: مصدر، لاب، وشهادة. تقدر تفتحها وتشتغل عليها من غير ما تقرا الصفحة كلها.
2. **الترتيب مش مزاجي.** ترتيب العقد مبني على تحليل ٥١ إعلان وظيفة junior حقيقي في مصر (NOC وSOC وIT support): كل عقدة مكتوب عليها ظهرت في كام إعلان. اللي بيظهر أكتر بيجي الأول.

A normal study plan is a list of links, and links get forgotten. Masar does two different things:

1. **The node is the unit of work.** Each node stands alone: resource, lab, certificate. Open it and work.
2. **The order is evidence, not taste.** Node order comes from an analysis of 51 real junior job ads in Egypt (NOC, SOC, IT support). Each node shows how many of those ads asked for it. The most requested comes first.

---

## المميزات | What it does

- **خريطة العقد** — كل عقدة بحالتها: مبدأتش / شغال / خلصت، وشريط تقدم لكل واحدة.
- **صفحة لكل عقدة** (`#/node/<id>`) — اللي تتعلمه، فيديوهات ومسارات، قراءة، اللابات، الشهادة (مجاني مقابل بفلوس)، وشيك ليست.
- **اللابات** — لابات خارجية مجانية متأكد منها، ولابات مكتوبة جوه المشروع (خطوات + إيه اللي تبص عليه + إيه اللي تكتبه) للعقد اللي ملهاش لاب مجاني كويس.
- **اختبار لكل عقدة** — أسئلة على محتوى العقدة، والعقدة ما بتتحسبش «خلصت» غير لما تعدّي الاختبار، مش لما تعلم على مربع.
- **عرض أسبوعي** — آخر ٧ أيام، الـ streak، وإيه اللي جاي بعد كده.
- **محرر محتوى** (`#/admin`) — تضيف عقدة كاملة (عنوان، مصادر، شيك ليست) من المتصفح، وتصدّرها JSON تحطها في `data.js`.
- **التقدم محفوظ** — كل بند بيتحفظ في المتصفح، والموقع بيفتكر مكانك لما ترجع.
- **سجل تشغيل** — بانل تيرمنال بيسجل آخر اللي عملته.
- **حسابات ومزامنة (اختياري)** — تقدر تسجل دخول وتخلي نفس التقدم معاك على الموبايل واللابتوب. من غير حساب كل حاجة شغالة زي ما هي.
- **عربي/إنجليزي** — زرار تبديل، والاتجاه بيتقلب لوحده (RTL/LTR).

- **The node map** — each node with its status (not started / in progress / done) and a progress bar.
- **A page per node** (`#/node/<id>`) — what to learn, videos and courses, reading, labs, certificate (free vs paid), and a checklist.
- **Labs** — verified free external labs, plus labs written in this repo (steps, what to observe, what to write up) for topics without a good free lab.
- **A quiz per node** — questions on the node's content, and a node only counts as done when the quiz is passed, not when a box is ticked.
- **A weekly view** — the last 7 days, the streak, and what to pick up next.
- **A content editor** (`#/admin`) — add a whole node (title, resources, checklist) from the browser and export it as JSON for `data.js`.
- **Progress persists** — every item is saved in the browser and the site remembers where you were.
- **Run log** — a small terminal panel with recent activity.
- **Accounts and sync (optional)** — sign in and keep the same progress on your phone and your laptop. With no account everything works as it is.
- **Arabic / English** — one toggle, and the layout direction flips with it.

---

## التقنيات | Tech

HTML وCSS وJavaScript عادي. مفيش فريمورك، مفيش build step، مفيش مكتبات خارجية، ومفيش أي أصل (asset) من طرف تالت.

Plain HTML, CSS and JavaScript. No framework, no build step, no third-party libraries and no third-party assets. That keeps it fast, easy to read, and free to host anywhere static.

---

## الهيكل | Project structure

```
masar/
├── index.html      الصفحة الأم — الهيكل بس، مفيش محتوى مكتوب جواها
├── styles.css      كل التنسيقات: الألوان، الشبكة، العقد، الوضع الليلي
├── data.js         المحتوى كله: العقد، المصادر، اللابات، الشهادات، الاختبارات، الشيك ليست
├── progress.js     التقدم: وحدة صغيرة واحدة — localStorage، ومزامنة اختيارية
├── account.js      الحساب: زرار الدخول ونافذة التسجيل
├── account.css     تنسيقات زرار الحساب والنافذة
├── supabase-config.js  رابط مشروع Supabase والمفتاح العام (فاضي = من غير مزامنة)
├── supabase/schema.sql جدول التقدم وسياسات Row Level Security
├── app.js          الراوتر والرندر: بيقرا data.js ويكتب الصفحات
└── README.md
```

**ليه التقسيم ده؟** عشان الترقيات تبقى إضافة، مش إعادة كتابة:

- تضيف عقدة؟ تعدّل `data.js` بس.
- تضيف لاب؟ تضيفه في `labs` جوه العقدة.
- تضيف سؤال للاختبار؟ تضيفه في `quizzes` جوه `data.js`.
- تنقل التقدم لسيرفر؟ تعيد كتابة `progress.js` بس — مفيش سطر في `app.js` بيتغير.

**Why this split?** So upgrades are additions, not rewrites: content is data, progress is one module, and the app is just routing and rendering.

---

## إزاي تشغّله | Run it

الموقع ملفات ثابتة، فمفيش أي تثبيت:

1. نزّل المشروع أو اعمل clone.
2. افتح `index.html` في المتصفح.

محتاج سيرفر محلي؟ من فولدر المشروع:

```bash
python3 -m http.server 8000
# بعدها افتح http://localhost:8000
```

الموقع منشور على GitHub Pages، فمفيش حاجة تتثبت عشان تشوفه.

No install needed: it is static files. Open `index.html`, or serve the folder with `python3 -m http.server 8000`.

---

## التقدم بيتحفظ فين | How progress is stored

كل بند في الشيك ليست له مفتاح `<node-id>-<index>` (مثال: `itsm-2`). الوحدة `progress.js` بتكتبهم في `localStorage` تحت المفتاح `masar.progress.v1` بالشكل ده:

```json
{ "items": { "itsm-0": "2026-12-13T15:20:00.000Z", "itsm-2": "2026-12-13T15:26:00.000Z" }, "quiz": { "itsm": { "passed": true, "score": 2 } } }
```

كل حاجة تانية في الموقع بتتكلم مع الوحدة دي بس، من خلال الدوال دي: `get` و`set` و`count` و`quiz` و`passQuiz` و`isDone` و`summary` و`week` و`clear` و`log`/`logLine`.

من غير حساب، التقدم محفوظ في المتصفح ده بس. لو سجلت دخول، نفس الحالة بتتنسخ على صفك في Supabase، فبتلاقيها على أي جهاز — التفاصيل تحت.

Each checklist item has the key `<node-id>-<index>` (e.g. `itsm-2`). `progress.js` stores them in `localStorage` under `masar.progress.v1`. The rest of the app only talks to that module, through `get`, `set`, `count`, `quiz`, `passQuiz`, `isDone`, `summary`, `week`, `clear` and `log`/`logLine`. With no account, progress is per-browser. After signing in, the same state is mirrored to your own row in Supabase, so it follows you between devices — see below.

---

## الحسابات والمزامنة | Accounts and sync

المزامنة اختيارية بالكامل، والموقع شغال من غيرها. لو حبيت تشيلها خالص، سيب `supabase-config.js` فاضي (`url: ''`) وخلاص: مفيش أي طلب شبكة، والتقدم يفضل في المتصفح.

اللي بيحصل لما تسجل دخول: التقدم اللي في المتصفح بيتوحد مع اللي على السيرفر (أي بند متعلم عليه بيفضل متعلم، والاختبار اللي عدى بيفضل عدي)، وبعدها أي تعليم جديد بيتبعت في الخلفية. تسجيل الخروج مش بيمسح حاجة.

**إعداد نسختك:** اعمل مشروع مجاني على Supabase، شغّل `supabase/schema.sql` من SQL Editor، وبعدها حط رابط المشروع والمفتاح العام (publishable / anon) في `supabase-config.js`. الجدول `progress` عليه Row Level Security: كل مستخدم بيقرا ويكتب صفه هو بس، والزوار من غير حساب مالهمش أي وصول للجدول. المفتاح السري (secret / service_role) مش بيتحط في المتصفح أبدًا.

Sync is entirely optional and the site works without it. To remove it, leave `supabase-config.js` empty (`url: ''`): no network calls at all, and progress stays in the browser.

On sign-in the local progress is merged with the server copy (anything ticked stays ticked, a passed quiz stays passed), and later ticks are pushed in the background. Signing out deletes nothing.

**Setting up your own copy:** create a free Supabase project, run `supabase/schema.sql` in its SQL editor, then put the project URL and the publishable (anon) key in `supabase-config.js`. The `progress` table has row level security, so a user can only read and write their own row, and anonymous visitors have no access to the table at all. The secret (service_role) key never goes in the browser.

---

## إضافة عقدة جديدة | Adding a node

افتح `data.js` وضيف كائن جديد في `MASAR.stages`:

```js
{
  id: 'wifi',              // يستخدم في الرابط #/node/wifi
  n: 9,                    // رقم العقدة في الخريطة
  title: { ar: '…', en: '…' },
  gap:   { ar: 'في ٤ إعلانات من ٥١', en: 'in 4 of 51 ads' },
  learn: { ar: '…', en: '…' },
  videos:  [{ text: '…', href: 'https://…', note: { ar: '…', en: '…' } }],
  reading: [{ text: '…', href: 'https://…', note: { ar: '…', en: '…' } }],
  labs: [{
    kind: 'own',           // own = مكتوب هنا، external = رابط بره
    title: { ar: '…', en: '…' },
    goal:  { ar: '…', en: '…' },
    steps: [{ ar: '…', en: '…' }],
    observe: { ar: '…', en: '…' },
    writeup: { ar: '…', en: '…' }
  }],
  cert: { free: [{ ar: '…', en: '…' }], paid: [{ ar: '…', en: '…' }] },
  checks: [{ ar: '…', en: '…' }]
}
```

والاختبار بيتضاف في `MASAR.quizzes` تحت نفس الـ`id`. كل نص لازم يكون بالشكل `{ ar, en }`. مفيش أي كود بيتغير لما تضيف عقدة: الخريطة وصفحة العقدة والشيك ليست بيتولّدوا من الداتا.

Every text field is `{ ar, en }`, and a quiz goes in `MASAR.quizzes` under the same `id`. Adding a node changes no code: the map, the node page and the checklist are all generated from the data.

---

## اللي جاي | What's next

1. **حسابات ومزامنة التقدم** — موجودة (Supabase، طبقة مجانية)، والتغيير كله كان في `progress.js` وملف إعداد صغير. اللي ناقص: استرجاع كلمة السر من جوه الموقع، وحذف الحساب من الإعدادات.
2. **محرر المحتوى** — موجود وشغال من `#/admin`. الحد الحالي: العقدة اللي تضيفها بتتحفظ في المتصفح ده، ولسه محتاج تنسخ الـJSON وتحطه في `data.js` بنفسك.
3. **الاختبارات** — موجودة، وفيه سؤالين لكل عقدة. اللي ناقص إن بنك الأسئلة يبقى أكبر، ودرجة النجاح تتظبط لكل عقدة لوحدها.
4. **العرض الأسبوعي** — موجود: آخر ٧ أيام والـstreak واللي بعده. اللي ناقص إن التاريخ يبقى أطول من أسبوع (شهر أو ترم).

1. **Accounts and progress sync** — built on Supabase (free tier); the change stayed inside `progress.js` plus one small config file. What is missing: password reset from inside the app, and account deletion from settings.
2. **The content editor** — built, at `#/admin`. Current limit: a node you add is saved in this browser, and you still copy its JSON into `data.js` yourself.
3. **Quizzes** — built, with two questions per node. What is missing is a bigger question bank, and a per-node pass mark.
4. **The weekly view** — built: the last 7 days, the streak and what is next. What is missing is a history longer than a week (a month, or a term).

---

## نطاق المحتوى | Content scope

- المصادر والشهادات والأسعار اتأكدت منها في ١٣ ديسمبر ٢٠٢٦. الشهادات المجانية مكتوب عليها **مجاني**، والمدفوعة مكتوب عليها **بفلوس** ومش مطلوبة عشان تمشي في الخطة.
- العينة اللي اتبنى عليها الترتيب: ٥١ إعلان junior من LinkedIn مصر في يوم واحد. ده مش السوق كله، بس ده اللي متقاس.
- مفيش أي بيانات شخصية على الموقع: مفيش تليفون، ولا عنوان، ولا درجات، ولا تقديمات وظايف.

- Resources, certificates and prices were checked on 13 Dec 2026. Free ones are marked **free**; paid ones are marked **paid** and are not needed to follow the path.
- The order comes from 51 junior ads on LinkedIn Egypt on one day. That is a sample, not the whole market.
- No personal data on the site: no phone, no address, no grades, no job applications.
