/* ============================================================================
   Gate — a password in front of the builder.

   What it is: a lock on the front door for people who have the address. What
   it is not: security against someone who goes looking. This site is static
   and its source is public, so anything here can be read and stepped around;
   the password itself is never stored anywhere, only a salted PBKDF2 hash of
   it, which is why it has to be a long one that is used nowhere else.

   The hash below is made by tools/set-password.html, on your own machine.
   Empty means no gate at all, which is how the builder behaved before.

   Loaded in <head>, before the page is drawn, so nothing of the builder shows
   before the password does. Only a page that asks for it with
   <html data-gate> is locked; tools/set-password.html and the tests load
   this file for its hashing and stay open.
   ========================================================================== */
var CBGate = (function () {
  'use strict';

  var VERIFIER = 'pbkdf2-sha256$600000$irq0G2uuYD20zuY1c6vXnw==$PCGGkfDs8xjda6Xfn0R3QyNgcTf4urEEKqJ+yoqUjqQ=';

  var KEY = 'componentry.gate.v1';
  /* OWASP's figure for PBKDF2-HMAC-SHA256. About half a second per try on a
     laptop: unnoticeable once, slow for anyone guessing against the hash. */
  var ITERATIONS = 600000;

  var root = document.documentElement;
  var gated = root.hasAttribute('data-gate') && !!VERIFIER;
  var queue = [];
  var open = !gated || remembered() === VERIFIER;

  function remembered() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  /* ------------------------------------------------------------- hashing */

  function b64(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function unb64(s) {
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function canHash() {
    return !!(window.crypto && crypto.subtle && window.TextEncoder);
  }

  /* NFC, so an "é" typed as one character and one typed as e + accent are the
     same password, whichever keyboard typed it. */
  function derive(password, salt, iterations) {
    var raw = new TextEncoder().encode(String(password).normalize('NFC'));
    return crypto.subtle.importKey('raw', raw, 'PBKDF2', false, ['deriveBits'])
      .then(function (key) {
        return crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: salt, iterations: iterations, hash: 'SHA-256' }, key, 256);
      });
  }

  function parse(v) {
    var m = /^pbkdf2-sha256\$(\d+)\$([A-Za-z0-9+\/=]+)\$([A-Za-z0-9+\/=]+)$/.exec(v || '');
    if (!m) return null;
    try { return { iterations: +m[1], salt: unb64(m[2]), hash: m[3] }; } catch (e) { return null; }
  }

  /* The line tools/set-password.html hands over: method, cost, salt, hash. */
  function make(password, iterations) {
    iterations = iterations || ITERATIONS;
    var salt = crypto.getRandomValues(new Uint8Array(16));
    return derive(password, salt, iterations).then(function (bits) {
      return 'pbkdf2-sha256$' + iterations + '$' + b64(salt) + '$' + b64(bits);
    });
  }

  function check(password, verifier) {
    var p = parse(verifier);
    if (!p || !password || !canHash()) return Promise.resolve(false);
    return derive(password, p.salt, p.iterations).then(function (bits) {
      return b64(bits) === p.hash;
    }, function () { return false; });
  }

  /* -------------------------------------------------------------- the gate */

  function ready(fn) {
    if (open) fn(); else queue.push(fn);
  }

  function unlock() {
    open = true;
    try { localStorage.setItem(KEY, VERIFIER); } catch (e) { /* open for this visit only */ }
    root.classList.remove('cb-locked');
    var g = document.querySelector('.gate');
    if (g) g.parentNode.removeChild(g);
    queue.splice(0).forEach(function (fn) { fn(); });
  }

  /* Forget this browser and start again from the gate. A reload rather than
     hiding the builder in place, so nothing of the last project is left
     sitting in the page behind the form. */
  function lock() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  }

  var MARK = '<svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true"><rect width="32" height="32" rx="8" fill="currentColor"/>' +
    '<path d="M9 11h14M9 16h9M9 21h12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>';

  function draw() {
    var main = document.createElement('main');
    main.className = 'gate';
    main.innerHTML =
      '<form class="gate__card" novalidate>' +
        '<span class="gate__mark">' + MARK + '</span>' +
        '<h1 class="gate__title">Componentry</h1>' +
        '<p class="gate__sub">Enter your password to open the builder.</p>' +
        '<label class="gate__label" for="gatePw">Password</label>' +
        '<input id="gatePw" class="gate__input" type="password" autocomplete="current-password" spellcheck="false">' +
        '<p class="gate__err" role="alert"></p>' +
        '<button class="btn btn--primary gate__go" type="submit">Unlock</button>' +
      '</form>';
    document.body.appendChild(main);

    var form = main.querySelector('form');
    var pw = main.querySelector('#gatePw');
    var err = main.querySelector('.gate__err');
    var go = main.querySelector('.gate__go');

    if (!canHash()) {
      /* Web Crypto only exists on https and localhost. Over plain http the
         gate cannot check anything, so it stays shut and says why. */
      err.textContent = 'This page has to be opened over https to unlock.';
      pw.disabled = go.disabled = true;
      return;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!pw.value) { err.textContent = 'Type your password first.'; pw.focus(); return; }
      go.disabled = true;
      go.textContent = 'Checking…';
      err.textContent = '';
      check(pw.value, VERIFIER).then(function (ok) {
        if (ok) { unlock(); return; }
        go.disabled = false;
        go.textContent = 'Unlock';
        err.textContent = 'That isn’t the password.';
        pw.value = '';
        pw.focus();
      });
    });
    pw.focus();
  }

  if (!open) {
    root.classList.add('cb-locked');
    /* Everything in <body> but the gate stays undrawn while locked. Written
       here rather than in app.css so it is in force before the first element
       of the builder is parsed, whatever order the stylesheets arrive in. */
    var st = document.createElement('style');
    st.textContent = 'html.cb-locked body > :not(.gate) { display: none !important; }';
    document.head.appendChild(st);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw);
    else draw();
  }

  return {
    ready: ready, lock: lock, make: make, check: check, parse: parse,
    ITERATIONS: ITERATIONS,
    /* Whether this page is behind the gate, and how strong its hash is. */
    enabled: gated,
    verifier: VERIFIER
  };
})();
