/* ==========================================================================
   Masar — accounts (optional)
   --------------------------------------------------------------------------
   The site works completely without this file's UI being used: progress is
   local by default. What this adds is one small chip in the header that lets
   a visitor sign in, and from then on the same progress is mirrored to their
   own row in Supabase, so it follows them between devices.

   It talks to MasarProgress.auth only — no other module changes.
   ========================================================================== */

window.MasarAccount = (function () {
  'use strict';

  var P = window.MasarProgress;
  var chips = [];
  var modal = null;

  var STR = {
    ar: {
      signIn: 'دخول',
      account: 'الحساب',
      title: 'مزامنة التقدم',
      intro: 'التقدم محفوظ في المتصفح ده. لو سجلت دخول، بيتزامن مع حسابك ويبقى معاك على الموبايل واللابتوب.',
      email: 'الإيميل',
      password: 'الباسورد',
      go: 'تسجيل الدخول',
      create: 'حساب جديد',
      out: 'تسجيل الخروج',
      syncNow: 'مزامنة الآن',
      close: 'اقفل',
      signedAs: 'مسجل دخول',
      synced: 'متزامن',
      syncing: 'بيزامن…',
      offline: 'مش متزامن',
      confirm: 'شوف إيميلك وأكد الحساب، وبعدها سجل دخول من هنا.',
      needFields: 'اكتب الإيميل والباسورد.',
      local: 'شغال من غير حساب',
      note: 'من غير حساب، كل حاجة شغالة زي ما هي والتقدم بيفضل في المتصفح ده.'
    },
    en: {
      signIn: 'Sign in',
      account: 'Account',
      title: 'Progress sync',
      intro: 'Progress is saved in this browser. Sign in and it is mirrored to your account, so it follows you between phone and laptop.',
      email: 'Email',
      password: 'Password',
      go: 'Sign in',
      create: 'Create account',
      out: 'Sign out',
      syncNow: 'Sync now',
      close: 'Close',
      signedAs: 'signed in',
      synced: 'synced',
      syncing: 'syncing…',
      offline: 'not synced',
      confirm: 'Check your email and confirm the account, then sign in here.',
      needFields: 'Enter your email and password.',
      local: 'working without an account',
      note: 'With no account everything works as it is, and progress stays in this browser.'
    }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k) { return (STR[lang()] || STR.ar)[k]; }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function statusWord() {
    var st = P.auth.status();
    if (st === 'ok') return t('synced');
    if (st === 'pulling' || st === 'pushing') return t('syncing');
    if (st === 'error') return t('offline');
    return t('synced');
  }

  /* ------------------------------------------------------------- the chip */

  function renderChip(wrap) {
    wrap.innerHTML = '';
    if (!P.auth.available) return;
    var u = P.auth.user();
    var b = el('button', 'acct-chip' + (u ? ' on' : ''));
    b.type = 'button';
    b.setAttribute('aria-haspopup', 'dialog');
    var dot = el('span', 'acct-dot');
    b.appendChild(dot);
    if (u) {
      b.appendChild(el('span', '', (u.email || '').split('@')[0]));
      b.appendChild(el('span', 'acct-state', statusWord()));
    } else {
      b.appendChild(el('span', '', t('signIn')));
    }
    b.addEventListener('click', openModal);
    wrap.appendChild(b);
  }

  function mount() {
    var wrap = el('div', 'acct');
    chips.push(wrap);
    renderChip(wrap);
    return wrap;
  }

  /* ------------------------------------------------------------ the modal */

  function ensureModal() {
    if (modal) return modal;
    modal = el('div', 'acct-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.hidden = true;
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.body.appendChild(modal);
    return modal;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  function openModal() {
    ensureModal();
    renderModal();
    modal.hidden = false;
    var first = modal.querySelector('input');
    if (first) first.focus();
  }

  function renderModal() {
    var m = ensureModal();
    m.innerHTML = '';
    var card = el('div', 'acct-card');
    var head = el('div', 'acct-head');
    head.appendChild(el('strong', '', t('title')));
    var x = el('button', 'acct-x', '×');
    x.type = 'button';
    x.setAttribute('aria-label', t('close'));
    x.addEventListener('click', closeModal);
    head.appendChild(x);
    card.appendChild(head);

    var u = P.auth.user();
    var msg = el('p', 'acct-msg');

    if (u) {
      card.appendChild(el('p', 'acct-line', t('signedAs') + ': ' + u.email));
      card.appendChild(el('p', 'acct-line mono', statusWord() + (P.auth.error() ? ' — ' + P.auth.error() : '')));
      var row = el('div', 'acct-row');
      var sync = el('button', 'btn', t('syncNow'));
      sync.type = 'button';
      sync.addEventListener('click', function () {
        sync.disabled = true;
        P.auth.sync().then(function () { sync.disabled = false; renderModal(); });
      });
      row.appendChild(sync);
      var out = el('button', 'btn ghost', t('out'));
      out.type = 'button';
      out.addEventListener('click', function () {
        P.auth.signOut().then(function () { closeModal(); });
      });
      row.appendChild(out);
      card.appendChild(row);
      card.appendChild(msg);
      m.appendChild(card);
      return;
    }

    card.appendChild(el('p', 'acct-intro', t('intro')));

    var form = el('div', 'acct-form');
    var eLab = el('label', 'acct-lab', t('email'));
    var eIn = document.createElement('input');
    eIn.type = 'email';
    eIn.autocomplete = 'email';
    eIn.setAttribute('dir', 'ltr');
    eLab.appendChild(eIn);
    form.appendChild(eLab);

    var pLab = el('label', 'acct-lab', t('password'));
    var pIn = document.createElement('input');
    pIn.type = 'password';
    pIn.autocomplete = 'current-password';
    pIn.setAttribute('dir', 'ltr');
    pLab.appendChild(pIn);
    form.appendChild(pLab);
    card.appendChild(form);

    var row2 = el('div', 'acct-row');
    var go = el('button', 'btn', t('go'));
    go.type = 'button';
    var create = el('button', 'btn ghost', t('create'));
    create.type = 'button';
    row2.appendChild(go);
    row2.appendChild(create);
    card.appendChild(row2);
    card.appendChild(msg);
    card.appendChild(el('p', 'acct-note', t('note')));

    function busy(on) {
      go.disabled = on;
      create.disabled = on;
    }

    function submit(kind) {
      var email = (eIn.value || '').trim();
      var pass = pIn.value || '';
      if (!email || !pass) { msg.textContent = t('needFields'); return; }
      busy(true);
      msg.textContent = t('syncing');
      var call = kind === 'create' ? P.auth.signUp(email, pass) : P.auth.signIn(email, pass);
      call.then(function (r) {
        busy(false);
        if (!r || !r.ok) {
          msg.textContent = (r && r.error) ? r.error : 'error';
          return;
        }
        if (r.needsConfirm) { msg.textContent = t('confirm'); return; }
        closeModal();
      });
    }

    go.addEventListener('click', function () { submit('in'); });
    create.addEventListener('click', function () { submit('create'); });
    pIn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); submit('in'); }
    });

    m.appendChild(card);
  }

  /* --------------------------------------------------------------- wiring */

  if (P && P.auth && P.auth.onChange) {
    P.auth.onChange(function () {
      chips = chips.filter(function (w) { return document.body.contains(w); });
      chips.forEach(renderChip);
      if (modal && !modal.hidden) renderModal();
    });
  }

  return { mount: mount, open: openModal };
})();
