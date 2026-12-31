// Zero-dependency structural smoke test: node tests/smoke.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (f) => readFileSync(join(root, f), 'utf8');
const html = read('index.html');
const checks = [];
function check(name, fn) {
  try { const detail = fn(); checks.push({ name, ok: true, detail }); }
  catch (e) { checks.push({ name, ok: false, detail: e.message }); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

check('single h1', () => assert((html.match(/<h1\b/g) || []).length === 1, 'expected exactly one h1'));

check('unique ids', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert(ids.length === new Set(ids).size, 'duplicate ids');
  return ids.length + ' ids';
});

check('internal anchors resolve', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  const missing = anchors.filter(a => !ids.has(a));
  assert(missing.length === 0, 'missing: ' + missing.join(', '));
  return anchors.length + ' anchors';
});

check('local assets exist', () => {
  const refs = new Set();
  for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) refs.add(m[1]);
  for (const m of html.matchAll(/\bsrcset="([^"]+)"/g)) m[1].split(',').forEach(s => refs.add(s.trim().split(/\s+/)[0]));
  for (const m of html.matchAll(/\bdata-full="([^"]+)"/g)) refs.add(m[1]);
  const local = [...refs].filter(r => !/^(https?:|mailto:|tel:|#|data:)/.test(r));
  const missing = local.filter(r => !existsSync(join(root, r)));
  assert(missing.length === 0, 'missing: ' + missing.join(', '));
  return local.length + ' refs';
});

check('JSON-LD parses', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(blocks.length === 3, 'expected 3 blocks');
  return blocks.map(m => JSON.parse(m[1])['@type']).join(', ');
});

check('FAQ structured data matches the visible FAQ exactly', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const faq = blocks.find(o => o['@type'] === 'FAQPage');
  assert(faq, 'missing FAQPage block');
  const faqHtml = (html.match(/<div class="faq">([\s\S]*?)<\/div>/) || [])[1] || '';
  const visible = [...faqHtml.matchAll(/<details class="qa"><summary>([^<]*)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)]
    .map(m => ({ name: m[1], text: m[2].replace(/<[^>]*>/g, '').trim() }));
  assert(visible.length > 0, 'no visible FAQ items parsed');
  assert(faq.mainEntity.length === visible.length, 'FAQ count differs from visible page');
  for (const item of visible) {
    const match = faq.mainEntity.find(q => q.name === item.name);
    assert(match, 'structured FAQ missing visible question: ' + item.name);
    assert(match.acceptedAnswer.text === item.text, 'structured answer differs from visible: ' + item.name);
  }
  return visible.length + ' questions, text matched';
});

check('no inline style attributes', () => assert(!/\sstyle="/.test(html), 'inline style found'));

check('strict script and style sources', () => {
  const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
  assert(/default-src 'self'/.test(csp), 'default-src not self');
  assert(/script-src 'self'/.test(csp), 'script-src not self');
  assert(/style-src 'self'(?! 'unsafe-inline')/.test(csp), 'style-src allows unsafe-inline');
  assert(/img-src 'self'(?! data:)/.test(csp), 'img-src allows data: URLs');
  assert(/frame-src 'none'/.test(csp), 'external frames allowed');
  assert(/object-src 'none'/.test(csp), 'object plugins allowed');
  return 'self-only scripts, styles and images; no frames or plugins';
});

check('no dead reveal/parallax hooks', () => {
  const loadedCss = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map(m => m[1]);
  const css = loadedCss.map(f => read(f)).join('\n');
  for (const token of ['data-reveal', 'js-reveal', 'hero-parallax', 'basket-count']) {
    assert(!html.includes(token) && !css.includes(token), token + ' still present');
  }
  return 'none';
});

check('no dead gallery/rack hooks in markup or scripts', () => {
  const loadedJs = [...html.matchAll(/<script src="([^"]+\.js)"/g)].map(m => m[1]);
  const js = loadedJs.map(f => read(f)).join('\n');
  for (const token of ['gallery-more', 'photo-grid', 'data-rack', 'rack-add', 'visit-status']) {
    assert(!html.includes(token) && !js.includes(token), token + ' still present');
  }
  return 'none';
});

check('CSS braces balanced', () => {
  const files = readdirSync(root).filter(f => f.endsWith('.css'));
  for (const f of files) {
    const s = read(f);
    assert((s.match(/{/g) || []).length === (s.match(/}/g) || []).length, f + ' unbalanced');
  }
  return files.length + ' files';
});

check('loaded JS parses', () => {
  const files = [...html.matchAll(/<script src="([^"]+\.js)"/g)].map(m => m[1]);
  for (const f of files) execFileSync(process.execPath, ['--check', join(root, f)], { stdio: 'ignore' });
  return files.join(', ');
});

check('manifest branding', () => {
  const m = JSON.parse(read('site.webmanifest'));
  assert(m.name === 'Honeybee House Tearoom', 'name mismatch');
  return m.name + ' / ' + m.short_name;
});

check('404 page is branded and self-contained', () => {
  const p = read('404.html');
  assert(/<title>Page not found — Honeybee House Tearoom<\/title>/.test(p), 'title mismatch');
  assert((p.match(/<h1\b/g) || []).length === 1, 'expected one h1');
  assert(!/https?:\/\//.test(p) && !/<(?:script|link)[^>]+(?:src|href)=/.test(p), 'external asset found');
  assert(/name="robots" content="noindex/.test(p), 'missing noindex');
  return 'branded, no external assets, noindex';
});

check('pre-launch indexing block in place', () => {
  assert(/name="robots" content="noindex/.test(html), 'homepage missing noindex');
  const r = read('robots.txt');
  assert(/User-agent: \*/.test(r) && /Disallow: \//.test(r), 'robots.txt does not disallow crawling');
  assert(!/Allow: \//.test(r), 'robots.txt still allows crawling');
  assert(/Sitemap: https:\/\/[^\s]+\/sitemap\.xml/.test(r), 'sitemap not declared');
  const s = read('sitemap.xml');
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
  assert(s.includes(canonical), 'sitemap URL differs from canonical');
  return 'homepage noindex, robots.txt disallows all, sitemap declared and consistent';
});

check('social preview and theme are consistent', () => {
  const png = readFileSync(join(root, 'og-image.png'));
  assert(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, 'og-image.png is not 1200x630');
  const manifest = JSON.parse(read('site.webmanifest'));
  const meta = (html.match(/name="theme-color" content="([^"]+)"/) || [])[1];
  assert(manifest.theme_color === meta, 'manifest theme_color differs from meta theme-color');
  assert(manifest.background_color === meta, 'manifest background_color differs from theme');
  const source = read('assets/share-source.html');
  assert(source.includes('#3c5a48') && !/#315d78|#315e7b/.test(source), 'share illustration still uses the old blue palette');
  assert(!/blue floral cup/i.test(source), 'share illustration label still says blue');
  for (const icon of manifest.icons) {
    const p = join(root, icon.src);
    assert(existsSync(p), 'manifest icon missing: ' + icon.src);
    if (icon.type === 'image/png') {
      const b = readFileSync(p);
      assert(b.readUInt32BE(16) + 'x' + b.readUInt32BE(20) === icon.sizes, 'icon size mismatch: ' + icon.src);
    }
  }
  const notFound = read('404.html');
  assert(/name="theme-color" content="#f9f9f3"/.test(notFound), '404 theme-color missing');
  return '1200x630 image; theme #' + meta.slice(1) + '; green illustration; icons resolve';
});

check('framing defence present', () => {
  const guard = /window\.top!==window\.self/;
  assert(guard.test(read('app.js')), 'app.js missing frame guard');
  assert(guard.test(read('404.html')), '404.html missing frame guard');
  return 'client-side guard in both pages';
});

check('unreferenced source modules removed', () => {
  for (const f of ['direction.css', 'visit-collection.css', 'visit-collection.js']) {
    assert(!existsSync(join(root, f)), f + ' still present');
  }
  return '3 modules removed';
});

check('coffee-grid image sizes match the layout', () => {
  const grid = (html.match(/<div class="coffee-grid">([\s\S]*?)<\/div>/) || [])[1] || '';
  const imgs = [...grid.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  assert(imgs.length === 3, 'expected 3 coffee-grid images');
  const sizes = imgs.map(t => (t.match(/\bsizes="([^"]+)"/) || [])[1] || '');
  assert(sizes[0] === '(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), (max-width: 1440px) calc(100vw - 128px), 1312px', 'full-width figure sizes do not match the layout');
  for (const s of sizes.slice(1)) assert(s === '(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 40px), (max-width: 1440px) calc(50vw - 80px), 640px', 'two-column figure sizes do not match the layout');
  assert(!/45vw, 400px/.test(html), 'stale sizes hint still present');
  return '3 images: full-width and half-width slots match the CSS breakpoints';
});

check('booking progress is an accessible group', () => {
  const progress = (html.match(/<div class="form-progress"[^>]*>/) || [])[0] || '';
  assert(/role="group"/.test(progress), 'form-progress needs role="group" for its aria-label');
  assert(/aria-label="How a table request works"/.test(progress), 'form-progress label missing');
  const steps = [...((html.match(/<div class="form-progress"[\s\S]*?<\/div>/) || [''])[0]).matchAll(/<span([^>]*)>/g)].map(m => m[1]);
  assert(steps.length === 3, 'expected 3 progress steps');
  assert(/aria-current="step"/.test(steps[0]), 'first step should carry aria-current="step"');
  assert(!/aria-current/.test(steps[1]) && !/aria-current/.test(steps[2]), 'only the current step should carry aria-current');
  const app = read('app.js');
  assert(/steps\[0\]\.removeAttribute\('aria-current'\)/.test(app) && /steps\[1\]\.setAttribute\('aria-current','step'\)/.test(app), 'app.js does not move aria-current to step 2');
  const unroled = [...html.matchAll(/<div\b[^>]*aria-label="[^"]*"[^>]*>/g)].map(m => m[0]).filter(t => !/\brole="/.test(t));
  assert(unroled.length === 0, 'aria-label on unroled div: ' + unroled.join(' | '));
  return 'role=group, aria-current=step on step 1, moved to step 2 in app.js';
});

check('design pass: numeral facts, progress numerals and dark theme', () => {
  const stats = [...html.matchAll(/<strong class="stat">([^<]+)<\/strong><span>([^<]+)<\/span>/g)].map(m => [m[1], m[2]]);
  assert(stats.length === 3, 'expected 3 numeral facts, got ' + stats.length);
  assert(stats.some(s => s[0] === '09:15–16:15' && s[1] === 'Wednesday to Saturday'), 'hours numeral fact missing');
  assert(stats.some(s => s[0] === '38' && s[1] === 'Station Road, Llanishen'), 'address numeral fact missing');
  const progress = (html.match(/<div class="form-progress"[\s\S]*?<\/div>/) || [''])[0];
  assert((progress.match(/<b>\d<\/b>/g) || []).length === 3, 'progress steps lack numeral markup');
  const tokens = read('tokens.css');
  assert(/@media \(prefers-color-scheme: dark\)/.test(tokens), 'dark theme tokens missing');
  assert(/--color-paper: oklch\(17%/.test(tokens), 'dark paper token missing');
  assert(/@media \(prefers-color-scheme: dark\)/.test(read('base.css')), 'dark image and weight rules missing');
  assert(/name="theme-color" media="\(prefers-color-scheme: dark\)"/.test(html), 'dark theme-color meta missing');
  return '3 numeral facts, 3 progress numerals, dark theme tokens + meta';
});

check('first coffee-grid figure uses a 16:9 crop', () => {
  const grid = (html.match(/<div class="coffee-grid">([\s\S]*?)<\/div>/) || [])[1] || '';
  const first = (grid.match(/<img\b[^>]*>/) || [''])[0];
  assert(/coffee-together-16x9-480\.jpg 480w, assets\/photos\/responsive\/coffee-together-16x9-960\.jpg 960w, assets\/photos\/responsive\/coffee-together-16x9-1440\.jpg 1440w/.test(first), 'first figure srcset is not the 16:9 set');
  assert(/data-full="assets\/photos\/responsive\/coffee-together-16x9-1440\.jpg"/.test(first), 'viewer does not open the 16:9 crop');
  const w = Number((first.match(/\swidth="(\d+)"/) || [])[1] || 0), h = Number((first.match(/\sheight="(\d+)"/) || [])[1] || 0);
  assert(w > 0 && h > 0 && Math.abs(w / h - 16 / 9) < 0.01, 'first figure width/height is not 16:9: ' + w + 'x' + h);
  for (const f of ['assets/photos/responsive/coffee-together-16x9-480.jpg', 'assets/photos/responsive/coffee-together-16x9-960.jpg', 'assets/photos/responsive/coffee-together-16x9-1440.jpg']) assert(existsSync(join(root, f)), 'missing ' + f);
  assert(!/sizes="[^"]*"[^>]*data-full="[^"]*coffee-together-1440\.jpg"/.test(grid), 'portrait coffee-together file still referenced');
  return '16:9 srcset, 1440x810 box, data-full crop';
});

check('stylesheets load without an @import chain', () => {
  const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map(m => m[1]);
  const iTokens = links.indexOf('tokens.css'), iBase = links.indexOf('base.css'), iSite = links.indexOf('site.css');
  assert(iTokens >= 0 && iBase >= 0, 'tokens.css and base.css must be linked directly in the page');
  assert(iTokens < iSite && iBase < iSite, 'tokens.css and base.css must come before site.css');
  for (const f of links) assert(!/@import\b/.test(read(f)), f + ' still uses @import');
  return links.length + ' stylesheets linked directly, no @import';
});

check('404 back link is root-relative and the orphan asset is gone', () => {
  const p = read('404.html');
  assert(/<a class="btn btn-primary" href="\/honeybee-house-tearoom\/">/.test(p), '404 back link is not root-relative');
  assert(!/href="\.\/"/.test(p), '404 still links to ./ (loops on a trailing-slash 404 URL)');
  assert(!existsSync(join(root, 'assets/visit-illustration.svg')), 'orphan visit-illustration.svg still present');
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
  assert(canon.endsWith('/honeybee-house-tearoom/'), '404 path no longer matches the canonical path: ' + canon);
  return '404 → /honeybee-house-tearoom/; orphan svg removed';
});

check('theme colour matches the porcelain ground', () => {
  const meta = (html.match(/name="theme-color" content="([^"]+)"/) || [])[1];
  assert(meta === '#f9f9f3', 'page theme-color is not the porcelain ground: ' + meta);
  const m = JSON.parse(read('site.webmanifest'));
  assert(m.theme_color === '#f9f9f3' && m.background_color === '#f9f9f3', 'manifest theme/background is not the porcelain ground');
  const p = read('404.html');
  assert(p.includes('prefers-color-scheme:dark'), '404 has no dark scheme');
  assert(p.includes('--base:#f9f9f3'), '404 ground is not porcelain');
  return 'theme-color #f9f9f3 on page, manifest and 404; 404 dark scheme present';
});

check('quick-actions bar steps aside in the booking section', () => {
  const css = read('finishing.css'), js = read('refinement.js');
  assert(/body\.bar-off \.mobile-bar\s*\{[^}]*visibility:\s*hidden/.test(css), 'no hidden state for the mobile bar');
  assert(/classList\.toggle\('bar-off'/.test(js), 'no observer toggling bar-off');
  assert(/getElementById\('book'\)/.test(js), 'observer is not bound to the booking section');
  return 'bar-off hides the mobile bar while #book crosses the middle of the viewport';
});

let failed = 0;
for (const c of checks) {
  console.log((c.ok ? 'PASS ' : 'FAIL ') + c.name + (c.detail ? ' — ' + c.detail : ''));
  if (!c.ok) failed++;
}
console.log('\n' + (checks.length - failed) + '/' + checks.length + ' checks passed');
process.exit(failed ? 1 : 0);
