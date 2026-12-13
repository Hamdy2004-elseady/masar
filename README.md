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
- **التقدم محفوظ** — كل بند بيتحفظ في المتصفح، والموقع بيفتكر مكانك لما ترجع.
- **سجل تشغيل** — بانل تيرمنال بيسجل آخر اللي عملته.
- **عربي/إنجليزي** — زرار تبديل، والاتجاه بيتقلب لوحده (RTL/LTR).

- **The node map** — each node with its status (not started / in progress / done) and a progress bar.
- **A page per node** (`#/node/<id>`) — what to learn, videos and courses, reading, labs, certificate (free vs paid), and a checklist.
- **Labs** — verified free external labs, plus labs written in this repo (steps, what to observe, what to write up) for topics without a good free lab.
- **Progress persists** — every item is saved in the browser and the site remembers where you were.
- **Run log** — a small terminal panel with recent activity.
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
├── data.js         المحتوى كله: العقد، المصادر، اللابات، الشهادات، الشيك ليست
├── progress.js     التقدم: وحدة صغيرة واحدة، بتتكلم مع localStorage بس
├── app.js          الراوتر والرندر: بيقرا data.js ويكتب الصفحات
└── README.md
```

**ليه التقسيم ده؟** عشان الترقيات تبقى إضافة، مش إعادة كتابة:

- تضيف عقدة؟ تعدّل `data.js` بس.
- تضيف لاب؟ تضيفه في `labs` جوه العقدة.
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
{ "items": { "itsm-0": true, "itsm-2": true }, "savedAt": "2026-12-13T15:20:00.000Z" }
```

كل حاجة تانية في الموقع بتتكلم مع الوحدة دي بس، من خلال خمس دوال: `get` و`set` و`count` و`summary` و`clear`.

نتيجة مهمة: التقدم محفوظ في المتصفح ده بس. لو فتحت الموقع من جهاز تاني، بيبدأ من الصفر — وده أول حاجة في خطة الترقية تحت.

Each checklist item has the key `<node-id>-<index>` (e.g. `itsm-2`). `progress.js` stores them in `localStorage` under `masar.progress.v1`. The rest of the app only talks to that module through five functions: `get`, `set`, `count`, `summary`, `clear`. Because of that, progress is per-browser today, and moving it to a backend is one file's work.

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

كل نص لازم يكون بالشكل `{ ar, en }`. مفيش أي كود بيتغير لما تضيف عقدة: الخريطة وصفحة العقدة والشيك ليست بيتولّدوا من الداتا.

Every text field is `{ ar, en }`. Adding a node changes no code: the map, the node page and the checklist are all generated from the data.

---

## اللي جاي | Planned work (in order of value)

1. **حسابات ومزامنة التقدم** — تسجيل دخول، والتقدم يمشي معاك على أي جهاز. الخطة: Supabase (طبقة مجانية) أو أي backend بسيط. التغيير محصور في `progress.js`.
2. **محرر محتوى** — شاشة إدارة تضيف أو تعدّل عقدة ومصادرها ولابها من غير ما تلمس كود.
3. **اختبار لكل عقدة** — أسئلة بتتولّد من محتوى العقدة، و"خلصت" تبقى معناها إنك عدّيت الاختبار، مش إنك علّمت على مربع.
4. **عرض أسبوعي** — إيه اللي ذاكرته الأسبوع ده، الـ streak، وإيه اللي جاي.

1. **Accounts and progress sync** — sign in and keep progress across devices (Supabase free tier or a small API). Contained to `progress.js`.
2. **Authoring view** — add or edit a node, its links and its lab from the UI, without touching code.
3. **A quiz per node** — questions generated from the node's content, so "done" means passing something, not ticking a box.
4. **A weekly view** — what was studied this week, the streak, and what is next.

---

## نطاق المحتوى | Content scope

- المصادر والشهادات والأسعار اتأكدت منها في ١٣ ديسمبر ٢٠٢٦. الشهادات المجانية مكتوب عليها **مجاني**، والمدفوعة مكتوب عليها **بفلوس** ومش مطلوبة عشان تمشي في الخطة.
- العينة اللي اتبنى عليها الترتيب: ٥١ إعلان junior من LinkedIn مصر في يوم واحد. ده مش السوق كله، بس ده اللي متقاس.
- مفيش أي بيانات شخصية على الموقع: مفيش تليفون، ولا عنوان، ولا درجات، ولا تقديمات وظايف.

- Resources, certificates and prices were checked on 13 Dec 2026. Free ones are marked **free**; paid ones are marked **paid** and are not needed to follow the path.
- The order comes from 51 junior ads on LinkedIn Egypt on one day. That is a sample, not the whole market.
- No personal data on the site: no phone, no address, no grades, no job applications.
