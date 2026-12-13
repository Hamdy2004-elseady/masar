/* ==========================================================================
   Masar — progress store
   --------------------------------------------------------------------------
   One module, one job: remember what is done, when it was done, and whether
   a node's quiz was passed — and, when the visitor chooses to sign in, keep
   the same progress on every device.

   The app only calls these functions:
     MasarProgress.get(nodeId, index)        -> boolean
     MasarProgress.set(nodeId, index, done)
     MasarProgress.count(node)               -> ticked items
     MasarProgress.quiz(nodeId)              -> { passed, score, at } | null
     MasarProgress.passQuiz(nodeId, score)
     MasarProgress.isDone(node)              -> all items ticked + quiz passed
     MasarProgress.summary()                 -> { done, total, percent }
     MasarProgress.week()                    -> { days, streak, weekTotal, next }
     MasarProgress.clear()
     MasarProgress.log() / logLine(text)

   Storage: localStorage is the default, and the whole site works with no
   account at all. If window.MASAR_SUPABASE is filled in (supabase-config.js),
   a visitor may optionally sign in; the same state is then mirrored to a
   Supabase table that row level security pins to their own user id, so it
   follows them between phone and laptop. Signing out leaves the local
   progress exactly where it was — nothing is deleted.

   Only the public anon key is ever used in the browser. Every row is guarded
   by the policies in supabase/schema.sql, so a signed-in user can read and
   write their own row and nothing else.
   ========================================================================== */

window.MasarProgress = (function () {
  'use strict';

  var PKEY = 'masar.progress.v1';
  var LKEY = 'masar.log.v1';
  var SKEY = 'masar.session.v1';

  var CFG = (window.MASAR_SUPABASE && window.MASAR_SUPABASE.url && window.MASAR_SUPABASE.anonKey)
    ? window.MASAR_SUPABASE
    : null;

  var state = { items: {}, quiz: {} };
  var session = null;
  var listeners = [];
  var pushTimer = null;
  var syncState = 'idle';        /* idle | pulling | pushing | ok | error */
  var syncError = '';

  /* ------------------------------------------------------------ local state */

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(PKEY) || '{}');
      if (raw && typeof raw.items === 'object') state.items = raw.items;
      if (raw && typeof raw.quiz === 'object') state.quiz = raw.quiz;
    } catch (e) {
      state.items = {};
      state.quiz = {};
    }
  }

  function persist() {
    try {
      localStorage.setItem(PKEY, JSON.stringify({
        items: state.items,
        quiz: state.quiz,
        savedAt: new Date().toISOString()
      }));
    } catch (e) {
      /* storage blocked (private mode): progress lasts for the session only */
    }
  }

  function k(nodeId, index) { return nodeId + '-' + index; }

  function get(nodeId, index) { return !!state.items[k(nodeId, index)]; }

  function set(nodeId, index, done) {
    var key = k(nodeId, index);
    if (done) state.items[key] = new Date().toISOString();
    else delete state.items[key];
    persist();
    schedulePush();
  }

  function count(node) {
    var n = 0;
    node.checks.forEach(function (_, i) { if (get(node.id, i)) n++; });
    return n;
  }

  function quiz(nodeId) { return state.quiz[nodeId] || null; }

  function passQuiz(nodeId, score) {
    state.quiz[nodeId] = { passed: true, score: score, at: new Date().toISOString() };
    persist();
    schedulePush();
  }

  function isDone(node) {
    var all = node.checks.every(function (_, i) { return get(node.id, i); });
    return all && !!quiz(node.id);
  }

  function summary() {
    var total = 0, done = 0;
    (window.MASAR ? window.MASAR.stages : []).forEach(function (node) {
      total += node.checks.length;
      done += count(node);
    });
    return { done: done, total: total, percent: total ? Math.round(done / total * 100) : 0 };
  }

  /* ------------------------------------------------------------ weekly */

  function dayKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function week() {
    var byDay = {};
    Object.keys(state.items).forEach(function (key) {
      var v = state.items[key];
      var d = (typeof v === 'string') ? new Date(v) : null;
      if (!d || isNaN(d.getTime())) return;
      var dk = dayKey(d);
      byDay[dk] = (byDay[dk] || 0) + 1;
    });

    /* last 7 days, oldest first */
    var days = [];
    var today = new Date();
    for (var i = 6; i >= 0; i--) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      var dk = dayKey(d);
      days.push({ key: dk, date: d, count: byDay[dk] || 0 });
    }

    /* streak: consecutive days with at least one tick, ending today or yesterday */
    var streak = 0;
    var cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!byDay[dayKey(cursor)]) cursor = new Date(cursor.getTime() - 86400000);
    while (byDay[dayKey(cursor)]) {
      streak++;
      cursor = new Date(cursor.getTime() - 86400000);
    }

    var weekTotal = days.reduce(function (a, d) { return a + d.count; }, 0);

    /* next: first unchecked item, in node order */
    var next = null;
    var stages = window.MASAR ? window.MASAR.stages : [];
    for (var s = 0; s < stages.length && !next; s++) {
      var node = stages[s];
      for (var j = 0; j < node.checks.length; j++) {
        if (!get(node.id, j)) {
          next = { node: node, item: node.checks[j], index: j };
          break;
        }
      }
    }

    return { days: days, streak: streak, weekTotal: weekTotal, next: next };
  }

  function clear() {
    state.items = {};
    state.quiz = {};
    persist();
    schedulePush();
  }

  /* --------------------------------------------------------------- log */

  function log() {
    try { return JSON.parse(localStorage.getItem(LKEY) || '[]'); } catch (e) { return []; }
  }

  function logLine(text) {
    var lines = log();
    var d = new Date();
    lines.push({
      t: String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'),
      s: text
    });
    if (lines.length > 60) lines = lines.slice(-60);
    try { localStorage.setItem(LKEY, JSON.stringify(lines)); } catch (e) {}
  }

  /* ------------------------------------------------------------- events */

  function emit(changed) {
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
    if (changed) {
      try { document.dispatchEvent(new CustomEvent('masar:synced')); } catch (e) {}
    }
  }

  /* --------------------------------------------------------- session --- */

  function saveSession(s) {
    session = s;
    try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {}
  }

  function clearSession() {
    session = null;
    try { localStorage.removeItem(SKEY); } catch (e) {}
  }

  function loadSession() {
    try {
      var s = JSON.parse(localStorage.getItem(SKEY) || 'null');
      session = (s && s.access_token && s.user_id) ? s : null;
    } catch (e) {
      session = null;
    }
  }

  function fromToken(d) {
    return {
      access_token: d.access_token,
      refresh_token: d.refresh_token,
      expires_at: Date.now() + ((d.expires_in || 3600) * 1000) - 60000,
      email: (d.user && d.user.email) || '',
      user_id: (d.user && d.user.id) || ''
    };
  }

  /* ------------------------------------------------------------ network */

  function request(path, opts) {
    opts = opts || {};
    var headers = { 'apikey': CFG.anonKey, 'Content-Type': 'application/json' };
    if (opts.token) headers['Authorization'] = 'Bearer ' + opts.token;
    if (opts.headers) {
      Object.keys(opts.headers).forEach(function (h) { headers[h] = opts.headers[h]; });
    }
    return fetch(CFG.url.replace(/\/$/, '') + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        if (!res.ok) {
          var msg = (data && (data.msg || data.error_description || data.message || data.error)) || ('HTTP ' + res.status);
          var err = new Error(msg);
          err.status = res.status;
          throw err;
        }
        return data;
      });
    });
  }

  function ensureToken() {
    if (!session) return Promise.reject(new Error('not signed in'));
    if (session.expires_at && session.expires_at > Date.now()) return Promise.resolve(session.access_token);
    if (!session.refresh_token) return Promise.reject(new Error('session expired'));
    return request('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: session.refresh_token }
    }).then(function (d) {
      saveSession(fromToken(d));
      return session.access_token;
    });
  }

  function pull() {
    return ensureToken().then(function (token) {
      return request('/rest/v1/progress?select=items,quiz&user_id=eq.' + encodeURIComponent(session.user_id), { token: token });
    }).then(function (rows) {
      if (!rows || !rows.length) return null;
      return { items: rows[0].items || {}, quiz: rows[0].quiz || {} };
    });
  }

  function push() {
    if (!session) return Promise.resolve();
    return ensureToken().then(function (token) {
      return request('/rest/v1/progress?on_conflict=user_id', {
        method: 'POST',
        token: token,
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: [{ user_id: session.user_id, items: state.items, quiz: state.quiz, updated_at: new Date().toISOString() }]
      });
    });
  }

  /* union of two states: a ticked item stays ticked, the earliest date wins,
     and a passed quiz stays passed with the best score */
  function mergeStates(a, b) {
    var out = { items: {}, quiz: {} };
    [a, b].forEach(function (s) {
      if (!s) return;
      Object.keys(s.items || {}).forEach(function (key) {
        var v = s.items[key];
        if (!out.items[key]) out.items[key] = v;
        else if (typeof v === 'string' && typeof out.items[key] === 'string' && v < out.items[key]) out.items[key] = v;
      });
      Object.keys(s.quiz || {}).forEach(function (id) {
        var q = s.quiz[id];
        if (!q) return;
        var cur = out.quiz[id];
        if (!cur) { out.quiz[id] = q; return; }
        out.quiz[id] = {
          passed: !!(cur.passed || q.passed),
          score: Math.max(cur.score || 0, q.score || 0),
          at: (cur.at && q.at) ? (cur.at < q.at ? cur.at : q.at) : (cur.at || q.at)
        };
      });
    });
    return out;
  }

  function syncNow() {
    if (!session || !CFG) return Promise.resolve(false);
    syncState = 'pulling';
    syncError = '';
    emit(false);
    return pull().then(function (remote) {
      if (remote) {
        state = mergeStates(state, remote);
        persist();
      }
      syncState = 'pushing';
      return push();
    }).then(function () {
      syncState = 'ok';
      emit(true);
      return true;
    }).catch(function (e) {
      syncState = 'error';
      syncError = e.message || 'sync failed';
      emit(false);
      return false;
    });
  }

  function schedulePush() {
    if (!session || !CFG) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      push().then(function () {
        syncState = 'ok';
        syncError = '';
        emit(false);
      }).catch(function (e) {
        syncState = 'error';
        syncError = e.message || 'sync failed';
        emit(false);
      });
    }, 900);
  }

  /* --------------------------------------------------------------- auth */

  function user() {
    return session ? { email: session.email, id: session.user_id } : null;
  }

  function signIn(email, password) {
    if (!CFG) return Promise.resolve({ ok: false, error: 'sync is not configured' });
    return request('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: { email: email, password: password }
    }).then(function (d) {
      saveSession(fromToken(d));
      logLine('[sync] signed in');
      return syncNow().then(function () { return { ok: true }; });
    }).catch(function (e) {
      return { ok: false, error: e.message };
    });
  }

  function signUp(email, password) {
    if (!CFG) return Promise.resolve({ ok: false, error: 'sync is not configured' });
    return request('/auth/v1/signup', {
      method: 'POST',
      body: { email: email, password: password }
    }).then(function (d) {
      if (d && d.access_token) {
        saveSession(fromToken(d));
        logLine('[sync] account created');
        return syncNow().then(function () { return { ok: true, signedIn: true }; });
      }
      return { ok: true, signedIn: false, needsConfirm: true };
    }).catch(function (e) {
      return { ok: false, error: e.message };
    });
  }

  function signOut() {
    var token = session ? session.access_token : null;
    clearSession();
    syncState = 'idle';
    syncError = '';
    logLine('[sync] signed out');
    emit(true);
    if (token && CFG) {
      request('/auth/v1/logout', { method: 'POST', token: token }).catch(function () {});
    }
    return Promise.resolve(true);
  }

  /* --------------------------------------------------------------- boot */

  load();
  loadSession();
  if (session && CFG) {
    syncNow();
  }

  return {
    get: get, set: set, count: count,
    quiz: quiz, passQuiz: passQuiz, isDone: isDone,
    summary: summary, week: week, clear: clear,
    log: log, logLine: logLine,
    auth: {
      available: !!CFG,
      user: user,
      status: function () { return syncState; },
      error: function () { return syncError; },
      signIn: signIn,
      signUp: signUp,
      signOut: signOut,
      sync: syncNow,
      onChange: function (fn) {
        listeners.push(fn);
        return function () {
          listeners = listeners.filter(function (f) { return f !== fn; });
        };
      }
    }
  };
})();
