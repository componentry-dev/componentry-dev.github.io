// Screenshots for the component catalog: every block built through the real
// export path with the Southwire tokens, light scheme, reduced motion (so
// reveals and counters show their finished state), cropped to the block and
// at most 16:10. Sample copy from samples.js replaces defaults that describe
// the tool itself; blocks that ship empty use the probes' sample data. Thin
// bars are shown above a hero, as they sit on a page. Also a few phone-width
// shots for the intro page. Name blocks to redo only those:
//   node tools/catalog/shoot.js image news
const { chromium, openTool, OUT: BASE } = require('./tool.js');
const fs = require('fs'), path = require('path');
const SAMPLES = require('./samples.js');
const OUT = path.join(BASE, 'shots');
const only = process.argv.slice(2);
const PHONES = ['hero-slider', 'card-grid', 'calculator', 'territory-map'];
const WITH = { announcement: 'hero-slider', 'jump-links': 'split-hero' };
/* Full-width banners are shown tall enough to fill the frame. At their own
   height the bands above and below never quite matched the photo's edges. */
const FILL = {
  'hero-slider': { height: 800 }, 'parallax-banner': { height: 800 }, 'video-hero': { height: 800 },
  'cta-banner': { pad: 300 }
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const ctl = await openTool(b);
  const ids = (await ctl.evaluate(() => CB.all().map(d => d.id))).filter(id => !only.length || only.includes(id));
  const meta = {};

  async function shoot(id, width, height, file) {
    const html = await ctl.evaluate(([id, samples, pair, fill]) => {
      const ph = { '@ph': CB.ph(1600, 900, '', '#96694c', '#2b241f'), '@ph2': CB.ph(1600, 900, '', '#3a332d', '#12100e'), '@ph3': CB.ph(1600, 900, '', '#c9a27f', '#6f4c37') };
      function fix(v) {
        if (ph[v]) return ph[v];
        if (Array.isArray(v)) return v.map(fix);
        if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach(k => { o[k] = fix(v[k]); }); return o; }
        return v;
      }
      function props(id) {
        const d = CB.get(id);
        const p = Object.assign(CB.defaults(d), CBProbe.sampleFor(id), fix(samples[id] || {}), fill[id]);
        Object.keys(fill[id] || {}).forEach(k => { if (!d.props.some(f => f.k === k)) throw new Error(id + ' has no setting called ' + k); });
        if (p.posterAll) { p.items = p.items.map(it => Object.assign({}, it, { poster: p.posterAll })); delete p.posterAll; }
        return p;
      }
      const inst = [{ uid: 'u1', cls: 'cb-' + id + '-cat1', type: id, props: props(id) }];
      if (pair) inst.push({ uid: 'u2', cls: 'cb-' + pair + '-cat2', type: pair, props: props(pair) });
      return CB.Export.fullDocument(CB.Export.parts(inst, CB.DEFAULT_TOKENS, {}), {});
    }, [id, SAMPLES, width > 600 ? WITH[id] : null, width > 600 ? FILL : {}]);
    const ctx = await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce', colorScheme: 'light' });
    const p = await ctx.newPage();
    // Nothing from video hosts: every video block here has its own poster.
    await p.route(/ytimg\.com|youtube\.com|vimeocdn\.com|vimeo\.com/, r => r.abort());
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts && document.fonts.ready);
    await p.waitForTimeout(700);
    const box = await p.evaluate(() => {
      const els = Array.from(document.querySelectorAll('[class*="-cat1"], [class*="-cat2"]')).filter(e => /\bcb-[\w-]+-cat[12]\b/.test(e.className));
      const top = Math.min.apply(null, els.map(e => e.getBoundingClientRect().top)) + scrollY;
      const bottom = Math.max.apply(null, els.map(e => e.getBoundingClientRect().bottom)) + scrollY;
      return { y: Math.max(0, top), h: bottom - top };
    });
    const h = Math.min(Math.round(width * (width > 600 ? 10 / 16 : 1.8)), Math.ceil(box.h));
    await p.screenshot({ path: file, type: 'jpeg', quality: 84, clip: { x: 0, y: box.y, width: width, height: Math.max(40, h) }, fullPage: true });
    await ctx.close();
    return { h: Math.max(40, h), full: Math.ceil(box.h), errors };
  }

  const jobs = ids.map(id => ({ id, w: 1280, h: 900, name: id }))
    .concat(ids.filter(id => PHONES.includes(id)).map(id => ({ id, w: 390, h: 844, name: id + '-phone' })));
  const total = jobs.length;
  let bad = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let j; (j = jobs.shift());) {
      const r = await shoot(j.id, j.w, j.h, path.join(OUT, j.name + '.jpg'));
      meta[j.name] = { w: j.w, h: r.h };
      if (r.errors.length) { bad++; console.log(j.name, 'ERROR', r.errors[0]); }
    }
  }));
  console.log(total + ' pictures in ' + OUT + (bad ? ', ' + bad + ' with page errors' : ''));
  const prev = fs.existsSync(path.join(OUT, 'meta.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'meta.json'), 'utf8')) : {};
  fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(Object.assign(prev, meta), null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
