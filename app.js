/* ==========================================================================
   Masar — application
   --------------------------------------------------------------------------
   Vanilla JavaScript, no build step, no dependencies.

   Routes (hash based, so it works on any static host):
     #/                the map: every node with its status
     #/node/<id>       one node: what to learn, videos, reading, labs, cert

   Progress lives in localStorage under "masar.progress.v1" as
   { "itsm-0": true, "itsm-1": true, ... } — one key per checklist item,
   built from the node id and the item index.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.MASAR;
  var PROG = window.MasarProgress;
  var GKEY = 'masar.lang';

  /* ------------------------------------------------------------------ text */

  var UI = {
    ar: {
      brand: 'مسار',
      tagline: 'خطة طريق للتعلّم',
      h1: 'من هنا لأول شغل <span class="nw"><span class="hl">NOC</span> أو <span class="hl">SOC</span></span>',
      lede: 'كل عقدة فيها اللي تتعلمه، الفيديوهات، القراءة، اللاب، والشهادة. الترتيب مبني على ٥١ إعلان junior حقيقي في مصر. علّم على اللي خلصته، والتقدم بيفضل محفوظ.',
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
      next: 'العقدة التالية',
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
      close: 'اقفل'
    },
    en: {
      brand: 'Masar',
      tagline: 'a study roadmap',
      h1: 'From zero to a <span class="hl">NOC</span> or <span class="hl">SOC</span> job',
      lede: 'Every node carries what to learn, the videos, the reading, the lab and the certificate. The order comes from 51 real junior job ads in Egypt. Tick what you finish; progress is saved.',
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
      next: 'Next node',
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
      close: 'Close'
    }
  };

  var state = { lang: 'ar' };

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

  /* ------------------------------------------------------------------ views */

  function renderHome(root) {
    root.innerHTML = '';

    /* hero */
    var hero = el('div', 'hero');
    var h1 = el('h1');
    h1.innerHTML = t('h1');
    hero.appendChild(h1);
    hero.appendChild(el('p', 'lede', t('lede')));
    root.appendChild(hero);

    var counts = allCounts();
    var ov = el('section', 'overall');
    var row = el('div', 'overall-row');
    row.appendChild(el('span', '', t('overall')));
    var cnt = el('b', 'mono', counts.done + ' / ' + counts.total + ' · ' + (counts.total ? Math.round(counts.done / counts.total * 100) : 0) + '%');
    cnt.dir = 'ltr';
    row.appendChild(cnt);
    ov.appendChild(row);
    ov.appendChild(bar(counts.done, counts.total));
    root.appendChild(ov);

    /* this week */
    var wk = PROG.week();
    var wsec = section(t('week'));
    var wrow = el('div', 'overall-row');
    wrow.appendChild(el('span', '', t('thisWeek')));
    var wv = el('b', 'mono', wk.weekTotal + ' · ' + wk.streak + ' ' + t('streak'));
    wv.dir = 'ltr';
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
    root.appendChild(wsec);

    /* map */
    var mapSec = section(t('map'));
    var hint = el('p', '', t('mapHint'));
    mapSec.appendChild(hint);
    var grid = el('div', 'grid');
    DATA.stages.forEach(function (node) {
      var a = el('a', 'node-card ' + status(node));
      a.href = '#/node/' + node.id;
      var top = el('div', 'nc-top');
      var num = el('span', 'nc-num', String(node.n));
      var st = el('span', 'nc-state', status(node) === 'done' ? t('done') : status(node) === 'part' ? t('inProgress') : t('notStarted'));
      top.appendChild(num);
      top.appendChild(st);
      a.appendChild(top);
      a.appendChild(el('h3', '', pick(node.title)));
      a.appendChild(el('p', 'nc-gap', pick(node.gap)));
      var d = nodeDone(node);
      a.appendChild(bar(d, node.checks.length, 'small'));
      var foot = el('div', 'nc-foot mono', d + ' / ' + node.checks.length);
      foot.dir = 'ltr';
      a.appendChild(foot);
      grid.appendChild(a);
    });
    mapSec.appendChild(grid);
    root.appendChild(mapSec);

    /* already in progress */
    var haveSec = section(t('haveH'));
    haveSec.appendChild(el('p', '', t('haveP')));
    var ul = el('ul', 'have');
    DATA.have.forEach(function (h) {
      var li = el('li');
      li.appendChild(el('b', '', pick(h.t)));
      li.appendChild(el('span', '', pick(h.d)));
      ul.appendChild(li);
    });
    haveSec.appendChild(ul);
    root.appendChild(haveSec);

    /* log */
    var logSec = section(t('logH'));
    var term = el('div', 'term');
    var tb = el('div', 'term-bar');
    tb.appendChild(el('i'));
    tb.appendChild(el('span', '', '~/masar — log'));
    term.appendChild(tb);
    var body = el('div', 'term-body');
    body.appendChild(el('div', 'ok', '$ ./masar --progress ' + counts.done + '/' + counts.total));
    body.appendChild(el('div', '', '> ' + t('footB')));
    PROG.log().slice(-12).forEach(function (l) {
      var d = el('div');
      var b = el('b', '', l.t);
      d.appendChild(b);
      d.appendChild(document.createTextNode('  ' + l.s));
      body.appendChild(d);
    });
    var cur = el('div');
    cur.innerHTML = '$ <span class="cursor"></span>';
    body.appendChild(cur);
    term.appendChild(body);
    logSec.appendChild(term);
    root.appendChild(logSec);

    /* skip */
    var skipSec = section(t('skipH'));
    skipSec.appendChild(el('p', '', t('skipP')));
    var sl = el('ul', 'skip');
    DATA.skip.forEach(function (s) {
      sl.appendChild(el('li', '', pick(s)));
    });
    skipSec.appendChild(sl);
    root.appendChild(skipSec);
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

  function renderShell() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = (state.lang === 'ar' ? 'مسار — خطة طريق' : 'Masar — a study roadmap');

    var header = document.getElementById('site-head');
    header.innerHTML = '';
    var brand = el('div', 'brand');
    brand.appendChild(el('span', 'dot'));
    brand.appendChild(el('span', '', t('brand')));
    brand.appendChild(el('span', 'sep', '·'));
    brand.appendChild(el('span', '', t('tagline')));
    header.appendChild(brand);

    var tools = el('div', 'head-tools');
    var adminLink = el('a', 'head-link', t('admin'));
    adminLink.href = '#/admin';
    tools.appendChild(adminLink);

    var toggle = el('div', 'lang');
    ['ar', 'en'].forEach(function (code) {
      var b = el('button', '', code.toUpperCase());
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.lang === code));
      b.addEventListener('click', function () {
        state.lang = code;
        save();
        render();
      });
      toggle.appendChild(b);
    });
    tools.appendChild(toggle);
    if (window.MasarAccount) {
      try { tools.insertBefore(window.MasarAccount.mount(), tools.firstChild); } catch (e) {}
    }
    header.appendChild(tools);

    var foot = document.getElementById('site-foot');
    foot.innerHTML = '';
    foot.appendChild(el('span', '', t('footA')));
    var fb = el('span', 'mono', t('footB'));
    foot.appendChild(fb);
  }

  function render() {
    renderShell();
    var root = document.getElementById('app');
    var hash = location.hash || '#/';
    var m = hash.match(/^#\/node\/([a-z0-9-]+)$/);
    if (hash === '#/admin') renderAdmin(root);
    else if (m) renderNode(root, m[1]);
    else renderHome(root);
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
  render();
})();
