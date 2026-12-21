// What both catalog scripts share: a browser, and the tool itself opened in it.
// Playwright is not a dependency of Componentry, which has none. Point
// PLAYWRIGHT at any copy of it if it is not installed where Node looks.
const path = require('path');
exports.OUT = path.join(__dirname, 'out');
exports.chromium = (function () {
  const tries = [process.env.PLAYWRIGHT, 'playwright', path.resolve(__dirname, '../../../sitecheck/node_modules/playwright')].filter(Boolean);
  for (const t of tries) { try { return require(t).chromium; } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } }
  throw new Error('Playwright was not found. Install it anywhere, then run: PLAYWRIGHT=/path/to/node_modules/playwright node ' + path.basename(process.argv[1]));
})();
exports.openTool = async function (browser) {
  const p = await browser.newPage();
  await p.goto('file:///' + encodeURI(path.resolve(__dirname, '../../test/gallery.html').replace(/\\/g, '/')));
  await p.waitForFunction(() => window.CB && CB.Export && window.CBProbe);
  return p;
};
