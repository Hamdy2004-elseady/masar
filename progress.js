/* ==========================================================================
   Masar — progress store
   --------------------------------------------------------------------------
   One module, one job: remember what is done, when it was done, and whether
   a node's quiz was passed.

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

   Storage today: localStorage.
   Moving to a backend (Supabase, Firebase, a small API) means reimplementing
   these functions with the same names — nothing else in the app changes.
   ========================================================================== */

window.MasarProgress = (function () {
  'use strict';

  var PKEY = 'masar.progress.v1';
  var LKEY = 'masar.log.v1';
  var state = { items: {}, quiz: {} };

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

  load();

  return {
    get: get, set: set, count: count,
    quiz: quiz, passQuiz: passQuiz, isDone: isDone,
    summary: summary, week: week, clear: clear,
    log: log, logLine: logLine
  };
})();
