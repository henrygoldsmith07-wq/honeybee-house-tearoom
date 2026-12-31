// One scripted check for the recurring miss classes. node tests/audit.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (f) => readFileSync(join(root, f), 'utf8');
const pages = ['index.html', '404.html'];
const cssFiles = readdirSync(root).filter((f) => f.endsWith('.css'));
const jsFiles = readdirSync(root).filter((f) => f.endsWith('.js'));
const html = pages.map(read).join('\n');
const manifest = read('site.webmanifest');
const corpus = html + '\n' + cssFiles.map(read).join('\n') + '\n' + jsFiles.map(read).join('\n') + '\n' + manifest;
const BASE = '/honeybee-house-tearoom/';
// Kept on purpose: the full-size source photographs, plus the portrait coffee-together derivatives the 16:9 figure replaced (both sets stay until a decision on deleting them).
const KNOWN_UNREFERENCED = new Set(['assets/photos/coffee-beans.jpg', 'assets/photos/coffee-cup.jpg', 'assets/photos/coffee-together.jpg', 'assets/photos/responsive/coffee-together-480.jpg', 'assets/photos/responsive/coffee-together-960.jpg', 'assets/photos/responsive/coffee-together-1440.jpg']);

const results = [];
const assert = (ok, msg) => { if (!ok) throw new Error(msg); };
function check(name, fn) {
  try { const detail = fn(); results.push({ ok: true, name, detail }); }
  catch (e) { results.push({ ok: false, name, detail: e.message }); }
}

function localPath(url) {
  if (!url || /^(https?:|tel:|mailto:|data:|javascript:|#)/.test(url)) return null;
  let u = url.split('#')[0].split('?')[0];
  if (!u) return null;
  if (u.startsWith(BASE)) u = u.slice(BASE.length);
  else if (u.startsWith('/')) return null;
  return decodeURIComponent(u);
}
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

check('every local reference resolves to a file', () => {
  const urls = new Set();
  for (const m of html.matchAll(/(?:href|src|data-full)="([^"]+)"/g)) urls.add(m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) urls.add(part.trim().split(/\s+/)[0]);
  for (const m of corpus.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) urls.add(m[2]);
  const missing = [];
  let n = 0;
  for (const u of urls) {
    const p = localPath(u);
    if (!p) continue;
    n++;
    if (!existsSync(join(root, p))) missing.push(p);
  }
  assert(missing.length === 0, 'missing references: ' + missing.join(', '));
  return n + ' local references resolve';
});

check('no orphan files under assets/', () => {
  const files = walk(join(root, 'assets')).map((p) => relative(root, p).split('\\').join('/')).filter((f) => /\.(jpg|jpeg|png|svg|webp|woff2|woff|ico)$/.test(f));
  const orphans = files.filter((f) => !corpus.includes(f) && !KNOWN_UNREFERENCED.has(f));
  assert(orphans.length === 0, 'unreferenced assets: ' + orphans.join(', '));
  return files.length + ' asset files, all referenced';
});

check('in-page anchors have targets', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const dead = new Set();
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) dead.add(m[1]);
  assert(dead.size === 0, 'anchors without a target: ' + [...dead].join(', '));
  return ids.size + ' ids, every #anchor resolves';
});

check('images carry alt text, dimensions and usable sources', () => {
  const bad = [];
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1] || '';
    if (!/\salt=/.test(tag)) bad.push('no alt: ' + src);
    if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) bad.push('no dimensions: ' + src);
    const ss = (tag.match(/\ssrcset="([^"]+)"/) || [])[1];
    if (ss) for (const part of ss.split(',')) {
      const p = localPath(part.trim().split(/\s+/)[0]);
      if (p && !existsSync(join(root, p))) bad.push('missing srcset file: ' + p);
    }
  }
  assert(bad.length === 0, bad.join('; '));
  return 'every img has alt, width, height and existing srcset files';
});

check('sections are named', () => {
  const parts = html.split(/<section\b/).slice(1);
  const bad = [];
  for (const p of parts) {
    const head = p.slice(0, p.indexOf('>') + 1);
    if (/aria-labelledby=|aria-label=/.test(head)) continue;
    if (!/<h[1-4][\s>]/.test(p)) bad.push(head.slice(0, 60));
  }
  assert(bad.length === 0, 'unnamed sections: ' + bad.join(' | '));
  return parts.length + ' sections carry a label or a heading';
});

function parseTokens() {
  const css = read('tokens.css');
  const at = css.indexOf('@media (prefers-color-scheme: dark)');
  const grab = (s) => {
    const o = {};
    for (const m of s.matchAll(/--(color-[\w-]+):\s*(oklch\([^;]+\)|#[0-9a-fA-F]{3,8})/g)) o[m[1]] = m[2];
    return o;
  };
  return { light: grab(css.slice(0, at)), dark: grab(css.slice(at)) };
}
function oklchToLinear(str) {
  const m = str.match(/oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)/);
  if (!m) throw new Error('not an oklch colour: ' + str);
  const L = +m[1] / 100, C = +m[2], H = (+m[3] * Math.PI) / 180;
  const a = C * Math.cos(H), b = C * Math.sin(H);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ ** 3, mm = m_ ** 3, s = s_ ** 3;
  const cl = (x) => Math.min(1, Math.max(0, x));
  return [
    cl(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s),
    cl(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s),
    cl(-0.0041960863 * l - 0.7034186147 * mm + 1.7076147010 * s),
  ];
}
const luminance = (v) => { const [r, g, b] = oklchToLinear(v); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const A = luminance(a), B = luminance(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); };
const toHex = (v) => '#' + oklchToLinear(v).map((x) => Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055))).map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0')).join('');

check('theme colour matches the ground token', () => {
  const { light, dark } = parseTokens();
  const metas = [...html.matchAll(/<meta name="theme-color"(?: media="\(prefers-color-scheme: dark\)")? content="([^"]+)"/g)].map((m) => m[1]);
  assert(metas.length >= 2, 'expected light and dark theme-color metas');
  const wantLight = toHex(light['color-paper']);
  const wantDark = toHex(dark['color-paper']);
  assert(metas.includes(wantLight), 'light theme-color ' + wantLight + ' not present (' + metas.join(',') + ')');
  assert(metas.includes(wantDark), 'dark theme-color ' + wantDark + ' not present (' + metas.join(',') + ')');
  return 'theme-color ' + wantLight + ' / ' + wantDark;
});

check('token pairs meet AA contrast in both themes', () => {
  const { light, dark } = parseTokens();
  const pairs = [
    ['color-ink', 'color-paper'], ['color-ink-2', 'color-paper'], ['color-muted', 'color-paper'],
    ['color-ink', 'color-paper-2'], ['color-ink', 'color-paper-3'], ['color-accent-ink', 'color-accent'],
    ['color-field-ink', 'color-field'], ['color-accent', 'color-paper'], ['color-error', 'color-paper'],
  ];
  const bad = [];
  let low = 99;
  for (const [theme, t] of [['light', light], ['dark', dark]]) {
    for (const [a, b] of pairs) {
      assert(t[a] && t[b], theme + ' is missing ' + a + ' or ' + b);
      const r = contrast(t[a], t[b]);
      low = Math.min(low, r);
      if (r < 4.5) bad.push(theme + ' ' + a + '/' + b + ' ' + r.toFixed(2));
    }
  }
  assert(bad.length === 0, 'below AA: ' + bad.join(', '));
  return pairs.length * 2 + ' pairs, lowest ' + low.toFixed(2) + ':1';
});

check('no stylesheet uses an @import chain', () => {
  const bad = cssFiles.filter((f) => /@import\b/.test(read(f)));
  assert(bad.length === 0, 'uses @import: ' + bad.join(', '));
  return cssFiles.length + ' stylesheets linked directly';
});

let failed = 0;
for (const r of results) {
  console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + ' — ' + r.detail);
  if (!r.ok) failed++;
}
console.log(failed ? '\n' + failed + ' audit check(s) failed' : '\n' + results.length + '/' + results.length + ' audit checks passed');
process.exit(failed ? 1 : 0);
