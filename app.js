/* ==========================================================================
   Masar — application
   --------------------------------------------------------------------------
   Vanilla JavaScript, no build step, no dependencies.

   Routes (hash based, so it works on any static host):
     #/                the map: the orbital view, the node panel, the log
     #/week            the last seven days and what to pick up next
     #/have            what the visitor already has in motion
     #/skip            what the ads say does not move the needle
     #/node/<id>       one node: what to learn, videos, reading, labs, cert
     #/admin           the content editor

   Progress lives in localStorage under "masar.progress.v1" as
   { "itsm-0": true, ... } — one key per checklist item, built from the node
   id and the item index.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.MASAR;
  var PROG = window.MasarProgress;
  var MAP = window.MasarMap;
  var GKEY = 'masar.lang';

  /* ------------------------------------------------------------------ text */

  var UI = {
    ar: {
      brand: 'مسار',
      tagline: 'خطة طريق للتعلّم',
      h1: 'من هنا لأول شغل <span class="nw"><span class="hl">NOC</span> أو <span class="hl">SOC</span></span>',
      lede: 'كل عقدة فيها اللي تتعلمه، الفيديوهات، القراءة، اللاب، والشهادة. الترتيب مبني على ٥١ إعلان junior حقيقي في مصر. علّم على اللي خلصته، والتقدم بيفضل محفوظ.',
      kick: '// الخريطة',
      mapTitle: 'مسار التعلّم',
      navMap: 'الخريطة',
      navWeek: 'الأسبوع',
      navHave: 'اللي انت فيه',
      navSkip: 'متضيعش وقتك',
      navEditor: 'المحرر',
      navAccount: 'الحساب',
      lgDone: 'خلصت',
      lgPart: 'شغال',
      lgLock: 'مقفولة',
      lgSoon: 'قريبًا',
      stDone: 'خلصت',
      stPart: 'شغال',
      stLock: 'مقفولة',
      stSoon: 'قريبًا',
      stNone: 'لسه مبدأتش',
      overall: 'التقدم الكلي',
      map: 'الخريطة',
      mapHint: 'دوس على أي عقدة تفتح صفحتها.',
      haveH: 'اللي انت فيه بالفعل',
      haveP: 'الحاجات دي مش محتاجة تبدأها من جديد. دي حالتها النهاردة.',
      skipH: 'متضيعش وقتك فيهم',
      skipP: 'كانت في الخطة القديمة، والإعلانات بتقول إنها مش بتفرق.',
      logH: 'سجل التشغيل',
      notStarted: 'مبدأتش',
      inProgress: 'شغال',
      done: 'خلصت',
      learn: 'اللي تتعلمه',
      videos: 'فيديوهات ومسارات',
      reading: 'قراءة ومصادر',
      labs: 'اللابات',
      cert: 'الشهادة',
      free: 'مجاني',
      paid: 'بفلوس',
      ownLab: 'لاب بنكتبه',
      extLab: 'لاب خارجي',
      goal: 'الهدف',
      steps: 'الخطوات',
      observe: 'بص على إيه',
      writeup: 'تكتب إيه',
      nodeSteps: 'خطوات العقدة',
      back: 'رجوع للخريطة',
      prev: 'العقدة السابقة',
      nextNode: 'العقدة التالية',
      none: 'مفيش حاجة هنا لسه — دي هتتضاف في التحديث الجاي.',
      footA: 'المصادر والشهادات والأسعار اتأكدت منها ١٣ ديسمبر ٢٠٢٦. مفيش بيانات شخصية على الموقع.',
      footB: 'التقدم محفوظ — وبيتزامن على أجهزتك لو سجلت دخول',
      reset: 'مسح التقدم',
      saved: 'محفوظ',
      of: 'من',
      quiz: 'الاختبار',
      quizHint: 'لازم تعدّي الاختبار عشان العقدة تتحسب خلصت.',
      quizCheck: 'تحقق من الإجابات',
      quizPassed: 'عدّيت الاختبار ✓',
      quizFailed: 'فيه إجابات غلط. بص على التفسير وجرب تاني.',
      quizScore: 'النتيجة',
      why: 'ليه',
      week: 'الأسبوع',
      streak: 'أيام متتالية',
      thisWeek: 'الشغل الأسبوع ده',
      next: 'اللي بعده',
      nothingNext: 'كل حاجة خلصت. راجع التذاكر.',
      admin: 'إضافة عقدة',
      adminH: 'محرر المحتوى',
      adminP: 'ضيف عقدة من غير ما تلمس كود. بتتحفظ في المتصفح ده، وتقدر تنسخها كـ JSON وتحطها في data.js.',
      aId: 'المعرّف (حروف إنجليزي وأرقام و-)',
      aTitleAr: 'العنوان بالعربي',
      aTitleEn: 'Title in English',
      aGapAr: 'سطر الفجوة بالعربي',
      aGapEn: 'Gap line in English',
      aLearnAr: 'اللي تتعلمه بالعربي',
      aLearnEn: 'What to learn in English',
      aLink: 'رابط مصدر (اختياري)',
      aChecks: 'خطوات الشيك ليست (كل خطوة في سطر)',
      aSave: 'احفظ العقدة',
      aSaved: 'اتحفظت',
      aExport: 'انسخ ده في data.js',
      aClear: 'امسح العقد المضافة',
      aOpen: 'المحرر',
      close: 'اقفل',
      passed: 'بنود خلصت',
      labsCount: 'لاب',
      quizState: 'الاختبار',
      quizNo: 'مفيش',
      quizPending: 'لسه',
      quizDone: 'عدّيت',
      reward: 'بيفتح بعدها',
      rewardEnd: 'آخر عقدة في المسار',
      openNode: 'افتح العقدة',
      lockedOpen: 'افتح العقدة السابقة الأول',
      lockedWhy: 'مقفولة لحد ما تخلص',
      openAnyway: 'افتح العقدة على أي حال',
      items: 'بنود',
      termLog: '// سجل العقدة',
      termIdle: 'اختار عقدة من الخريطة.',
      tCmd: 'inspect',
      tEntryNone: 'مفيش حاجة مطلوبة قبلها',
      tEntryAfter: 'العقدة اللي قبلها خلصت',
      tEntryLock: 'مستنية اللي قبلها تخلص',
      tStatus: 'بنود متعلمة',
      tNext: 'بعد كده',
      tUnlock: 'بيفتح',
      tQuiz: 'الاختبار',
      tQuizLine: 'سؤالين · العقدة بتتحسب خلصت بعد الاختبار',
      tQuizDone: 'الاختبار عدّى',
      tDone: 'العقدة خلصت',
      tAllDone: 'المسار كله خلص',
      special: 'تخصصات',
      specialSub: 'بعد المسار الأساسي',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      zoomFit: 'المسار كله',
      level: 'المستوى',
      lvl0: 'مبتدئ',
      lvl1: 'متعلم',
      lvl2: 'شغال على أدوات',
      lvl3: 'محلل',
      lvl4: 'جاهز للمقابلة',
      nextLevel: 'التالي',
      pts: 'بند'
    },
    en: {
      brand: 'Masar',
      tagline: 'a study roadmap',
      h1: 'From zero to a <span class="hl">NOC</span> or <span class="hl">SOC</span> job',
      lede: 'Every node carries what to learn, the videos, the reading, the lab and the certificate. The order comes from 51 real junior job ads in Egypt. Tick what you finish; progress is saved.',
      kick: '// roadmap',
      mapTitle: 'The learning path',
      navMap: 'Map',
      navWeek: 'This week',
      navHave: 'In progress',
      navSkip: 'Skip these',
      navEditor: 'Editor',
      navAccount: 'Account',
      lgDone: 'Completed',
      lgPart: 'In progress',
      lgLock: 'Locked',
      lgSoon: 'Coming soon',
      stDone: 'Completed',
      stPart: 'In progress',
      stLock: 'Locked',
      stSoon: 'Coming soon',
      stNone: 'Not started',
      overall: 'Overall progress',
      map: 'The map',
      mapHint: 'Tap any node to open it.',
      haveH: 'Already in progress',
      haveP: 'No need to restart these. Here is where each one stands.',
      skipH: 'Do not spend time on these',
      skipP: 'They were on the old plan. The ads say they do not move the needle.',
      logH: 'Run log',
      notStarted: 'not started',
      inProgress: 'in progress',
      done: 'done',
      learn: 'What to learn',
      videos: 'Videos and courses',
      reading: 'Reading',
      labs: 'Labs',
      cert: 'Certificate',
      free: 'free',
      paid: 'paid',
      ownLab: 'our own lab',
      extLab: 'external lab',
      goal: 'Goal',
      steps: 'Steps',
      observe: 'What to watch',
      writeup: 'What to write up',
      nodeSteps: 'Node checklist',
      back: 'Back to the map',
      prev: 'Previous node',
      nextNode: 'Next node',
      none: 'Nothing here yet — this lands in the next update.',
      footA: 'Resources, certificates and prices checked 13 Dec 2026. No personal data on this site.',
      footB: 'progress is saved — synced across your devices when you sign in',
      reset: 'reset progress',
      saved: 'saved',
      of: 'of',
      quiz: 'The check',
      quizHint: 'The node only counts as done once you pass the check.',
      quizCheck: 'Check answers',
      quizPassed: 'Check passed ✓',
      quizFailed: 'Some answers are wrong. Read the why and try again.',
      quizScore: 'Score',
      why: 'why',
      week: 'This week',
      streak: 'day streak',
      thisWeek: 'Work this week',
      next: 'Up next',
      nothingNext: 'Everything is done. Go review the tickets.',
      admin: 'Add a node',
      adminH: 'Content editor',
      adminP: 'Add a node without touching code. It saves in this browser, and you can copy it as JSON into data.js.',
      aId: 'id (latin letters, digits, -)',
      aTitleAr: 'Title in Arabic',
      aTitleEn: 'Title in English',
      aGapAr: 'Gap line in Arabic',
      aGapEn: 'Gap line in English',
      aLearnAr: 'What to learn in Arabic',
      aLearnEn: 'What to learn in English',
      aLink: 'Resource link (optional)',
      aChecks: 'Checklist steps (one per line)',
      aSave: 'Save node',
      aSaved: 'saved',
      aExport: 'Copy this into data.js',
      aClear: 'Remove added nodes',
      aOpen: 'Editor',
      close: 'Close',
      passed: 'passed',
      labsCount: 'labs',
      quizState: 'quiz',
      quizNo: 'no quiz',
      quizPending: 'pending',
      quizDone: 'passed',
      reward: 'unlocks',
      rewardEnd: 'last node on the path',
      openNode: 'Continue',
      lockedOpen: 'Open the previous node first',
      lockedWhy: 'locked until you finish',
      openAnyway: 'open it anyway',
      items: 'items',
      termLog: '// track log',
      termIdle: 'Pick a node on the map.',
      tCmd: 'inspect',
      tEntryNone: 'nothing is required first',
      tEntryAfter: 'the node before it is done',
      tEntryLock: 'waiting on the node before it',
      tStatus: 'items passed',
      tNext: 'next',
      tUnlock: 'unlocks',
      tQuiz: 'quiz',
      tQuizLine: 'two questions · the node counts as done after the quiz',
      tQuizDone: 'quiz passed',
      tDone: 'node complete',
      tAllDone: 'the whole path is done',
      special: 'specialisations',
      specialSub: 'after the core path',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      zoomFit: 'Whole path',
      level: 'level',
      lvl0: 'starter',
      lvl1: 'learner',
      lvl2: 'hands on tools',
      lvl3: 'analyst',
      lvl4: 'interview ready',
      nextLevel: 'next',
      pts: 'items'
    }
  };

  var state = { lang: 'ar', sel: null, sheet: false };

  /* --------------------------------------------------------------- storage */

  /* language preference only — progress lives in progress.js */
  function load() {
    var l = localStorage.getItem(GKEY);
    if (l === 'ar' || l === 'en') state.lang = l;
  }

  function save() {
    try { localStorage.setItem(GKEY, state.lang); } catch (e) {}
  }

  /* ---------------------------------------------------------------- helpers */

  function t(k) { return UI[state.lang][k]; }
  function pick(o) { return o ? (o[state.lang] || o.ar || '') : ''; }

  function nodeDone(node) { return PROG.count(node); }
  function allCounts() { return PROG.summary(); }

  function status(node) {
    if (PROG.isDone(node)) return 'done';
    if (nodeDone(node) > 0 || PROG.quiz(node.id)) return 'part';
    return 'none';
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function svgEl(markup) {
    var w = document.createElement('div');
    w.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + markup + '</svg>';
    return w.firstChild;
  }

  var HEXPT = '50 3 92 25.5 92 74.5 50 97 8 74.5 8 25.5';

  function hexIcon(kind, cls) {
    var g = '<polygon class="hexline" points="' + HEXPT + '" vector-effect="non-scaling-stroke"/>' + (window.MasarMap.icon ? window.MasarMap.icon(kind) : '');
    var s = svgEl(g);
    if (cls) s.setAttribute('class', cls);
    return s;
  }

  function link(href, text, cls) {
    var a = el('a', cls || '', text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function section(title) {
    var s = el('section', 'sec');
    var h = el('div', 'sec-h');
    h.appendChild(el('span', '', title));
    s.appendChild(h);
    return s;
  }

  function bar(value, total, cls) {
    var track = el('div', 'bar' + (cls ? ' ' + cls : ''));
    var fill = el('i');
    fill.style.width = (total ? Math.round(value / total * 100) : 0) + '%';
    track.appendChild(fill);
    return track;
  }

  function pad2(n) { return String(n).padStart(2, '0'); }

  function levelFor(percent) {
    var i = Math.min(4, Math.max(0, Math.floor(percent / 20)));
    return { i: i, name: t('lvl' + i), next: i < 4 ? t('lvl' + (i + 1)) : '' };
  }

  /* a node is locked while the node before it is not done */
  function isLocked(index) {
    if (index <= 0) return false;
    var prev = DATA.stages[index - 1];
    return !prev || !PROG.isDone(prev);
  }

  /* ---------------------------------------------------------------- shell */

  var ICON = {
    map: '<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5"/>',
    week: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    have: '<path d="M4 12.5l5 5L20 6.5"/>',
    skip: '<path d="M6 6l12 12M18 6L6 18"/>',
    editor: '<path d="M4 20h4L18 10l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    account: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c0-3.8 3.6-5.8 7.5-5.8s7.5 2 7.5 5.8"/>'
  };

  var MARK = '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<polygon points="50 5 89 27 89 73 50 95 11 73 11 27" fill="none" stroke="#ff2f45" stroke-width="3.2"/>' +
    '<path d="M33 63l12-11 9 6 13-19" fill="none" stroke="#ff2f45" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="33" cy="63" r="4" fill="#ff2f45"/><circle cx="67" cy="39" r="4" fill="#ff2f45"/></svg>';

  function navItem(href, iconKey, label, count) {
    var a = el('a', '');
    a.href = href;
    a.innerHTML = '<svg viewBox="0 0 24 24">' + ICON[iconKey] + '</svg>';
    a.appendChild(el('span', '', label));
    if (count) a.appendChild(el('span', 'n', count));
    return a;
  }

  function renderSidebar() {
    var side = document.getElementById('side');
    if (!side) return;
    var counts = allCounts();
    var pct = counts.total ? Math.round(counts.done / counts.total * 100) : 0;
    var lv = levelFor(pct);
    var hash = location.hash || '#/';

    side.innerHTML = '';

    var brand = el('div', 'side-brand');
    var mark = el('div', 'mark');
    mark.innerHTML = MARK;
    brand.appendChild(mark);
    var word = el('div', 'word');
    word.appendChild(el('b', '', t('brand')));
    word.appendChild(el('span', 'tag', t('tagline')));
    brand.appendChild(word);
    side.appendChild(brand);

    var nav = el('nav', 'side-nav');
    var items = [
      ['#/', 'map', t('navMap'), counts.done + '/' + counts.total],
      ['#/week', 'week', t('navWeek'), ''],
      ['#/have', 'have', t('navHave'), ''],
      ['#/skip', 'skip', t('navSkip'), ''],
      ['#/admin', 'editor', t('navEditor'), '']
    ];
    items.forEach(function (it) {
      var a = navItem(it[0], it[1], it[2], it[3]);
      if (hash === it[0] || (it[0] === '#/' && /^#\/(node\/|$)/.test(hash))) a.classList.add('on');
      nav.appendChild(a);
    });
    var acctBtn = el('button', '', '');
    acctBtn.type = 'button';
    acctBtn.innerHTML = '<svg viewBox="0 0 24 24">' + ICON.account + '</svg>';
    acctBtn.appendChild(el('span', '', t('navAccount')));
    acctBtn.addEventListener('click', function () {
      if (window.MasarAccount && window.MasarAccount.open) window.MasarAccount.open();
      closeDrawer();
    });
    nav.appendChild(acctBtn);
    side.appendChild(nav);

    var foot = el('div', 'side-foot');

    var lang = el('div', 'lang');
    ['ar', 'en'].forEach(function (code) {
      var b = el('button', '', code === 'ar' ? 'عربي' : 'EN');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.lang === code));
      b.addEventListener('click', function () {
        state.lang = code;
        save();
        render();
      });
      lang.appendChild(b);
    });
    foot.appendChild(lang);

    if (window.MasarAccount) {
      try { foot.appendChild(window.MasarAccount.mount()); } catch (e) {}
    }

    var who = el('div', 'who');
    var av = el('div', 'av', state.lang === 'ar' ? 'م' : 'M');
    who.appendChild(av);
    var nm = el('div', 'nm');
    nm.appendChild(el('b', '', t('brand')));
    nm.appendChild(el('span', '', lv.name));
    who.appendChild(nm);
    foot.appendChild(who);

    var xp = el('div', 'xp');
    var xb = el('div', 'xpbar');
    var xi = el('i');
    xi.style.width = pct + '%';
    xb.appendChild(xi);
    xp.appendChild(xb);
    var row = el('div', 'xrow');
    var left = el('span', '', counts.done + ' / ' + counts.total);
    left.setAttribute('dir', 'ltr');
    row.appendChild(left);
    row.appendChild(el('span', '', (lv.next ? t('nextLevel') + ': ' + lv.next : pct + '%')));
    xp.appendChild(row);
    foot.appendChild(xp);

    side.appendChild(foot);
  }

  function renderTopbar() {
    var tb = document.getElementById('topbar');
    if (!tb) return;
    var counts = allCounts();
    tb.innerHTML = '';
    var menu = el('button', 'tb-btn');
    menu.type = 'button';
    menu.setAttribute('aria-label', t('navMap'));
    menu.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
    menu.addEventListener('click', openDrawer);
    tb.appendChild(menu);

    var b = el('div', 'tb-brand');
    var m = el('div', 'mark');
    m.innerHTML = MARK;
    b.appendChild(m);
    b.appendChild(el('b', '', t('brand')));
    tb.appendChild(b);
    var xp = el('span', 'tb-xp', counts.done + '/' + counts.total);
    xp.setAttribute('dir', 'ltr');
    tb.appendChild(xp);
  }

  function openDrawer() {
    var side = document.getElementById('side');
    var scrim = document.getElementById('scrim');
    if (side) side.classList.add('open');
    if (scrim) scrim.hidden = false;
  }

  function closeDrawer() {
    var side = document.getElementById('side');
    var scrim = document.getElementById('scrim');
    if (side) side.classList.remove('open');
    if (scrim) scrim.hidden = true;
  }

  /* ------------------------------------------------------------- map view */

  function mapNodes() {
    return DATA.stages.map(function (node, i) {
      return {
        id: node.id,
        title: pick(node.title),
        mono: 'S' + (i + 1) + ' · ' + node.id.toUpperCase(),
        done: nodeDone(node),
        total: node.checks.length,
        status: isLocked(i) && status(node) !== 'done' ? 'lock' : status(node),
        locked: isLocked(i),
        icon: node.id
      };
    });
  }

  function branchStrip() {
    var box = el('div', 'branches');
    var lbl = el('div', 'brl');
    lbl.appendChild(el('b', '', t('special')));
    lbl.appendChild(el('i', '', t('specialSub')));
    box.appendChild(lbl);

    var row = el('div', 'brow');
    [['os', 'Windows & AD'], ['siem', 'SIEM'], ['fw', 'Firewall'], ['m365', 'M365']].forEach(function (m) {
      var stage = stageById(m[0]);
      var b = el('button', 'br');
      b.type = 'button';
      var hex = el('span', 'bhex');
      hex.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon class="hexline" points="' + HEXPT + '" vector-effect="non-scaling-stroke"/>' +
        (window.MasarMap.icon ? window.MasarMap.icon('branch') : '') + '</svg>';
      b.appendChild(hex);
      var lab = el('span', 'blab');
      lab.appendChild(el('b', '', m[1]));
      lab.appendChild(el('i', '', t('stSoon')));
      b.appendChild(lab);
      b.addEventListener('click', function () {
        selectNode(stage.id);
        var v = document.getElementById('mapview');
        if (v && window.innerWidth <= 900) { v.classList.add('sheet'); state.sheet = true; }
      });
      row.appendChild(b);
    });
    box.appendChild(row);
    return box;
  }

  function stageById(id) {
    var out = null;
    DATA.stages.forEach(function (n) { if (n.id === id) out = n; });
    return out || DATA.stages[0];
  }

  function legend() {
    var box = el('div', 'legend');
    [['l-done', t('lgDone')], ['l-part', t('lgPart')], ['l-lock', t('lgLock')], ['l-soon', t('lgSoon')]].forEach(function (p) {
      var s = el('span', p[0]);
      s.appendChild(el('i'));
      s.appendChild(el('span', '', p[1]));
      box.appendChild(s);
    });
    return box;
  }

  function renderMap(root) {
    document.body.classList.add('view-map');
    root.innerHTML = '';

    var view = el('div', 'mapview');
    view.id = 'mapview';

    var stage = el('div', 'mapstage');
    var head = el('div', 'maphead');
    var titles = el('div', '');
    titles.appendChild(el('p', 'kick', t('kick')));
    var h1 = el('h1', '', t('mapTitle'));
    titles.appendChild(h1);
    head.appendChild(titles);
    head.appendChild(legend());
    stage.appendChild(head);

    var wrap = el('div', 'mapwrap');

    var tools = el('div', 'maptools');
    var zin = el('button', '', '+');
    zin.type = 'button';
    zin.setAttribute('aria-label', t('zoomIn'));
    zin.addEventListener('click', function () { if (MAP) MAP.zoom(1); });
    var zout = el('button', '', '−');
    zout.type = 'button';
    zout.setAttribute('aria-label', t('zoomOut'));
    zout.addEventListener('click', function () { if (MAP) MAP.zoom(-1); });
    var zfit = el('button', '');
    zfit.type = 'button';
    zfit.setAttribute('aria-label', t('zoomFit'));
    zfit.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>';
    zfit.addEventListener('click', function () { if (MAP) MAP.fit(); });
    tools.appendChild(zin);
    tools.appendChild(zout);
    tools.appendChild(zfit);

    stage.appendChild(wrap);
    stage.appendChild(tools);
    stage.appendChild(branchStrip());

    view.appendChild(stage);

    var detail = el('aside', 'detail');
    detail.id = 'detail';
    var grab = el('button', 'sheet-grab');
    grab.type = 'button';
    grab.setAttribute('aria-label', t('close'));
    grab.addEventListener('click', function () {
      view.classList.remove('sheet');
      state.sheet = false;
    });
    detail.appendChild(grab);
    view.appendChild(detail);
    root.appendChild(view);

    var nodes = mapNodes();
    var sel = state.sel;
    var known = false;
    nodes.forEach(function (n) { if (n.id === sel) known = true; });
    if (!known) {
      var firstOpen = null;
      DATA.stages.forEach(function (n, i) { if (!firstOpen && !PROG.isDone(n)) firstOpen = n; });
      sel = firstOpen ? firstOpen.id : (DATA.stages[DATA.stages.length - 1] || {}).id;
      state.sel = sel;
    }

    if (MAP) {
      MAP.render(wrap, {
        groups: nodes.map(function (n) { return [n]; }),
        selected: sel,
        labels: { map: t('map'), special: t('special'), specialSub: t('specialSub'), locked: t('stLock') },
        onSelect: function (id) {
          selectNode(id);
          if (window.innerWidth <= 900) {
            view.classList.add('sheet');
            state.sheet = true;
            setTimeout(function () { if (MAP && MAP.focus) MAP.focus(id, 0.12); }, 30);
          }
        }
      });
    }

    fillDetail(sel);
  }

  function selectNode(id) {
    state.sel = id;
    if (MAP) MAP.select(id);
    fillDetail(id);
  }

  function fillDetail(id) {
    var detail = document.getElementById('detail');
    if (!detail) return;
    var node = null, index = -1;
    DATA.stages.forEach(function (n, i) { if (n.id === id) { node = n; index = i; } });
    if (!node) return;

    var old = detail.querySelector('.dcard');
    var fresh = panelCard(node, index);
    if (old) detail.replaceChild(fresh, old);
    else detail.appendChild(fresh);

    var oldLog = detail.querySelector('.tlog');
    var freshLog = logBlock(node, index);
    if (oldLog) detail.replaceChild(freshLog, oldLog);
    else detail.appendChild(freshLog);
  }

  function panelCard(node, index) {
    var st = status(node);
    var locked = isLocked(index);
    var d = nodeDone(node);
    var total = node.checks.length;
    var card = el('div', 'dcard st-' + st);

    var head = el('div', 'dhead');
    var ic = el('div', 'dicon');
    ic.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon class="hexline" points="' + HEXPT + '" vector-effect="non-scaling-stroke"/>' +
      (window.MasarMap.icon ? window.MasarMap.icon(node.id) : '') + '</svg>';
    head.appendChild(ic);
    var tw = el('div', '');
    tw.appendChild(el('p', 'did', 'S-' + pad2(index + 1) + ' · ' + node.id.toUpperCase() + ' · ' + node.checks.length + ' ITEMS'));
    tw.appendChild(el('h2', '', pick(node.title)));
    head.appendChild(tw);
    card.appendChild(head);

    var badgeText = locked ? t('stLock') : st === 'done' ? t('stDone') : st === 'part' ? t('stPart') : t('stNone');
    card.appendChild(el('span', 'dbadge b-' + (locked ? 'lock' : st), badgeText));
    card.appendChild(el('p', 'dtag', pick(node.gap)));

    var seg = el('div', 'dseg');
    for (var i = 0; i < total; i++) {
      var s = el('i');
      if (i < d) s.className = 'on';
      seg.appendChild(s);
    }
    card.appendChild(seg);

    var stats = el('div', 'dstats');
    function stat(value, label) {
      var b = el('div', 'dstat');
      b.appendChild(el('b', '', value));
      b.appendChild(el('span', '', label));
      return b;
    }
    var quizRec = PROG.quiz(node.id);
    var quizHas = !!(DATA.quizzes && DATA.quizzes[node.id]);
    stats.appendChild(stat(d + '/' + total, t('passed')));
    stats.appendChild(stat(String((node.labs || []).length), t('labsCount')));
    stats.appendChild(stat(quizRec ? t('quizDone') : quizHas ? t('quizPending') : t('quizNo'), t('quizState')));
    card.appendChild(stats);

    var nextNode = DATA.stages[index + 1];
    var reward = el('div', 'dreward');
    reward.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.4 8-8 9-4.6-1-8-4-8-9V7z"/><path d="M8.5 12l2.5 2.5L16 9.5"/></svg>';
    var rw = el('div', 'rw');
    rw.appendChild(el('span', 'k', t('reward')));
    rw.appendChild(el('b', '', nextNode ? pick(nextNode.title) : t('rewardEnd')));
    reward.appendChild(rw);
    card.appendChild(reward);

    if (locked) {
      var prev = DATA.stages[index - 1];
      var gb = el('a', 'dbtn ghost', t('lockedOpen'));
      gb.href = '#/node/' + (prev ? prev.id : '');
      card.appendChild(gb);
      card.appendChild(el('p', 'note', t('lockedWhy') + ' · ' + pick(prev ? prev.title : { ar: '', en: '' })));
      var anyway = el('a', 'dlink', t('openAnyway'));
      anyway.href = '#/node/' + node.id;
      card.appendChild(anyway);
    } else {
      var btn = el('a', 'dbtn', t('openNode') + (state.lang === 'ar' ? ' ←' : ' →'));
      btn.href = '#/node/' + node.id;
      card.appendChild(btn);
    }
    return card;
  }

  function logLines(node, index) {
    var d = nodeDone(node);
    var total = node.checks.length;
    var st = status(node);
    var prev = index > 0 ? DATA.stages[index - 1] : null;
    var nextNode = DATA.stages[index + 1];
    var lines = [];
    lines.push({ k: 'cmd', text: '$ ' + t('tCmd') + ' s-' + pad2(index + 1) + ' ' + node.id });
    if (!prev) lines.push({ k: 'green', text: '[+] ' + t('tEntryNone') });
    else if (PROG.isDone(prev)) lines.push({ k: 'green', text: '[+] ' + t('tEntryAfter') + ': ' + pick(prev.title) });
    else lines.push({ k: '', text: '[-] ' + t('tEntryLock') + ': ' + pick(prev.title) });
    lines.push({ k: 'red', text: '[>] ' + t('tStatus') + ': ' + d + ' / ' + total });
    var nextItem = null;
    for (var i = 0; i < node.checks.length; i++) {
      if (!PROG.get(node.id, i)) { nextItem = pick(node.checks[i]); break; }
    }
    if (nextItem) lines.push({ k: '', text: '[>] ' + t('tNext') + ': ' + nextItem });
    if (st === 'done') lines.push({ k: 'green', text: '[ok] ' + t('tDone') });
    if (PROG.quiz(node.id)) lines.push({ k: 'green', text: '[ok] ' + t('tQuizDone') });
    lines.push({ k: 'dim', text: '[i] ' + t('tUnlock') + ': ' + (nextNode ? pick(nextNode.title) : t('rewardEnd')) });
    lines.push({ k: 'dim', text: '// ' + t('tQuizLine') });
    return lines;
  }

  var typeTimer = null;

  function logBlock(node, index) {
    var box = el('div', 'tlog');
    var head = el('div', 'tlog-head');
    head.appendChild(el('span', '', t('termLog')));
    var counts = allCounts();
    var cnt = el('span', 'cnt', counts.done + ' / ' + counts.total);
    cnt.setAttribute('dir', 'ltr');
    head.appendChild(cnt);
    box.appendChild(head);
    var body = el('div', 'tlog-body');
    box.appendChild(body);
    typeLog(body, logLines(node, index));
    return box;
  }

  function typeLog(body, lines) {
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    body.innerHTML = '';
    var rm = MAP && MAP.reduced && MAP.reduced();
    var li = 0;
    var cur = null;
    var ci = 0;

    function caretLine() {
      var c = el('div', 'ln');
      c.appendChild(el('span', 'caret'));
      body.appendChild(c);
    }

    function tick() {
      var txt = lines[li].text;
      ci += 2;
      cur.textContent = txt.slice(0, ci);
      if (ci < txt.length) { typeTimer = setTimeout(tick, 9); return; }
      cur.textContent = txt;
      li++;
      if (li < lines.length) {
        cur = el('div', 'ln ' + (lines[li].k || ''));
        body.appendChild(cur);
        ci = 0;
        typeTimer = setTimeout(tick, 60);
      } else {
        caretLine();
      }
    }

    if (rm) {
      lines.forEach(function (l) { body.appendChild(el('div', 'ln ' + (l.k || ''), l.text)); });
      caretLine();
      return;
    }
    cur = el('div', 'ln ' + (lines[0].k || ''));
    body.appendChild(cur);
    typeTimer = setTimeout(tick, 60);
  }
  function labBlock(lab) {
    var box = el('article', 'lab ' + lab.kind);
    var head = el('div', 'lab-head');
    head.appendChild(el('h3', '', pick(lab.title)));
    head.appendChild(el('span', 'badge', lab.kind === 'own' ? t('ownLab') : t('extLab')));
    box.appendChild(head);

    if (lab.goal) {
      box.appendChild(el('span', 'k', t('goal')));
      box.appendChild(el('p', '', pick(lab.goal)));
    }
    if (lab.steps && lab.steps.length) {
      box.appendChild(el('span', 'k', t('steps')));
      var ol = el('ol', 'lab-steps');
      lab.steps.forEach(function (s) { ol.appendChild(el('li', '', pick(s))); });
      box.appendChild(ol);
    }
    if (lab.observe) {
      var c = el('div', 'callout');
      c.appendChild(el('strong', '', t('observe')));
      c.appendChild(el('span', '', pick(lab.observe)));
      box.appendChild(c);
    }
    if (lab.writeup) {
      box.appendChild(el('span', 'k', t('writeup')));
      box.appendChild(el('p', '', pick(lab.writeup)));
    }
    if (lab.href) {
      box.appendChild(link(lab.href, lab.href.replace(/^https?:\/\//, ''), 'ext'));
    }
    if (lab.note) box.appendChild(el('p', 'note', pick(lab.note)));
    return box;
  }

  function linkList(items, withPrice) {
    var ul = el('ul', 'links');
    items.forEach(function (it) {
      var li = el('li');
      li.appendChild(link(it.href, it.text));
      if (it.note) li.appendChild(el('span', 'note', pick(it.note)));
      if (withPrice && it.price) li.appendChild(el('span', it.price === 'free' ? 'free' : 'paid', it.price === 'free' ? t('free') : t('paid')));
      ul.appendChild(li);
    });
    return ul;
  }

  function renderNode(root, id) {
    var node = null;
    DATA.stages.forEach(function (n) { if (n.id === id) node = n; });
    if (!node) { location.hash = '#/'; return; }

    root.innerHTML = '';
    var top = el('div', 'node-top');
    var back = el('a', 'back', '← ' + t('back'));
    back.href = '#/';
    top.appendChild(back);
    root.appendChild(top);

    var head = el('header', 'node-head');
    var line = el('div', 'brand');
    line.appendChild(el('span', 'dot'));
    line.appendChild(el('span', '', 'node ' + String(node.n).padStart(2, '0')));
    head.appendChild(line);
    head.appendChild(el('h1', '', pick(node.title)));
    head.appendChild(el('p', 'tag', pick(node.gap)));

    var d = nodeDone(node);
    var prow = el('div', 'overall-row');
    prow.appendChild(el('span', '', t('nodeSteps')));
    var pv = el('b', 'mono', d + ' / ' + node.checks.length);
    pv.dir = 'ltr';
    prow.appendChild(pv);
    head.appendChild(prow);
    head.appendChild(bar(d, node.checks.length));
    root.appendChild(head);

    var learn = section(t('learn'));
    learn.appendChild(el('p', 'big', pick(node.learn)));
    root.appendChild(learn);

    if (node.videos && node.videos.length) {
      var v = section(t('videos'));
      v.appendChild(linkList(node.videos));
      root.appendChild(v);
    }

    if (node.reading && node.reading.length) {
      var r = section(t('reading'));
      r.appendChild(linkList(node.reading));
      root.appendChild(r);
    }

    var l = section(t('labs'));
    if (node.labs && node.labs.length) {
      node.labs.forEach(function (lab) { l.appendChild(labBlock(lab)); });
    } else {
      l.appendChild(el('p', 'note', t('none')));
    }
    root.appendChild(l);

    var c = section(t('cert'));
    if (node.cert && (node.cert.free.length || node.cert.paid.length)) {
      if (node.cert.free.length) {
        c.appendChild(el('span', 'k', t('free')));
        var fl = el('ul', 'cert');
        node.cert.free.forEach(function (x) {
          var li = el('li');
          li.appendChild(el('span', 'free', t('free')));
          li.appendChild(document.createTextNode(pick(x)));
          fl.appendChild(li);
        });
        c.appendChild(fl);
      }
      if (node.cert.paid.length) {
        c.appendChild(el('span', 'k', t('paid')));
        var pl = el('ul', 'cert');
        node.cert.paid.forEach(function (x) {
          var li = el('li');
          li.appendChild(el('span', 'paid', t('paid')));
          li.appendChild(document.createTextNode(pick(x)));
          pl.appendChild(li);
        });
        c.appendChild(pl);
      }
    } else {
      c.appendChild(el('p', 'note', t('none')));
    }
    root.appendChild(c);

    /* checklist */
    var chk = section(t('nodeSteps'));
    var ul = el('ul', 'steps');
    node.checks.forEach(function (item, i) {
      var li = el('li');
      var label = el('label');
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = PROG.get(node.id, i);
      var span = el('span', '', pick(item));
      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      ul.appendChild(li);

      input.addEventListener('change', function () {
        PROG.set(node.id, i, input.checked);
        var now = nodeDone(node);
        pv.textContent = now + ' / ' + node.checks.length;
        head.querySelector('.bar > i').style.width = (now / node.checks.length * 100) + '%';
        PROG.logLine((input.checked ? '[ok] ' : '[--] ') + pick(node.title) + ' · ' + pick(item));
        renderShell();
      });
    });
    chk.appendChild(ul);
    root.appendChild(chk);

    /* quiz — the node only counts as done once this is passed */
    var quizData = (DATA.quizzes && DATA.quizzes[node.id]) || [];
    if (quizData.length) {
      var qsec = section(t('quiz'));
      qsec.appendChild(el('p', 'note', t('quizHint')));
      var passed = PROG.quiz(node.id);
      if (passed) {
        var ok = el('div', 'callout ok');
        ok.appendChild(el('strong', '', t('quizPassed')));
        ok.appendChild(el('span', '', t('quizScore') + ': ' + passed.score));
        qsec.appendChild(ok);
      }
      var form = el('div', 'quiz');
      quizData.forEach(function (q, qi) {
        var box = el('div', 'q');
        box.appendChild(el('p', 'q-text', (qi + 1) + '. ' + pick(q.q)));
        q.a.forEach(function (opt, oi) {
          var lab = el('label', 'opt');
          var input = document.createElement('input');
          input.type = 'radio';
          input.name = 'q-' + node.id + '-' + qi;
          input.value = String(oi);
          lab.appendChild(input);
          lab.appendChild(el('span', '', pick(opt)));
          box.appendChild(lab);
        });
        form.appendChild(box);
      });
      var feedback = el('div', 'feedback');
      var btn = el('button', 'btn', t('quizCheck'));
      btn.type = 'button';
      btn.addEventListener('click', function () {
        var right = 0;
        quizData.forEach(function (q, qi) {
          var picked = form.querySelector('input[name="q-' + node.id + '-' + qi + '"]:checked');
          if (picked && Number(picked.value) === q.correct) right++;
        });
        feedback.innerHTML = '';
        var score = right + ' / ' + quizData.length;
        if (right === quizData.length) {
          PROG.passQuiz(node.id, score);
          PROG.logLine('[ok] ' + pick(node.title) + ' · ' + t('quiz') + ' ' + score);
          feedback.appendChild(el('div', 'callout ok', t('quizPassed') + ' — ' + score));
          render();
        } else {
          feedback.appendChild(el('div', 'callout bad', t('quizFailed') + ' (' + score + ')'));
          quizData.forEach(function (q, qi) {
            var picked = form.querySelector('input[name="q-' + node.id + '-' + qi + '"]:checked');
            if (!picked || Number(picked.value) !== q.correct) {
              var line = el('div', 'why');
              line.appendChild(el('strong', '', t('why') + ': '));
              line.appendChild(document.createTextNode(pick(q.why)));
              feedback.appendChild(line);
            }
          });
        }
      });
      qsec.appendChild(form);
      qsec.appendChild(btn);
      qsec.appendChild(feedback);
      root.appendChild(qsec);
    }

    /* prev / next */
    var idx = DATA.stages.indexOf(node);
    var nav = el('nav', 'node-nav');
    if (idx > 0) {
      var p = DATA.stages[idx - 1];
      var pa = el('a', '', '← ' + pick(p.title));
      pa.href = '#/node/' + p.id;
      nav.appendChild(pa);
    }
    if (idx < DATA.stages.length - 1) {
      var nx = DATA.stages[idx + 1];
      var na = el('a', '', pick(nx.title) + ' →');
      na.href = '#/node/' + nx.id;
      nav.appendChild(na);
    }
    root.appendChild(nav);
  }

  function renderAdmin(root) {
    root.innerHTML = '';
    var head = el('header', 'node-head');
    var line = el('div', 'brand');
    line.appendChild(el('span', 'dot'));
    line.appendChild(el('span', '', 'admin'));
    head.appendChild(line);
    head.appendChild(el('h1', '', t('adminH')));
    head.appendChild(el('p', 'note', t('adminP')));
    root.appendChild(head);

    var form = el('div', 'admin-form');

    function field(labelText, tag) {
      var wrap = el('label', 'field');
      wrap.appendChild(el('span', 'k', labelText));
      var input = document.createElement(tag);
      wrap.appendChild(input);
      form.appendChild(wrap);
      return input;
    }

    var fId = field(t('aId'), 'input');
    var fTa = field(t('aTitleAr'), 'input');
    var fTe = field(t('aTitleEn'), 'input');
    var fGa = field(t('aGapAr'), 'input');
    var fGe = field(t('aGapEn'), 'input');
    var fLa = field(t('aLearnAr'), 'textarea');
    var fLe = field(t('aLearnEn'), 'textarea');
    var fLink = field(t('aLink'), 'input');
    var fChecks = field(t('aChecks'), 'textarea');
    fChecks.rows = 5;

    var msg = el('div', 'feedback');
    var saveBtn = el('button', 'btn', t('aSave'));
    saveBtn.type = 'button';
    saveBtn.addEventListener('click', function () {
      var id = (fId.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
      if (!id || !fTa.value.trim()) { msg.textContent = 'id + title'; return; }
      var checks = fChecks.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var node = {
        id: id,
        n: DATA.stages.length + 1,
        gap: { ar: fGa.value, en: fGe.value },
        title: { ar: fTa.value, en: fTe.value || fTa.value },
        learn: { ar: fLa.value, en: fLe.value || fLa.value },
        videos: fLink.value ? [{ text: fLink.value.replace(/^https?:\/\//, ''), href: fLink.value.trim(), note: { ar: '', en: '' } }] : [],
        reading: [],
        labs: [],
        cert: { free: [], paid: [] },
        checks: checks.length ? checks.map(function (c) { return { ar: c, en: c }; }) : [{ ar: '-', en: '-' }]
      };
      var list = customNodes().filter(function (n) { return n.id !== id; });
      list.push(node);
      try { localStorage.setItem(CKEY, JSON.stringify(list)); } catch (e) {}
      msg.textContent = t('aSaved');
      render();
    });

    root.appendChild(form);
    root.appendChild(saveBtn);
    root.appendChild(msg);

    var ex = section(t('aExport'));
    var ta = document.createElement('textarea');
    ta.className = 'export';
    ta.rows = 10;
    ta.value = JSON.stringify(customNodes(), null, 2);
    ex.appendChild(ta);
    var clr = el('button', 'btn ghost', t('aClear'));
    clr.type = 'button';
    clr.addEventListener('click', function () {
      try { localStorage.removeItem(CKEY); } catch (e) {}
      location.hash = '#/';
      location.reload();
    });
    ex.appendChild(clr);
    root.appendChild(ex);
  }


  /* ---------------------------------------------------------- other views */

  function viewShell(root, kick, title, lede) {
    root.innerHTML = '';
    var v = el('div', 'view');
    var head = el('div', 'view-head');
    head.appendChild(el('p', 'kick', kick));
    var h1 = el('h1', '', title);
    head.appendChild(h1);
    if (lede) head.appendChild(el('p', '', lede));
    v.appendChild(head);
    root.appendChild(v);
    return v;
  }

  function overallBlock() {
    var counts = allCounts();
    var ov = el('section', 'overall');
    var row = el('div', 'overall-row');
    row.appendChild(el('span', '', t('overall')));
    var cnt = el('b', 'mono', counts.done + ' / ' + counts.total + ' · ' + (counts.total ? Math.round(counts.done / counts.total * 100) : 0) + '%');
    cnt.setAttribute('dir', 'ltr');
    row.appendChild(cnt);
    ov.appendChild(row);
    ov.appendChild(bar(counts.done, counts.total));
    return ov;
  }

  function renderWeek(root) {
    var v = viewShell(root, '// ' + t('week'), t('week'), t('lede'));
    v.appendChild(overallBlock());

    var wk = PROG.week();
    var wsec = section(t('thisWeek'));
    var wrow = el('div', 'overall-row');
    wrow.appendChild(el('span', '', t('week')));
    var wv = el('b', 'mono', wk.weekTotal + ' · ' + wk.streak + ' ' + t('streak'));
    wv.setAttribute('dir', 'ltr');
    wrow.appendChild(wv);
    wsec.appendChild(wrow);

    var days = el('div', 'days');
    var names = state.lang === 'ar'
      ? ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var peak = Math.max(1, Math.max.apply(null, wk.days.map(function (d) { return d.count; })));
    wk.days.forEach(function (d) {
      var col = el('div', 'day' + (d.count ? ' has' : ''));
      var colBar = el('div', 'day-bar');
      var colFill = el('i');
      colFill.style.height = Math.round(d.count / peak * 100) + '%';
      colBar.appendChild(colFill);
      col.appendChild(colBar);
      col.appendChild(el('span', 'day-n', String(d.count)));
      col.appendChild(el('span', 'day-l', names[d.date.getDay()]));
      days.appendChild(col);
    });
    wsec.appendChild(days);

    if (wk.next) {
      var nx = el('div', 'next-up');
      nx.appendChild(el('span', 'k', t('next')));
      var nxa = el('a', '', pick(wk.next.node.title) + ' — ' + pick(wk.next.item));
      nxa.href = '#/node/' + wk.next.node.id;
      nx.appendChild(nxa);
      wsec.appendChild(nx);
    } else {
      wsec.appendChild(el('p', 'note', t('nothingNext')));
    }
    v.appendChild(wsec);

    var logSec = section(t('logH'));
    var term = el('div', 'term');
    var tb = el('div', 'term-bar');
    tb.appendChild(el('i'));
    tb.appendChild(el('span', '', '~/masar — log'));
    term.appendChild(tb);
    var body = el('div', 'term-body');
    var counts = allCounts();
    body.appendChild(el('div', 'ok', '$ ./masar --progress ' + counts.done + '/' + counts.total));
    PROG.log().slice(-14).forEach(function (l) {
      var d = el('div');
      d.appendChild(el('b', '', l.t));
      d.appendChild(document.createTextNode('  ' + l.s));
      body.appendChild(d);
    });
    var cur = el('div');
    cur.innerHTML = '$ <span class="cursor"></span>';
    body.appendChild(cur);
    term.appendChild(body);
    logSec.appendChild(term);
    v.appendChild(logSec);

    var back = el('p', 'note');
    var ba = el('a', '', t('navMap'));
    ba.href = '#/';
    back.appendChild(ba);
    v.appendChild(back);
  }

  function renderHave(root) {
    var v = viewShell(root, '// ' + t('navHave'), t('haveH'), t('haveP'));
    var ul = el('ul', 'have');
    DATA.have.forEach(function (h) {
      var li = el('li');
      li.appendChild(el('b', '', pick(h.t)));
      li.appendChild(el('span', '', pick(h.d)));
      ul.appendChild(li);
    });
    v.appendChild(ul);
  }

  function renderSkip(root) {
    var v = viewShell(root, '// ' + t('navSkip'), t('skipH'), t('skipP'));
    var sl = el('ul', 'skip');
    DATA.skip.forEach(function (s) {
      sl.appendChild(el('li', '', pick(s)));
    });
    v.appendChild(sl);
  }

  /* ------------------------------------------------------------------ boot */

  function renderShell() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = (state.lang === 'ar' ? 'مسار — خطة طريق' : 'Masar — a study roadmap');

    renderSidebar();
    renderTopbar();

    var foot = document.getElementById('site-foot');
    if (!foot) return;
    foot.innerHTML = '';
    foot.appendChild(el('span', '', t('footA')));
    foot.appendChild(el('span', 'mono', t('footB')));
  }

  function render() {
    if (MAP && MAP.destroy) MAP.destroy();
    closeDrawer();
    document.body.classList.remove('view-map');
    renderShell();

    var root = document.getElementById('app');
    var hash = location.hash || '#/';
    var m = hash.match(/^#\/node\/([a-z0-9-]+)$/);

    if (hash === '#/admin') {
      var w = el('div', 'view');
      root.innerHTML = '';
      root.appendChild(w);
      renderAdmin(w);
    } else if (m) {
      var w2 = el('div', 'view');
      root.innerHTML = '';
      root.appendChild(w2);
      renderNode(w2, m[1]);
    } else if (hash === '#/week') {
      renderWeek(root);
    } else if (hash === '#/have') {
      renderHave(root);
    } else if (hash === '#/skip') {
      renderSkip(root);
    } else {
      renderMap(root);
    }
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------ custom nodes (editor) */

  var CKEY = 'masar.custom.v1';

  function customNodes() {
    try { return JSON.parse(localStorage.getItem(CKEY) || '[]'); } catch (e) { return []; }
  }

  function mergeCustom() {
    var have = {};
    DATA.stages.forEach(function (n) { have[n.id] = true; });
    customNodes().forEach(function (n) {
      if (!have[n.id]) { DATA.stages.push(n); have[n.id] = true; }
    });
  }

  load();
  mergeCustom();
  window.addEventListener('hashchange', render);
  document.addEventListener('masar:synced', render);

  var scrim = document.getElementById('scrim');
  if (scrim) scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeDrawer();
  });

  render();
})();
