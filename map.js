/* ==========================================================================
   Masar — the orbital map
   --------------------------------------------------------------------------
   Draws the roadmap as concentric rings: the innermost ring is stage 1 and
   each further ring is the next stage, so the path reads outward from the
   centre. Nodes are hexagons joined by faint dashed connectors; the selected
   node is drawn larger, in red, with corner brackets and a slow pulse.

   The module owns its own DOM so that panning and zooming survive a
   re-render. app.js builds the surrounding shell (sidebar, detail panel,
   terminal) and calls:

     MasarMap.render(host, {groups, selected, onSelect, labels})
     MasarMap.select(id)
     MasarMap.fit()
     MasarMap.destroy()

   Everything is plain SVG + CSS. No canvas, no animation loop: the pulse,
   the dash drift and the glow are CSS keyframes, so the page stays cheap on
   a phone.
   ========================================================================== */

window.MasarMap = (function () {
  'use strict';

  var VB = 1000;          /* viewBox is square: 1000 × 1000 units */
  var CX = 500;
  var CY = 470;
  var R0 = 58;            /* radius of the first ring */
  var STEP = 56;          /* distance between rings */
  var MIN_S = 0.8;
  var MAX_S = 4.2;

  var view = { x: 0, y: 0, s: 1, box: 0, userMoved: false, sel: null };
  var hostEl = null;
  var boxEl = null;
  var innerEl = null;
  var svgEl = null;
  var nodesEl = null;
  var opts = null;
  var placed = [];
  var gesture = null;
  var pointers = {};
  var lastW = 0;

  /* ---------------------------------------------------------------- utils */

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function reduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function pt(r, deg) {
    var a = deg * Math.PI / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  }

  /* --------------------------------------------------------------- layout */

  /* groups: [ [node, node], [node], ... ] — one entry per stage, inner first.
     A stage with more than one node spreads them side by side on its ring. */
  function layout(groups) {
    var out = [];
    groups.forEach(function (group, si) {
      var ring = R0 + si * STEP;
      var base = -60 + si * 42;
      var n = group.length;
      var span = n > 1 ? Math.min(34, 260 / n) : 0;
      group.forEach(function (node, ni) {
        var a = base + (n > 1 ? (ni - (n - 1) / 2) * (span / (n - 1)) : 0);
        var p = pt(ring, a);
        out.push({ node: node, stage: si, x: p[0], y: p[1], ring: ring, deg: a });
      });
    });
    return out;
  }

  var ICONS = {
    itsm: '<path d="M29 33h42v24H29z"/><path d="M29 42h42"/><path d="M37 49h10"/>',
    monitor: '<path d="M27 50h9l6-15 9 26 6-11h16"/>',
    os: '<rect x="28" y="29" width="44" height="31" rx="2"/><path d="M39 71h22M50 60v11"/>',
    infra: '<path d="M50 27l21 8v17c0 14-9 21-21 25-12-4-21-11-21-25V35z"/>',
    fw: '<rect x="27" y="31" width="46" height="36" rx="2"/><path d="M27 43h46M27 55h46M42 31v12M58 43v12M42 55v12"/>',
    siem: '<circle cx="50" cy="49" r="19"/><circle cx="50" cy="49" r="8"/><path d="M50 24v7M50 67v7M25 49h7M68 49h7"/>',
    m365: '<path d="M36 61a11 11 0 0 1 1-21 15 15 0 0 1 27-2 10 10 0 0 1 1 23z"/>',
    docs: '<path d="M36 25h20l10 10v40H36z"/><path d="M56 25v10h10"/><path d="M43 48h16M43 57h16M43 66h10"/>',
    branch: '<path d="M50 28v18M50 46l-14 12M50 46l14 12"/><circle cx="50" cy="26" r="4"/><circle cx="34" cy="62" r="4"/><circle cx="66" cy="62" r="4"/>'
  };

  function icon(id) {
    var d = ICONS[id] || ICONS.branch;
    return '<g class="mico">' + d + '</g>';
  }

  var HEX = '50 3 92 25.5 92 74.5 50 97 8 74.5 8 25.5';

  /* ------------------------------------------------------------------ svg */

  function svgMarkup() {
    var s = [];
    var rMax = R0 + (Math.max(1, opts.groups.length) - 1) * STEP;

    s.push('<svg class="orb" viewBox="0 0 ' + VB + ' ' + VB + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">');
    s.push('<defs>');
    s.push('<radialGradient id="mGlow" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="#ff2f45" stop-opacity=".30"/>' +
      '<stop offset="42%" stop-color="#ff2f45" stop-opacity=".11"/>' +
      '<stop offset="100%" stop-color="#ff2f45" stop-opacity="0"/></radialGradient>');
    s.push('<pattern id="mDots" width="46" height="46" patternUnits="userSpaceOnUse">' +
      '<circle cx="1.2" cy="1.2" r="1.2" fill="#ffffff" fill-opacity=".075"/></pattern>');
    s.push('</defs>');

    s.push('<rect width="' + VB + '" height="' + VB + '" fill="url(#mDots)"/>');
    s.push('<circle class="mglow" cx="' + CX + '" cy="' + CY + '" r="' + (rMax + 46) + '" fill="url(#mGlow)"/>');

    /* rings */
    opts.groups.forEach(function (g, i) {
      s.push('<circle class="mring-line" cx="' + CX + '" cy="' + CY + '" r="' + (R0 + i * STEP) + '"/>');
    });

    /* connectors: node → next node in the stage → first node of the next stage */
    for (var i = 0; i < placed.length - 1; i++) {
      s.push('<path class="mlink" d="' + arc(placed[i], placed[i + 1], i % 2 ? -1 : 1) + '"/>');
    }

    s.push('</svg>');
    return s.join('');
  }

  function arc(a, b, dir) {
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    var bow = len * 0.13 * dir;
    var mx = (a.x + b.x) / 2 + nx * bow;
    var my = (a.y + b.y) / 2 + ny * bow;
    return 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
  }

  /* ---------------------------------------------------------------- nodes */

  function nodeMarkup(p, sel) {
    var n = p.node;
    var cls = 'mnode st-' + (n.status || 'none');
    if (p.stage % 2) cls += ' lab-up';
    if (n.id === sel) cls += ' active';
    var pct = n.total ? Math.round(n.done / n.total * 100) : 0;
    var html = '<button type="button" class="' + cls + '" data-id="' + esc(n.id) + '" ' +
      'style="left:' + (p.x / VB * 100).toFixed(2) + '%;top:' + (p.y / VB * 100).toFixed(2) + '%;--d:' + (p.stage * 0.35).toFixed(2) + 's" ' +
      'aria-label="' + esc(n.title) + ' — ' + esc(n.mono) + (n.locked ? ' — ' + esc(opts && opts.labels && opts.labels.locked || '') : '') + '"' + '>';
    html += '<span class="mhex"><svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<polygon class="hexline" points="' + HEX + '" vector-effect="non-scaling-stroke"/>' +
      icon(n.icon) + '</svg><span class="mring"></span>' +
      '<span class="mbrk"><i></i><i></i><i></i><i></i></span></span>';
    html += '<span class="mlab"><b>' + esc(n.title) + '</b>' +
      '<i dir="ltr">' + esc(n.mono) + ' · ' + n.done + '/' + n.total + '</i>' +
      '<span class="mp"><span style="width:' + pct + '%"></span></span></span>';
    html += '</button>';
    return html;
  }

  /* ---------------------------------------------------------- transform */

  function sizeBox() {
    if (!boxEl) return;
    var parent = boxEl.parentElement;
    if (!parent) return;
    var w = parent.clientWidth || 0;
    var h = parent.clientHeight || 0;
    var side = Math.floor(Math.min(w, h));
    if (side < 40) side = Math.max(40, w);
    if (Math.abs(side - lastW) < 1 && boxEl.style.width) return;
    boxEl.style.width = side + 'px';
    boxEl.style.height = side + 'px';
  }

  function apply() {
    if (!innerEl) return;
    var box = boxEl.clientWidth || 1;
    var content = box * view.s;
    var slack = 70;
    var minX = box - content - slack;
    var maxX = slack;
    view.x = Math.min(maxX, Math.max(minX, view.x));
    view.y = Math.min(maxX, Math.max(minX, view.y));
    innerEl.style.transform = 'translate3d(' + view.x + 'px,' + view.y + 'px,0) scale(' + view.s + ')';
    innerEl.style.setProperty('--inv', String(1 / view.s));
    var pxPerUnit = box * view.s / VB;
    innerEl.classList.toggle('lbl-min', pxPerUnit < 0.5);
  }

  function zoomAt(px, py, next) {
    var s = Math.min(MAX_S, Math.max(MIN_S, next));
    if (s === view.s) return;
    var k = s / view.s;
    view.x = px - (px - view.x) * k;
    view.y = py - (py - view.y) * k;
    view.s = s;
    view.userMoved = true;
    apply();
  }

  function centerOn(id, scale) {
    var target = null;
    placed.forEach(function (p) { if (p.node.id === id) target = p; });
    var box = boxEl.clientWidth || 1;
    var focus = target ? { x: target.x, y: target.y } : { x: CX, y: CY };
    if (scale) view.s = scale;
    view.x = box / 2 - (focus.x / VB) * box * view.s;
    view.y = box / 2 - (focus.y / VB) * box * view.s;
    apply();
  }

  function focus(id, biasY) {
    var target = null;
    placed.forEach(function (p) { if (p.node.id === id) target = p; });
    if (!target || !boxEl) return;
    var box = boxEl.clientWidth || 1;
    var s = Math.max(view.s, 1.5);
    view.s = s;
    view.x = box / 2 - (target.x / VB) * box * s;
    view.y = box * (biasY == null ? 0.5 : biasY) - (target.y / VB) * box * s;
    view.userMoved = true;
    apply();
  }

  function fit() {
    if (!boxEl) return;
    view.s = 1;
    view.x = 0;
    view.y = 0;
    view.userMoved = false;
    apply();
  }

  /* ----------------------------------------------------------- gestures */

  function localPoint(e) {
    var r = boxEl.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onDown(e) {
    if (e.button != null && e.button !== 0) return;
    var p = localPoint(e);
    pointers[e.pointerId] = p;
    var ids = Object.keys(pointers);
    if (ids.length === 1) {
      var hit = e.target && e.target.closest ? e.target.closest('.mnode') : null;
      gesture = { start: p, ox: view.x, oy: view.y, moved: false, t: Date.now(), hit: hit };
      if (boxEl.setPointerCapture) { try { boxEl.setPointerCapture(e.pointerId); } catch (err) {} }
    } else if (ids.length === 2) {
      var a = pointers[ids[0]];
      var b = pointers[ids[1]];
      gesture = {
        pinch: true,
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        s0: view.s,
        ox: view.x,
        oy: view.y
      };
    }
  }

  function onMove(e) {
    if (!pointers[e.pointerId]) return;
    var p = localPoint(e);
    pointers[e.pointerId] = p;
    var ids = Object.keys(pointers);

    if (gesture && gesture.pinch && ids.length >= 2) {
      var a = pointers[ids[0]];
      var b = pointers[ids[1]];
      var dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      var mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      var s = Math.min(MAX_S, Math.max(MIN_S, gesture.s0 * (dist / gesture.dist)));
      view.x = mid.x - (gesture.mid.x - gesture.ox) * (s / gesture.s0);
      view.y = mid.y - (gesture.mid.y - gesture.oy) * (s / gesture.s0);
      view.s = s;
      view.userMoved = true;
      apply();
      e.preventDefault();
      return;
    }

    if (gesture && !gesture.pinch) {
      var dx = p.x - gesture.start.x;
      var dy = p.y - gesture.start.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) gesture.moved = true;
      view.x = gesture.ox + dx;
      view.y = gesture.oy + dy;
      apply();
      if (gesture.moved) e.preventDefault();
    }
  }

  function onUp(e) {
    var wasMoved = gesture && gesture.moved;
    var quick = gesture && (Date.now() - (gesture.t || 0) < 500);
    delete pointers[e.pointerId];
    if (Object.keys(pointers).length === 0) {
      if (!wasMoved && quick && !(gesture && gesture.pinch) && gesture && gesture.hit) {
        pick(gesture.hit.getAttribute('data-id'));
      }
      gesture = null;
    } else if (gesture && gesture.pinch && Object.keys(pointers).length === 1) {
      var rest = pointers[Object.keys(pointers)[0]];
      gesture = { start: rest, ox: view.x, oy: view.y, moved: true, t: Date.now() };
    }
  }

  function pick(id) {
    if (!id || !opts || !opts.onSelect) return;
    opts.onSelect(id);
  }

  function onWheel(e) {
    var p = localPoint(e);
    var step = e.deltaY > 0 ? 0.88 : 1.14;
    zoomAt(p.x, p.y, view.s * step);
    e.preventDefault();
  }

  function onKey(e) {
    var id = view.sel;
    var idx = -1;
    placed.forEach(function (p, i) { if (p.node.id === id) idx = i; });
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      var nx = placed[Math.min(placed.length - 1, idx + 1)];
      if (nx) { pick(nx.node.id); e.preventDefault(); }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      var pv = placed[Math.max(0, idx - 1)];
      if (pv) { pick(pv.node.id); e.preventDefault(); }
    } else if (e.key === '+' || e.key === '=') {
      zoomAt((boxEl.clientWidth || 0) / 2, (boxEl.clientWidth || 0) / 2, view.s * 1.15);
      e.preventDefault();
    } else if (e.key === '-') {
      zoomAt((boxEl.clientWidth || 0) / 2, (boxEl.clientWidth || 0) / 2, view.s / 1.15);
      e.preventDefault();
    }
  }

  /* ---------------------------------------------------------------- build */

  function render(host, o) {
    opts = o;
    hostEl = host;
    placed = layout(o.groups);
    var sel = o.selected || (placed[0] && placed[0].node.id);
    view.sel = sel;

    host.innerHTML = '';
    boxEl = document.createElement('div');
    boxEl.className = 'mapbox';
    boxEl.tabIndex = 0;
    boxEl.setAttribute('role', 'application');
    boxEl.setAttribute('aria-label', o.labels ? o.labels.map : 'map');
    host.appendChild(boxEl);

    innerEl = document.createElement('div');
    innerEl.className = 'map-inner';
    innerEl.innerHTML = svgMarkup();
    svgEl = innerEl.querySelector('svg');
    boxEl.appendChild(innerEl);

    nodesEl = document.createElement('div');
    nodesEl.className = 'mnodes';
    nodesEl.innerHTML = placed.map(function (p) { return nodeMarkup(p, sel); }).join('');
    innerEl.appendChild(nodesEl);

    boxEl.addEventListener('pointerdown', onDown);
    boxEl.addEventListener('pointermove', onMove, { passive: false });
    boxEl.addEventListener('pointerup', onUp);
    boxEl.addEventListener('pointercancel', onUp);
    boxEl.addEventListener('wheel', onWheel, { passive: false });
    boxEl.addEventListener('keydown', onKey);

    sizeBox();
    lastW = boxEl.clientWidth;
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        sizeBox();
        var w = boxEl.clientWidth || 1;
        if (Math.abs(w - lastW) < 2) return;
        lastW = w;
        if (!view.userMoved) fit();
        else apply();
      });
      ro.observe(boxEl.parentElement || boxEl);
      hostEl._ro = ro;
    }

    /* the whole path fits the box; on a phone the sheet carries the detail */
    fit();
  }

  function select(id) {
    if (!id) return;
    view.sel = id;
    if (nodesEl) {
      Array.prototype.forEach.call(nodesEl.querySelectorAll('.mnode'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-id') === id);
      });
    }
    /* keep the selected node on screen */
    var target = null;
    placed.forEach(function (p) { if (p.node.id === id) target = p; });
    if (target && boxEl) {
      var box = boxEl.clientWidth || 1;
      if (box < 620 && view.s < 1.5) { centerOn(id, 1.5); return; }
      var sx = view.x + (target.x / VB) * box * view.s;
      var sy = view.y + (target.y / VB) * box * view.s;
      var pad = 70;
      if (sx < pad || sx > box - pad || sy < pad || sy > box - pad) {
        centerOn(id, view.s);
      }
    }
  }

  function destroy() {
    if (hostEl && hostEl._ro) { try { hostEl._ro.disconnect(); } catch (e) {} }
    hostEl = boxEl = innerEl = svgEl = nodesEl = null;
    gesture = null;
    pointers = {};
  }

  return {
    render: render,
    select: select,
    fit: fit,
    centerOn: centerOn,
    focus: focus,
    zoom: function (dir) {
      if (!boxEl) return;
      var box = boxEl.clientWidth || 1;
      zoomAt(box / 2, box / 2, view.s * (dir > 0 ? 1.2 : 1 / 1.2));
    },
    destroy: destroy,
    icon: icon,
    reduced: reduced
  };
})();
