/* ============================================================================
   Export — assembles instances into paste-ready code, and builds the
   preview document that the sandboxed iframe renders.
   ========================================================================== */
CB.Export = (function () {
  'use strict';

  var BANNER = '<!-- Built with Componentry — self-contained, no dependencies -->';

  /* ------------------------------------------------------------ assemble */

  /* With more than one block on the page, the reset and tokens are stated once
     against the shared scope class instead of being repeated inside every
     block. The saving is large — roughly half the CSS on a five-block page —
     and the markup is unchanged either way, because every root already carries
     the scope class.

     It is emitted first, so source order still resolves ties the same way as
     when each block carried its own copy. The one situation that needs the
     per-block copies is pasting blocks into separate embeds on the same page:
     then each embed has to be self-contained, and shared:false is the answer. */
  function parts(instances, tokens, opts) {
    opts = opts || {};
    var shared = opts.shared !== false && instances.length > 1;
    var html = [], css = [], js = [];

    if (shared) css.push('/* Shared reset and design tokens — once for the page */\n' + CB.sharedCss(tokens));

    instances.forEach(function (inst) {
      var out = CB.build(inst, tokens, { omitBase: shared });
      if (out.html) html.push(out.html);
      if (out.css) css.push('/* ' + (CB.get(inst.type) || {}).name + ' */\n' + out.css);
      if (out.js) js.push(out.js);
    });

    /* The webfont under a name only these blocks use (see CB.fontSources), so
       it cannot change the host page's own text. An @import is left only for a
       stylesheet the builder could not read, and Preflight says so. */
    var fonts = CB.fontSources(tokens);
    var imports = fonts.imports.length
      ? fonts.imports.map(function (u) { return '@import url("' + u.replace(/"/g, '') + '");'; }).join('\n') + '\n\n'
      : '';
    var faces = fonts.faces.length
      ? '/* Webfont, under a name only these blocks ask for */\n' + CB.fontFaceCss(tokens) + '\n\n'
      : '';

    return {
      html: html.join('\n\n'),
      css: imports + faces + css.join('\n\n'),
      js: js.join('\n\n')
    };
  }

  /* ------------------------------------------------------ editable copy */
  /* Exported code is a one-way trip unless the project file survives. Losing
     it means rebuilding a block by hand, so the export can carry the settings
     that produced it and be pasted straight back into the editor.

     It rides in an HTML comment: browsers ignore it, and base64 keeps "--" out
     of the payload, which a comment cannot contain. Images are the reason this
     is not simply the project JSON — they are data URIs already sitting in the
     markup, and repeating them made the payload 30% of the export with nearly
     60% of that being bytes we had just written. Any value already present in
     the HTML is replaced by a hash of itself and resolved from the markup on
     the way back in, keyed by content rather than position so reordering or an
     image used twice cannot mis-map. */

  var TAG = 'cb-project';

  function fnv(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function b64(s) { return btoa(unescape(encodeURIComponent(s))); }
  function unb64(s) { return decodeURIComponent(escape(atob(s))); }

  /* Every data: URI the markup already carries, keyed by content hash. */
  function assetMap(html) {
    var map = {};
    var doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html');
    Array.prototype.forEach.call(doc.querySelectorAll('*'), function (el) {
      Array.prototype.forEach.call(el.attributes || [], function (a) {
        if (a.value && a.value.indexOf('data:') === 0) map[fnv(a.value)] = a.value;
      });
    });
    // Images can also arrive through CSS, so sweep any style text too.
    Array.prototype.forEach.call(doc.querySelectorAll('style'), function (st) {
      (st.textContent.match(/data:[^"')\s]+/g) || []).forEach(function (u) { map[fnv(u)] = u; });
    });
    return map;
  }

  function walk(v, fn) {
    if (Array.isArray(v)) return v.map(function (x) { return walk(x, fn); });
    if (v && typeof v === 'object') {
      var o = {};
      Object.keys(v).forEach(function (k) { o[k] = walk(v[k], fn); });
      return o;
    }
    return fn(v);
  }

  function payload(instances, tokens, html, name) {
    var assets = assetMap(html);
    // The faces read from an imported stylesheet are already in the CSS, and
    // the builder reads them again from the address when this is pasted back.
    var kept = {};
    Object.keys(tokens || {}).forEach(function (k) { if (k !== 'fontFaces') kept[k] = tokens[k]; });
    var data = {
      v: 1,
      name: name || '',
      tokens: kept,
      instances: instances.map(function (i) {
        return {
          uid: i.uid, cls: i.cls, type: i.type,
          props: walk(i.props, function (v) {
            if (typeof v === 'string' && v.indexOf('data:') === 0) {
              var h = fnv(v);
              if (assets[h]) return 'cb-asset:' + h;   // recoverable from the markup
            }
            return v;
          })
        };
      })
    };
    return '<!--' + TAG + ' ' + b64(JSON.stringify(data)) + '-->';
  }

  function readPayload(html) {
    var m = String(html || '').match(new RegExp('<!--' + TAG + '\\s+([A-Za-z0-9+/=]+)\\s*-->'));
    if (!m) return null;
    var data;
    try { data = JSON.parse(unb64(m[1])); } catch (e) { return null; }
    if (!data || !Array.isArray(data.instances)) return null;
    var assets = assetMap(html);
    data.instances = data.instances.map(function (i) {
      i.props = walk(i.props, function (v) {
        if (typeof v === 'string' && v.indexOf('cb-asset:') === 0) return assets[v.slice(9)] || '';
        return v;
      });
      return i;
    });
    return data;
  }

  /* -------------------------------------------------------------- minify */
  /* Deliberately conservative: strips comments and collapses runs of
     whitespace, but never touches the inside of a quoted string. */

  function minifyCss(css) {
    var out = '', i = 0, n = css.length, quote = null;
    while (i < n) {
      var ch = css[i];
      if (quote) {
        out += ch;
        if (ch === '\\') { out += css[i + 1] || ''; i += 2; continue; }
        if (ch === quote) quote = null;
        i++; continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; out += ch; i++; continue; }
      if (ch === '/' && css[i + 1] === '*') {
        var end = css.indexOf('*/', i + 2);
        i = end === -1 ? n : end + 2;
        continue;
      }
      if (/\s/.test(ch)) {
        var j = i;
        while (j < n && /\s/.test(css[j])) j++;
        var prev = out[out.length - 1], next = css[j];
        if (prev && next && !/[{};:,>~+()]/.test(prev) && !/[{};:,>~+()]/.test(next)) out += ' ';
        i = j; continue;
      }
      out += ch; i++;
    }
    return out.replace(/;}/g, '}').trim();
  }

  /* @import is only honoured as the very first rule in a stylesheet. Anything
     that wraps the CSS — the preview chrome, the full-page reset — has to be
     emitted after it, so pull the imports out and re-emit them at the top. */
  function hoistImports(css) {
    var found = [];
    var body = String(css || '').replace(/@import\s+url\([^)]*\)\s*;/gi, function (m) {
      found.push(m);
      return '';
    });
    return { imports: found.join('\n'), body: body.replace(/^\s*\n+/, '') };
  }

  function minifyJs(js) {
    // Only safe, line-level tidying — never re-writes tokens or renames anything.
    return js.split('\n')
      .map(function (l) { return l.replace(/^\s+/, ''); })
      .filter(function (l) { return l && l.indexOf('/*') !== 0 && l.indexOf('*') !== 0 && l.indexOf('//') !== 0; })
      .join('\n');
  }

  /* ------------------------------------------------------------- formats */

  function embed(p, opts) {
    opts = opts || {};
    var css = opts.minify ? minifyCss(p.css) : p.css;
    var js = opts.minify ? minifyJs(p.js) : p.js;
    var out = [];
    if (!opts.minify) out.push(BANNER);
    out.push(p.html);
    if (css.trim()) out.push('<style>\n' + css + '\n</style>');
    if (js.trim()) out.push('<script>\n' + js + '\n<\/script>');
    return out.join('\n\n');
  }

  function fullDocument(p, opts) {
    opts = opts || {};
    var title = opts.title || 'Componentry export';
    var css = opts.minify ? minifyCss(p.css) : p.css;
    var js = opts.minify ? minifyJs(p.js) : p.js;
    var split = hoistImports(css);
    return [
      '<!doctype html>',
      '<html lang="en">',
      '<head>',
      '  <meta charset="utf-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1">',
      '  <title>' + CB.esc(title) + '</title>',
      '  <style>',
      split.imports ? CB.indent(split.imports, 4) : '',
      '    html, body { margin: 0; padding: 0; }',
      CB.indent(split.body, 4),
      '  </style>',
      '</head>',
      '<body>',
      CB.indent(p.html, 2),
      '  <script>',
      CB.indent(js, 4),
      '  <\/script>',
      '</body>',
      '</html>'
    ].join('\n');
  }

  /* ------------------------------------------------------------- preview */

  function previewDoc(instances, tokens, opts) {
    opts = opts || {};
    var html = [], css = [], js = [];

    var names = opts.names || {};
    // Mirror the export's sharing decision so the canvas exercises the same
    // stylesheet the user will actually paste.
    var shared = instances.length > 1;
    if (shared) css.push(CB.sharedCss(tokens));

    /* Brings up one entry of a block that shows them one at a time, and keeps
       it up: focus inside is what already holds a slider still, so the canvas
       borrows that rather than having a second way to stop one. Entry -1 lets
       go. Defined ahead of the blocks because the one wanted on load is chosen
       as its markup arrives, before the first entry has been drawn. */
    var show = opts.show && JSON.stringify(opts.show).replace(/</g, '\\u003c');
    var showEntry = '<script>' + CB.dedent(`
      function cbShowEntry(d) {
        var pv = Array.prototype.filter.call(document.querySelectorAll(".cb-pv"), function (n) { return n.getAttribute("data-uid") === d.uid; })[0];
        var picks = pv ? pv.querySelectorAll(d.pick) : [];
        if (!picks.length) return;
        var pick = picks[d.i];
        if (pick && !pick.checked) {
          pick.checked = true;
          pick.dispatchEvent(new Event("change", { bubbles: true }));
        }
        picks[0].dispatchEvent(new Event(pick ? "focusin" : "focusout", { bubbles: true }));
      }`) + '<\/script>';

    instances.forEach(function (inst) {
      var out = CB.build(inst, tokens, { omitBase: shared });
      // A plain block wrapper: layout-neutral, but gives the preview something
      // to hit-test against so clicking a block selects it in the editor.
      var place = opts.outline && (CB.get(inst.type) || {}).place;
      html.push('<div class="cb-pv" data-uid="' + CB.attr(inst.uid) + '"' +
        (place ? ' data-place="' + CB.attr(JSON.stringify({
          frame: place.frame, image: place.image, vars: place.vars, at: place.at(Object.assign(CB.defaults(CB.get(inst.type)), inst.props))
        })) + '"' : '') +
        ' data-name="' + CB.attr(names[inst.uid] || '') + '"' +
        (inst.uid === opts.selected ? ' data-selected' : '') + '>' + out.html + '</div>' +
        (show && opts.show.uid === inst.uid ? '<script>cbShowEntry(' + show + ');<\/script>' : ''));
      if (out.css) css.push(out.css);
      if (out.js) js.push(out.js);
    });

    // The same fonts as the export, declared the same way.
    var fonts = CB.fontSources(tokens);
    if (fonts.faces.length) css.unshift(CB.fontFaceCss(tokens));
    fonts.imports.slice().reverse().forEach(function (u) {
      css.unshift('@import url("' + u.replace(/"/g, '') + '");');
    });

    var chrome = `
      html, body { margin: 0; padding: 0; }
      body {
        background: ${opts.canvas === 'dark' ? '#121110' : opts.canvas === 'grid' ? '#ffffff' : '#ffffff'};
        ${opts.canvas === 'grid' ? 'background-image: linear-gradient(#efeae4 1px, transparent 1px), linear-gradient(90deg, #efeae4 1px, transparent 1px); background-size: 24px 24px;' : ''}
        min-height: 100vh;
      }
      .cb-pv { position: relative; }
      ${opts.outline ? `
      .cb-pv::after {
        content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 99998;
        outline: 1px dashed rgba(150,105,76,.45); outline-offset: -1px;
        opacity: 0; transition: opacity .15s ease;
      }
      .cb-pv:hover::after { opacity: 1; }
      .cb-pv[data-selected]::after {
        opacity: 1; outline: 2px solid #96694c; outline-offset: -2px;
      }
      .cb-pv[data-selected]::before {
        content: attr(data-name); position: absolute; z-index: 99999;
        top: 0; left: 0; background: #96694c; color: #fff;
        font: 600 11px/1 ui-sans-serif, system-ui, sans-serif; letter-spacing: .04em;
        padding: 5px 8px; border-radius: 0 0 6px 0; pointer-events: none;
      }` : ''}
      /* The frame and corners for moving an image by hand. */
      .cb-hand {
        position: absolute; z-index: 99997; display: none; overflow: hidden;
        cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none;
      }
      .cb-pv[data-selected] .cb-hand { display: block; }
      .cb-hand.is-moving { cursor: grabbing; }
      .cb-hand i { position: absolute; box-sizing: border-box; }
      .cb-hand .cb-hand__edge { border: 1px solid #fff; outline: 1px solid #96694c; outline-offset: -2px; pointer-events: none; }
      .cb-hand .cb-hand__grip {
        width: 16px; height: 16px; border-radius: 4px;
        background: #fff; border: 2px solid #96694c; box-shadow: 0 1px 4px rgba(0,0,0,.35);
      }
      .cb-hand .cb-hand__grip::before { content: ""; position: absolute; inset: -8px; }
      .cb-empty {
        display: grid; place-items: center; min-height: 92vh; padding: 40px; text-align: center;
        font: 15px/1.7 ui-sans-serif, system-ui, sans-serif; color: #8b8078;
      }
      .cb-empty strong { display: block; font-size: 19px; color: #2b2520; margin-bottom: 8px; font-weight: 700; }`;

    var bridge = `
      document.addEventListener("click", function (e) {
        var t = e.target.closest ? e.target.closest(".cb-pv") : null;
        var link = e.target.closest && e.target.closest("a[href]");
        if (link) e.preventDefault();          /* never navigate away from the canvas */
        if (t) parent.postMessage({ cbSelect: t.getAttribute("data-uid") }, "*");
      }, true);

      window.addEventListener("message", function (e) {
        var d = e.data || {};
        if (d.cbScrollTo) {
          var n = document.querySelector('[data-uid="' + d.cbScrollTo + '"]');
          if (n) n.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if ("cbHighlight" in d) {
          Array.prototype.forEach.call(document.querySelectorAll(".cb-pv"), function (n) {
            if (n.getAttribute("data-uid") === d.cbHighlight) n.setAttribute("data-selected", "");
            else n.removeAttribute("data-selected");
          });
        }
        if (typeof d.cbRestore === "number") window.scrollTo(0, d.cbRestore);
        if (d.cbShow) cbShowEntry(d.cbShow);
      });
      ${show ? 'cbShowEntry(' + show + ');' : ''}

      /* Report scroll so the editor can hold position across preview rebuilds. */
      var lastY = -1;
      window.addEventListener("scroll", function () {
        var y = window.scrollY || document.documentElement.scrollTop;
        if (Math.abs(y - lastY) < 2) return;
        lastY = y;
        parent.postMessage({ cbScroll: y }, "*");
      }, { passive: true });

      /* ---- placing an image by hand -------------------------------------
         A block that says where its image sits (place, in its definition) can
         have it dragged and scaled here once it is selected. The pointer only
         proposes: each move goes to the editor, which writes the setting and
         sends back where that puts the image, so the panel, the canvas and the
         export are never three opinions. Sliders arrive the same way, which is
         why the image follows one while it is still being dragged. */
      Array.prototype.forEach.call(document.querySelectorAll(".cb-pv[data-place]"), function (pv) {
        var plan = JSON.parse(pv.getAttribute("data-place"));
        var frame = pv.querySelector(plan.frame), img = pv.querySelector(plan.image);
        if (!frame || !img) return;
        var small = window.matchMedia("(max-width: 640px)");
        function now() { return small.matches ? plan.at.phone : plan.at.desktop; }

        var ui = document.createElement("div");
        ui.className = "cb-hand";
        ui.setAttribute("aria-hidden", "true");
        ui.title = "Drag to move. Pull a corner to scale.";
        var edge = ui.appendChild(document.createElement("i"));
        edge.className = "cb-hand__edge";
        var grips = [[0, 0], [1, 0], [0, 1], [1, 1]].map(function (c) {
          var g = ui.appendChild(document.createElement("i"));
          g.className = "cb-hand__grip";
          g.style.cursor = c[0] === c[1] ? "nwse-resize" : "nesw-resize";
          return { el: g, x: c[0], y: c[1] };
        });
        pv.appendChild(ui);

        /* Where the picture itself is drawn, in frame pixels. With the whole
           image shown its box is usually wider or taller than what is drawn in
           it, so the size comes from the image's own proportions. */
        function drawn() {
          var at = now(), F = frame.getBoundingClientRect();
          var ar = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
          var bw = F.width * at.s, bh = F.height * at.s;
          var w = at.auto ? bw : at.fill ? Math.max(bw, bh * ar) : Math.min(bw, bh * ar);
          var h = at.auto ? img.getBoundingClientRect().height : w / ar;
          return { F: F, w: w, h: h, left: (F.width - w) * at.x, top: at.auto ? 0 : (F.height - h) * at.y };
        }
        /* The one point scaling leaves where it is. */
        function pin(d) { return { x: now().x * d.F.width, y: now().auto ? 0 : now().y * d.F.height }; }

        function layout() {
          var at = now(), P = pv.getBoundingClientRect();
          Object.keys(plan.vars).forEach(function (k) { frame.style.setProperty(plan.vars[k], at[k]); });
          var d = drawn(), a = pin(d);
          ui.style.left = d.F.left - P.left + "px";
          ui.style.top = d.F.top - P.top + "px";
          ui.style.width = d.F.width + "px";
          ui.style.height = d.F.height + "px";
          /* Where the image runs past the frame, the corners wait at its edge. */
          var l = Math.max(0, d.left), t = Math.max(0, d.top);
          var r = Math.min(d.F.width, d.left + d.w), b = Math.min(d.F.height, d.top + d.h);
          edge.style.left = l + "px"; edge.style.top = t + "px";
          edge.style.width = Math.max(0, r - l) + "px"; edge.style.height = Math.max(0, b - t) + "px";
          grips.forEach(function (g) {
            var x = g.x ? r : l, y = g.y ? b : t;
            g.el.style.left = (g.x ? x - 16 : x) + "px";
            g.el.style.top = (g.y ? y - 16 : y) + "px";
            /* A corner sitting on the fixed point has nothing to pull against. */
            g.el.style.display = Math.hypot(x - a.x, y - a.y) < 24 ? "none" : "";
          });
        }

        var drag = null;
        ui.addEventListener("pointerdown", function (e) {
          if (e.button) return;
          e.preventDefault();
          var d = drawn(), a = pin(d), at = now();
          var grip = grips.filter(function (g) { return g.el === e.target; })[0];
          drag = { grip: !!grip, px: e.clientX, py: e.clientY, d: d, s: at.s, x: at.x, y: at.y };
          if (grip) {
            /* Measured from the corner itself rather than from wherever on the
               handle it was caught, so the corner stays under the pointer. */
            var E = edge.getBoundingClientRect();
            drag.ax = d.F.left + a.x;
            drag.ay = d.F.top + a.y;
            drag.cx = (grip.x ? E.right : E.left) - drag.ax;
            drag.cy = (grip.y ? E.bottom : E.top) - drag.ay;
          }
          /* So a drag carries on outside the canvas. A pointer made by a test
             cannot be captured, and losing that is no reason to lose the drag. */
          try { ui.setPointerCapture(e.pointerId); } catch (err) {}
          ui.classList.toggle("is-moving", !grip);
        });
        function say(v, done) {
          v.uid = pv.getAttribute("data-uid");
          v.first = !drag.said;
          drag.said = true;
          v.phone = small.matches;
          v.done = !!done;
          parent.postMessage({ cbPlace: v }, "*");
        }
        ui.addEventListener("pointermove", function (e) {
          if (!drag) return;
          if (drag.grip) {
            var s = drag.s * Math.hypot(drag.cx + e.clientX - drag.px, drag.cy + e.clientY - drag.py) /
              (Math.hypot(drag.cx, drag.cy) || 1);
            /* 100% is the size people are usually reaching for. */
            if (Math.abs(s - 1) < .015) s = 1;
            drag.last = { scaled: true, s: Math.max(.05, Math.min(3, s)) };
          } else {
            var roomX = drag.d.F.width - drag.d.w, roomY = drag.d.F.height - drag.d.h;
            var slide = function (from, by, room) {
              if (Math.abs(room) < 1) return from;
              var to = Math.max(0, Math.min(1, from + by / room));
              return Math.abs(to - .5) * Math.abs(room) < 6 ? .5 : to;
            };
            drag.last = { x: slide(drag.x, e.clientX - drag.px, roomX), y: slide(drag.y, e.clientY - drag.py, roomY) };
          }
          say(drag.last);
        });
        function drop() {
          if (!drag) return;
          if (drag.last) say(drag.last, true);
          drag = null;
          ui.classList.remove("is-moving");
        }
        ui.addEventListener("pointerup", drop);
        ui.addEventListener("pointercancel", drop);

        window.addEventListener("message", function (e) {
          var d = e.data && e.data.cbPlaceAt;
          if (!d || d.uid !== pv.getAttribute("data-uid")) return;
          plan.at = d.at;
          layout();
        });
        img.addEventListener("load", layout);
        window.addEventListener("resize", layout);
        /* A block that reveals itself on scroll is still moving when this first
           runs, so it is measured again as it arrives. */
        window.addEventListener("scroll", function () { if (!drag) layout(); }, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(layout).observe(pv);
        layout();
      });

      /* ---- motion, on a clock you control -------------------------------
         A scroll-driven reveal is only ever seen in passing, and only in the
         direction you happened to scroll. That makes it the one thing in the
         editor you cannot actually look at: it has already happened, and
         nothing puts it back. Judging a stagger by scrolling up and down
         guessing is not judging it.

         So the editor can borrow every scroll-driven animation onto the
         document clock, where it can be played, scrubbed and played again.
         Their real timelines are kept and handed back on release, so this
         only ever changes what you are looking at, never what you export. */
      var cbHeld = null;

      /* Except motion that only means anything at the scroll position driving
         it. A parallax photo held anywhere else just shows its own edge, so
         those layers say so and stay on the scroll. */
      function cbScrollDriven() {
        return document.getAnimations().filter(function (a) {
          var el = a.effect && a.effect.target;
          return a.timeline && a.timeline !== document.timeline &&
                 !(el && el.closest && el.closest("[data-cb-scroll-tied]"));
        });
      }

      function cbHold() {
        if (cbHeld) return cbHeld;
        cbHeld = cbScrollDriven().map(function (a) {
          var rec = { a: a, timeline: a.timeline, timing: a.effect.getTiming() };
          try {
            a.timeline = document.timeline;
            a.effect.updateTiming({ duration: 1200, delay: 0, endDelay: 0, iterations: 1, fill: "both" });
            a.pause();
          } catch (err) { rec.failed = true; }
          return rec;
        });
        return cbHeld;
      }

      function cbRelease() {
        if (!cbHeld) return;
        cbHeld.forEach(function (r) {
          try {
            r.a.effect.updateTiming(r.timing);
            r.a.timeline = r.timeline;
          } catch (err) {}
        });
        cbHeld = null;
      }

      window.addEventListener("message", function (e) {
        var d = e.data || {};
        if (typeof d.cbScrub === "number") {
          cbHold().forEach(function (r) { if (!r.failed) { r.a.pause(); r.a.currentTime = d.cbScrub * 1200; } });
        }
        if (d.cbPlay) {
          cbHold().forEach(function (r) {
            if (r.failed) return;
            r.a.currentTime = 0;
            r.a.play();
          });
        }
        if (d.cbReleaseMotion) cbRelease();
      });

      /* Tell the editor whether there is any motion here to control, so the
         control can stay out of the way on a canvas that has none. */
      function cbReport() {
        parent.postMessage({ cbMotionCount: cbHeld ? cbHeld.length : cbScrollDriven().length }, "*");
      }
      cbReport();
      setTimeout(cbReport, 400);`;

    var body = html.length ? html.join('\n') :
      '<div class="cb-empty"><div><strong>Nothing on the canvas yet</strong>' +
      'Pick a component from the library on the left to get started.</div></div>';

    return [
      '<!doctype html><html lang="en"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<style>' + (function () {
        var split = hoistImports(css.join('\n'));
        return (split.imports ? split.imports + '\n' : '') + chrome + '\n' + split.body;
      })() + '</style>',
      '</head><body>',
      showEntry,
      body,
      '<script>' + js.join('\n') + '\n' + bridge + '<\/script>',
      '</body></html>'
    ].join('\n');
  }

  /* --------------------------------------------------------------- notes */

  var PLATFORMS = {
    generic: {
      name: 'Generic HTML embed',
      format: 'embed',
      note: 'Works anywhere you can paste raw HTML. Markup, styles and script travel together in one block.'
    },
    wordpress: {
      name: 'WordPress',
      format: 'embed',
      note: 'Add a <strong>Custom HTML</strong> block and paste. Avoid the Classic editor’s Visual tab — it strips &lt;script&gt; tags. If your security plugin blocks inline script, use the separate tabs and enqueue the JS instead.'
    },
    squarespace: {
      name: 'Squarespace',
      format: 'embed',
      note: 'Drop in a <strong>Code Block</strong> and paste. Code blocks do not execute script while you are still in edit mode — save and preview the live page to see behaviour.'
    },
    webflow: {
      name: 'Webflow',
      format: 'separate',
      /* Webflow counts characters, and stops at 50,000 of them. This was
         50 * 1024, which let an export 1,200 characters over the limit
         through without a word. */
      cap: 50000,
      note: 'Use an <strong>Embed</strong> element for the HTML. Webflow caps a single embed at 50,000 characters, so put the CSS in Page Settings → Custom Code (head) and the JS before &lt;/body&gt;.'
    },
    wix: {
      name: 'Wix',
      format: 'document',
      note: 'Wix runs HTML embeds inside a sandboxed iframe, so paste the <strong>full document</strong>. The block cannot resize itself — set the element height manually to match.'
    },
    shopify: {
      name: 'Shopify',
      format: 'embed',
      note: 'Paste into a <strong>Custom Liquid</strong> section, or save as a section file in your theme. Wrap any literal <code>{{</code> or <code>{%</code> in <code>{% raw %}</code> — none of these exports contain them.'
    },
    hubspot: {
      name: 'HubSpot',
      format: 'separate',
      note: 'Use a <strong>Rich text / HTML</strong> module for the markup, then add CSS and JS in the template’s linked stylesheet and JS file for caching.'
    }
  };

  return {
    parts: parts,
    payload: payload,
    readPayload: readPayload,
    embed: embed,
    fullDocument: fullDocument,
    previewDoc: previewDoc,
    minifyCss: minifyCss,
    minifyJs: minifyJs,
    PLATFORMS: PLATFORMS
  };
})();


