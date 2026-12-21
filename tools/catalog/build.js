// Builds docs/Componentry-Component-Catalog.pdf from content.js and the pictures
// shoot.js took, plus a PNG of every page in out/pages for checking:
//   node tools/catalog/shoot.js && node tools/catalog/build.js
// Names come from the tool itself, and the build stops if a registered block has
// no write-up, a listed one no longer exists, or a "No JavaScript" mark is not
// true of what the block exports.
const { chromium, openTool, OUT: DIR } = require('./tool.js');
const fs = require('fs'), path = require('path');
const C = require('./content.js');
const meta = JSON.parse(fs.readFileSync(path.join(DIR, 'shots', 'meta.json'), 'utf8'));
const PDF = process.argv[2] || path.resolve(__dirname, '../../docs/Componentry-Component-Catalog.pdf');
const URL_TOOL = 'componentry-dev.github.io';
const DATE = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

(async () => {
  const b = await chromium.launch();
  const ctl = await openTool(b);
  const names = await ctl.evaluate(() => { const o = {}; CB.all().forEach(d => { o[d.id] = d.name; }); return o; });
  const listed = [].concat.apply([], C.categories.map(c => c.ids));
  const missing = Object.keys(names).filter(id => listed.indexOf(id) < 0);
  const stale = listed.filter(id => !names[id] || !C.blocks[id] || !meta[id]);
  if (missing.length || stale.length || listed.length !== new Set(listed).size) {
    console.error('catalog out of step with the tool', { missing, stale }); process.exit(2);
  }
  const N = listed.length;
  const noJs = new Set(C.noJs);
  const scripted = await ctl.evaluate(() => CB.all().filter(d => CB.build({ uid: 'u', cls: 'cb-u', type: d.id, props: CB.defaults(d) }, CB.DEFAULT_TOKENS).js.trim()).map(d => d.id));
  const wrong = C.noJs.filter(id => scripted.includes(id));
  if (wrong.length) { console.error('marked "No JavaScript" but exports a script:', wrong.join(', ')); process.exit(2); }

  /* A block shorter than the 16:10 frame is letterboxed. The bands take the
     colors of its own top and bottom edges, so a dark banner stays dark
     rather than sitting between pale bars. */
  const shotIds = Object.keys(meta);
  const edges = await ctl.evaluate(async (imgs) => {
    const out = {};
    for (const [id, src] of imgs) {
      const im = new Image(); im.src = src; await im.decode();
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      function row(y) {
        const d = x.getImageData(0, y, im.width, 1).data; let r = 0, g = 0, bl = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; n++; }
        r /= n; g /= n; bl /= n;
        /* An edge of several colors (a row of tiles) has no one color to
           continue, so its band is plain white instead of their average. */
        let dev = 0;
        for (let i = 0; i < d.length; i += 4) dev += Math.abs(d[i] - r) + Math.abs(d[i + 1] - g) + Math.abs(d[i + 2] - bl);
        if (dev / n > 60) return 'rgb(255,255,255)';
        return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(bl) + ')';
      }
      out[id] = [row(1), row(im.height - 2)];
    }
    return out;
  }, shotIds.map(id => [id, 'data:image/jpeg;base64,' + fs.readFileSync(path.join(DIR, 'shots', id + '.jpg')).toString('base64')]));

  /* ---------- pieces ---------- */
  let pageNo = 0;
  const pages = [];
  function page(cls, body, footer) {
    pageNo++;
    pages.push(`<section class="page ${cls}">${body}${footer === false ? '' :
      `<footer><span>Componentry · Component Catalog</span><span>${pageNo}</span></footer>`}</section>`);
  }
  function shot(id, extra) {
    const m = meta[id];
    const short = m.h / m.w < 10 / 16 - 0.01;
    const band = short ? ` style="background: linear-gradient(${edges[id][0]} 50%, ${edges[id][1]} 50%)"` : '';
    return `<div class="shot${short ? ' short' : ''}${extra ? ' ' + extra : ''}"${band}><img src="shots/${id}.jpg" alt=""></div>`;
  }
  function card(id) {
    const c = C.blocks[id];
    return `<article class="card">${shot(id)}
      <div class="head"><h3>${esc(names[id])}</h3>${noJs.has(id) ? '<span class="badge"><i></i>No JavaScript</span>' : ''}</div>
      <p class="desc">${esc(c.desc)}</p>
      <p class="use"><b>Use it for</b>${esc(c.use)}</p>
      <p class="opts"><b>Options</b>${esc(c.opts)}</p></article>`;
  }
  function tipCard(t) {
    return `<article class="card tip"><div class="tipbox"><p class="tiptitle">${esc(t.title)}</p><p>${esc(t.text)}</p></div></article>`;
  }
  function chips(ids) { return ids.map(id => `<span class="chip">${esc(names[id])}</span>`).join('<span class="arrow">→</span>'); }

  /* ---------- cover ---------- */
  const collage = ['hero-slider', 'card-grid', 'territory-map', 'calculator', 'footage-type', 'bento-grid'];
  page('cover', `
    <div class="cover-top">
      <p class="kicker">Componentry</p>
      <h1>Component<br>Catalog</h1>
      <p class="lede">${N} ready-made, on-brand blocks for building southwire.com pages.</p>
    </div>
    <div class="collage">${collage.map(id => shot(id)).join('')}</div>
    <div class="cover-foot"><span>${DATE}</span><span>${URL_TOOL}</span></div>`, false);

  /* ---------- what's in the kit ---------- */
  const phones = ['hero-slider', 'card-grid', 'calculator', 'territory-map'];
  page('intro', `
    <p class="eyebrow">Start here</p>
    <h2>What's in the kit</h2>
    <p class="lead">Componentry builds the sections of a southwire.com page: banners, product showcases, FAQs, maps,
      calculators and more. You fill in fields, see the result as you type, and paste the finished block into SmartEdit.
      Every block is already on brand.</p>

    <h4>How it works</h4>
    <ol class="steps4">
      <li><b>Pick</b>Start from a page template, or add blocks one at a time.</li>
      <li><b>Edit</b>Change words, photos, colors and settings in the side panel. No code.</li>
      <li><b>Preview</b>Check desktop and phone, light and dark, before anything goes live.</li>
      <li><b>Paste</b>Export the block and paste it into SmartEdit.</li>
    </ol>

    <h4>Built into every block</h4>
    <div class="facts">
      <div><b>On brand</b>Southwire copper, Open Sans type, matching corners and spacing, from one set of brand settings.</div>
      <div><b>Works on phones</b>Every block rearranges itself for small screens and touch.</div>
      <div><b>Accessible</b>Keyboard and screen-reader support, pause buttons for motion, and calmer motion for people who ask for it.</div>
      <div><b>Safe to paste</b>A block's styles stay inside the block, so it can't break the rest of the page.</div>
      <div><b>Fast</b>Images load as you reach them, and videos only load when someone presses play.</div>
      <div><b>Light or dark</b>One switch moves a block, or a whole page, between light and dark.</div>
    </div>

    <h4>On a phone</h4>
    <div class="phones">${phones.map(id => `<figure><div class="phone"><img src="shots/${id}-phone.jpg" alt=""></div><figcaption>${esc(names[id])}</figcaption></figure>`).join('')}</div>

    <div class="legend">
      <p><span class="badge"><i></i>No JavaScript</span> Works with no scripts at its default settings, so it keeps working even if a CMS removes them.</p>
      <p class="small">Screenshots show sample content. Names, copy and figures in them are placeholders, not Southwire data.</p>
    </div>`);

  /* ---------- at a glance ---------- */
  page('index', `
    <p class="eyebrow">Index</p>
    <h2>All ${N} blocks at a glance</h2>
    <div class="glance">${C.categories.map(c => `
      <div class="gcat"><h4>${esc(c.name)} <span>${c.ids.length}</span></h4>
        <ul>${c.ids.map(id => `<li>${esc(names[id])}${noJs.has(id) ? '<i title="No JavaScript"></i>' : ''}</li>`).join('')}</ul></div>`).join('')}
    </div>
    <p class="small glance-note"><i class="dot"></i> No JavaScript needed at default settings.</p>`);

  /* ---------- components, two cards a row, two rows a page ---------- */
  const rows = [];
  C.categories.forEach(c => {
    const cells = c.ids.map(card);
    if (cells.length % 2 && c.tip) cells.push(tipCard(c.tip));
    for (let i = 0; i < cells.length; i += 2) {
      rows.push({ head: i === 0 ? c : null, cells: cells.slice(i, i + 2) });
    }
  });
  function catHead(c) {
    return `<header class="cat"><p class="eyebrow">${c.ids.length} blocks</p><h2>${esc(c.name)}</h2><p>${esc(c.intro)}</p></header>`;
  }
  for (let i = 0; i < rows.length; i += 2) {
    const two = rows.slice(i, i + 2);
    let body = two.map(r => (r.head ? catHead(r.head) : '') + `<div class="row">${r.cells.join('')}</div>`).join('');
    if (two.length === 1) {
      body += `<div class="shared"><h4>Every block also lets you</h4>
        <ul><li>Follow the page's light or dark scheme, or set its own</li><li>Change corner rounding, spacing and heading size</li>
        <li>Hide it on phones, or on desktop</li><li>Fade or slide it in as it scrolls into view</li>
        <li>Give it an anchor for links that jump straight to it</li><li>Paste it twice on one page without the two clashing</li></ul></div>`;
    }
    page('blocks', body);
  }

  /* ---------- templates ---------- */
  page('templates', `
    <p class="eyebrow">Putting pages together</p>
    <h2>Page templates</h2>
    <p class="lead">Four starters sit above the block list in the tool. Each drops in a ready arrangement you can edit down.</p>
    <div class="starters">${C.starters.map(s => `<div class="starter"><h4>${esc(s.name)}</h4><p>${esc(s.blurb)}</p><div class="chips">${chips(s.blocks)}</div></div>`).join('')}</div>
    <h4 class="ideas-h">Page ideas for southwire.com</h4>
    <div class="ideas">${C.ideas.map(s => `<div class="idea"><h5>${esc(s.name)}${s.note ? ` <span>${esc(s.note)}</span>` : ''}</h5><div class="chips">${chips(s.blocks)}</div></div>`).join('')}</div>
    <div class="start"><b>Try it</b><span>Open <u>${URL_TOOL}</u>, pick a starter, and change the words and photos. Nothing is published until you paste it.</span></div>`);

  /* ---------- document ---------- */
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Componentry Component Catalog</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: 8.5in 11in; margin: 0; }
:root { --copper: #96694c; --deep: #6f4c37; --ink: #141210; --muted: #6b625a; --line: #e4ddd5; --subtle: #f7f4f1; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; }
body { font-family: "Open Sans", "Segoe UI", Arial, sans-serif; color: var(--ink); -webkit-print-color-adjust: exact; print-color-adjust: exact; font-size: 9.5pt; line-height: 1.45; }
.page { width: 8.5in; height: 11in; position: relative; overflow: hidden; padding: 0.55in 0.6in 0.75in; break-after: page; page-break-after: always; }
.page:last-child { break-after: auto; page-break-after: auto; }
footer { position: absolute; left: 0.6in; right: 0.6in; bottom: 0.38in; display: flex; justify-content: space-between; font-size: 7.5pt; color: var(--muted); border-top: 1px solid var(--line); padding-top: 6px; }
h1, h2, h3, h4, h5, p { margin: 0; }
.eyebrow { font-size: 7.5pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--copper); margin-bottom: 4px; }
h2 { font-size: 22pt; font-weight: 800; letter-spacing: -.02em; line-height: 1.1; }
h4 { font-size: 10pt; font-weight: 700; margin: 0.24in 0 0.1in; }
.lead { font-size: 11pt; line-height: 1.5; color: #3a332d; margin-top: 0.12in; max-width: 6.6in; }
.small { font-size: 8pt; color: var(--muted); }
.badge { display: inline-flex; align-items: center; gap: 5px; font-size: 7pt; font-weight: 600; color: var(--deep); background: #f3ebe4; border-radius: 99px; padding: 2px 8px 2px 6px; white-space: nowrap; }
.badge i, .glance li i, .dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--copper); }

/* cover */
.cover { background: var(--ink); color: #fff; padding: 0.62in 0.75in 0.55in; display: flex; flex-direction: column; }
.cover .kicker { font-size: 9pt; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #c9a27f; }
.cover h1 { font-size: 48pt; font-weight: 800; line-height: .98; letter-spacing: -.035em; margin-top: 0.16in; }
.cover .lede { font-size: 14pt; color: #d6cdc4; margin-top: 0.18in; line-height: 1.4; }
.collage { margin-top: 0.38in; display: grid; grid-template-columns: 1fr 1fr; gap: 0.16in; }
.collage .shot { border-radius: 8px; border: 1px solid #3a332d; }
.cover-foot { margin-top: auto; display: flex; justify-content: space-between; font-size: 9pt; color: #a99c90; border-top: 1px solid #3a332d; padding-top: 10px; }

/* screenshots */
.shot { aspect-ratio: 16 / 10; overflow: hidden; border-radius: 6px; border: 1px solid var(--line); background: var(--subtle); display: flex; align-items: flex-start; }
.shot.short { align-items: center; }
.shot img { display: block; width: 100%; height: auto; }

/* intro */
.steps4 { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.16in; counter-reset: s; }
.steps4 li { counter-increment: s; font-size: 8.5pt; color: #3a332d; border-top: 2px solid var(--copper); padding-top: 8px; }
.steps4 li::before { content: counter(s); display: block; font-size: 18pt; font-weight: 800; color: var(--copper); line-height: 1; margin-bottom: 4px; }
.steps4 b, .facts b { display: block; font-size: 9.5pt; color: var(--ink); margin-bottom: 2px; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.14in 0.2in; font-size: 8.5pt; color: #3a332d; }
.facts div { background: var(--subtle); border-radius: 6px; padding: 9px 11px; }
.phones { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.25in; }
.phones figure { margin: 0; text-align: center; }
.phone { border: 5px solid var(--ink); border-radius: 16px; overflow: hidden; height: 2.55in; background: #fff; }
.phone img { width: 100%; display: block; }
.phones figcaption { font-size: 8pt; color: var(--muted); margin-top: 5px; }
.legend { margin-top: 0.2in; border-top: 1px solid var(--line); padding-top: 0.12in; display: grid; gap: 4px; font-size: 8.5pt; }

/* at a glance */
.glance { margin-top: 0.3in; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.3in 0.3in; }
.gcat h4 { margin: 0 0 6px; font-size: 11pt; border-bottom: 2px solid var(--copper); padding-bottom: 5px; display: flex; justify-content: space-between; }
.gcat h4 span { color: var(--copper); }
.gcat ul { list-style: none; padding: 0; margin: 0; }
.gcat li { font-size: 9.5pt; padding: 4px 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: center; }
.glance-note { margin-top: 0.25in; display: flex; align-items: center; gap: 6px; }

/* component pages */
.cat { margin-bottom: 0.16in; }
.cat h2 { font-size: 19pt; }
.cat > p:last-child { font-size: 9.5pt; color: var(--muted); margin-top: 3px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.3in; margin-bottom: 0.26in; }
.card { display: flex; flex-direction: column; }
.card .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 9px; }
.card h3 { font-size: 12pt; font-weight: 700; letter-spacing: -.01em; }
.card .desc { margin-top: 4px; font-size: 9pt; color: #3a332d; }
.card .use, .card .opts { margin-top: 5px; font-size: 8.3pt; color: var(--muted); }
.card .use b, .card .opts b { display: block; font-size: 7pt; letter-spacing: .1em; text-transform: uppercase; color: var(--copper); margin-bottom: 1px; }
.card.tip { justify-content: flex-start; }
.tipbox { background: var(--subtle); border-left: 3px solid var(--copper); border-radius: 6px; padding: 14px 16px; font-size: 9pt; color: #3a332d; }
.tiptitle { font-weight: 700; color: var(--ink); margin-bottom: 4px; font-size: 10pt; }
.shared { background: var(--subtle); border-radius: 8px; padding: 0.18in 0.22in; }
.shared h4 { margin: 0 0 6px; }
.shared ul { margin: 0; padding-left: 16px; columns: 2; column-gap: 0.3in; font-size: 9pt; color: #3a332d; }
.shared li { margin-bottom: 3px; }

/* templates */
.starters { margin-top: 0.2in; display: grid; grid-template-columns: 1fr 1fr; gap: 0.16in; }
.starter { border: 1px solid var(--line); border-radius: 8px; padding: 11px 13px; }
.starter h4 { margin: 0; font-size: 11pt; }
.starter p { font-size: 8.5pt; color: var(--muted); margin: 2px 0 7px; }
.chips { display: flex; flex-wrap: wrap; align-items: center; gap: 3px 4px; }
.chip { font-size: 7.5pt; font-weight: 600; background: #f3ebe4; color: var(--deep); border-radius: 4px; padding: 2px 6px; }
.arrow { font-size: 7pt; color: #b9aca0; }
.ideas-h { margin-top: 0.28in; }
.ideas { display: grid; gap: 7px; }
.idea { display: grid; grid-template-columns: 1.75in 1fr; gap: 10px; align-items: center; border-bottom: 1px solid var(--line); padding-bottom: 7px; }
.idea h5 { font-size: 9.5pt; font-weight: 700; }
.idea h5 span { display: block; font-weight: 400; font-size: 8pt; color: var(--muted); }
.start { margin-top: 0.25in; background: var(--ink); color: #e9e3dd; border-radius: 8px; padding: 13px 16px; display: flex; gap: 14px; align-items: baseline; font-size: 9.5pt; }
.start b { color: #c9a27f; font-size: 10pt; white-space: nowrap; }
.start u { text-decoration: none; color: #fff; font-weight: 600; }
</style></head><body>${pages.join('\n')}</body></html>`;

  const file = path.join(DIR, 'catalog.html');
  fs.writeFileSync(file, html);
  const p = await b.newPage({ viewport: { width: 816, height: 1056 } });
  await p.goto('file:///' + file.replace(/\\/g, '/'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const font = await p.evaluate(() => document.fonts.check('700 12px "Open Sans"'));
  // Nothing may spill past a page: compare each page's content to its box.
  const spill = await p.evaluate(() => Array.from(document.querySelectorAll('.page')).map((pg, i) => {
    const r = pg.getBoundingClientRect(), foot = pg.querySelector('footer, .cover-foot');
    const limit = foot ? foot.getBoundingClientRect().top - (foot.matches('footer') ? 4 : 16) : r.bottom;
    let worst = 0;
    pg.querySelectorAll('.collage, .row, .shared, .ideas, .start, .legend, .glance, .starters, .phones').forEach(el => { worst = Math.max(worst, el.getBoundingClientRect().bottom - limit); });
    return worst > 0 ? (i + 1) + ': ' + Math.round(worst) + 'px' : null;
  }).filter(Boolean));
  await p.pdf({ path: PDF, width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true });
  fs.mkdirSync(path.join(DIR, 'pages'), { recursive: true });
  const els = await p.$$('.page');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(DIR, 'pages', 'p' + String(i + 1).padStart(2, '0') + '.png') });
  console.log('pages', els.length, '| Open Sans loaded', font, '| overflow', spill.length ? spill.join(', ') : 'none');
  console.log('pdf', PDF, (fs.statSync(PDF).size / 1024 / 1024).toFixed(1) + ' MB');
  await b.close();
  if (spill.length || !font) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
