#!/usr/bin/env node
// Opens a page in the Chrome or Edge you already have, takes screenshots,
// and counts the things that make a page look broken or AI-generated.
//
//   node check.mjs page.html
//   node check.mjs http://localhost:3000 --design DESIGN.md --out shots
//
// No packages to install. Needs Node 22+.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };
// Long pages are cut into pieces, because models shrink very tall images until they are unreadable.
const PIECE = { desktop: 2400, mobile: 1600 };
const MAX_PIECES = 4;

function fail(message) {
  console.error(`check.mjs: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const args = { target: null, design: null, out: null, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') args.json = true;
    else if (a === '--design' || a === '--out') {
      const value = argv[++i];
      if (!value) fail(`${a} needs a value`);
      args[a.slice(2)] = value;
    } else if (a.startsWith('--')) fail(`unknown option ${a}`);
    else if (args.target) fail('give one page at a time');
    else args.target = a;
  }
  if (!args.target) fail('usage: node check.mjs <page.html or URL> [--design DESIGN.md] [--out folder] [--json]');
  return args;
}

function findBrowser() {
  const env = process.env;
  const candidates = [
    env.CHROME_PATH,
    ...[env.ProgramFiles, env['ProgramFiles(x86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((root) => [
      join(root, 'Google/Chrome/Application/chrome.exe'),
      join(root, 'Microsoft/Edge/Application/msedge.exe'),
    ]),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ];
  return candidates.find((p) => p && existsSync(p));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch(browserPath) {
  const profile = mkdtempSync(join(tmpdir(), 'art-director-'));
  const child = spawn(browserPath, [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--hide-scrollbars',
    '--mute-audio',
    'about:blank',
  ], { stdio: 'ignore' });

  let spawnError = null;
  child.on('error', (e) => { spawnError = e; });
  const exited = new Promise((r) => child.on('exit', r));

  const close = async () => {
    child.kill();
    await Promise.race([exited, sleep(3000)]);
    // Windows can hold files for a moment after the browser exits.
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 200 }); } catch {}
  };

  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    if (spawnError) break;
    if (existsSync(portFile)) {
      const [port, path] = readFileSync(portFile, 'utf8').trim().split('\n');
      if (port && path) return { url: `ws://127.0.0.1:${port}${path}`, close };
    }
    await sleep(100);
  }
  await close();
  throw new Error(`could not start ${browserPath}${spawnError ? `: ${spawnError.message}` : ''}`);
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, no) => {
    ws.onopen = ok;
    ws.onerror = () => no(new Error('could not connect to the browser'));
  });
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.no(new Error(`${p.method}: ${msg.error.message}`));
      else p.ok(msg.result);
    } else listeners.forEach((fn) => fn(msg));
  };
  ws.onclose = () => pending.forEach((p) => p.no(new Error('the browser closed early')));
  return {
    on: (fn) => listeners.push(fn),
    send: (method, params = {}, sessionId) => new Promise((ok, no) => {
      pending.set(++id, { ok, no, method });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    }),
    close: () => ws.close(),
  };
}

// Runs inside the page. Must not use anything from outside its own body.
function inspectPage(planned) {
  const MAX_EXAMPLES = 4;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();
  // Painting one pixel turns any CSS color (oklch, color-mix, names) into RGBA.
  const rgba = (css) => {
    if (!colorCache.has(css)) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      colorCache.set(css, { r, g, b, a: a / 255 });
    }
    return colorCache.get(css);
  };
  const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
  const hsl = ({ r, g, b }) => {
    const [R, G, B] = [r / 255, g / 255, b / 255];
    const max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min, l = (max + min) / 2;
    if (!d) return { h: 0, s: 0, l };
    const s = d / (1 - Math.abs(2 * l - 1));
    let h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
    h *= 60;
    return { h: h < 0 ? h + 360 : h, s, l };
  };
  const luminance = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => {
    const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const blend = (top, under) => ({
    r: Math.round(top.r * top.a + under.r * (1 - top.a)),
    g: Math.round(top.g * top.a + under.g * (1 - top.a)),
    b: Math.round(top.b * top.a + under.b * (1 - top.a)),
    a: 1,
  });
  const near = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) <= 12;
  const plannedColors = planned.colors.map(rgba);
  const isPlanned = (c) => plannedColors.some((p) => near(p, c));

  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const label = (el) => {
    const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    return `<${el.tagName.toLowerCase()}${cls}>${text ? ` "${text.slice(0, 40)}${text.length > 40 ? '…' : ''}"` : ''}`;
  };

  const all = [...document.body.querySelectorAll('*')].filter((el) => !el.closest('svg') || el.tagName.toLowerCase() === 'svg');
  const shown = all.filter(visible);
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
  const textEls = shown.filter((el) => ownText(el) && !['SCRIPT', 'STYLE', 'NOSCRIPT', 'OPTION'].includes(el.tagName));

  const findings = [];
  const add = (group, id, title, els, fix) => {
    if (!els.length) return;
    const examples = [...new Set(els.map((e) => (typeof e === 'string' ? e : label(e))))].slice(0, MAX_EXAMPLES);
    findings.push({ group, id, title, count: els.length, examples, fix });
  };

  // ---- Broken ----
  add('broken', 'images', 'Images that do not load',
    [...document.images].filter((i) => i.complete && !i.naturalWidth && (i.currentSrc || i.getAttribute('src'))).map((i) => i.getAttribute('src').slice(0, 80)),
    'Fix the path or remove the image.');

  const firstLink = shown.find((el) => el.tagName === 'A');
  const deadLinks = shown.filter((el) => {
    if (el.tagName !== 'A' || !el.hasAttribute('href')) return false;
    const href = el.getAttribute('href').trim();
    // Jumping to the top is normal for the logo (the first link) and for "Back to top". For "Privacy" it is a dead link.
    if (['', '#', '#top'].includes(href)) return el !== firstLink && !/\b(top|home)\b/i.test(el.innerText || el.getAttribute('aria-label') || '');
    if (!href.startsWith('#')) return false;
    let id = href.slice(1);
    try { id = decodeURIComponent(id); } catch {}
    return !document.getElementById(id) && !document.getElementsByName(id).length;
  });
  add('broken', 'dead-links', 'Links that go nowhere', deadLinks,
    'Point them at something real, or remove them. Often these are menu items nobody asked for.');

  // Contrast is only judged on flat backgrounds. Text over images or gradients is left to the screenshot.
  const backgroundOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== 'none' || Number(s.opacity) < 1) return null;
      const c = rgba(s.backgroundColor);
      if (c.a > 0) layers.push(c);
      if (c.a === 1) break;
      if (n !== document.body && ['absolute', 'fixed'].includes(s.position)) return null;
    }
    return layers.reverse().reduce((under, top) => blend(top, under), { r: 255, g: 255, b: 255, a: 1 });
  };
  const lowContrast = [];
  for (const el of textEls) {
    if (el.closest(':disabled, [aria-disabled="true"]')) continue;
    const s = getComputedStyle(el);
    const bg = backgroundOf(el);
    if (!bg || s.webkitTextFillColor !== s.color) continue;
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const ratio = contrast(blend(rgba(s.color), bg), bg);
    if (ratio < (large ? 3 : 4.5)) lowContrast.push(`${label(el)} is ${ratio.toFixed(1)}:1`);
  }
  add('broken', 'contrast', 'Text that is hard to read (low contrast)', lowContrast,
    'Darken or lighten the text to 4.5:1, or 3:1 for large text.');

  // ---- Generic ----
  add('generic', 'tiny-text', 'Text smaller than 13px',
    textEls.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 12.95),
    'Raise to 13px or more, or delete it if nobody would miss it.');

  // Weighted by length, so a few small captions don't count against a page with readable paragraphs.
  const smallText = textEls.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 15.95);
  const letterCount = (els) => els.reduce((n, el) => n + ownText(el).length, 0);
  const smallShare = letterCount(smallText) / (letterCount(textEls) || 1);
  if (smallShare > 0.5) {
    add('generic', 'small-main-text', 'Most of the text is smaller than 16px',
      [`${Math.round(smallShare * 100)}% of the letters on the page`],
      'Set main text at 16px or more. Keep smaller sizes for captions and notes.');
  }

  // One repeated word is normal (a "Copy" button). Several usually mean the same list is on the page three times.
  const places = {};
  for (const el of textEls) {
    const t = ownText(el).replace(/\s+/g, ' ');
    if (!el.closest('td, th, option') && (t.match(/\p{L}/gu) || []).length >= 4) places[t.toLowerCase()] = (places[t.toLowerCase()] || 0) + 1;
  }
  const repeats = Object.entries(places).filter(([, n]) => n >= 3);
  if (repeats.length >= 4) {
    add('generic', 'repeats', 'The same items shown 3 or more times',
      repeats.map(([t, n]) => `"${t.slice(0, 40)}" (${n} times)`),
      'Show each thing once: keep the most useful version, or merge them.');
  }

  const isCaps = (el) => {
    const t = ownText(el);
    const letters = t.replace(/[^\p{L}]/gu, '');
    if (letters.length < 4) return false;
    if (getComputedStyle(el).textTransform === 'uppercase') return true;
    return letters === letters.toUpperCase() && letters !== letters.toLowerCase() && (/\s/.test(t) || letters.length > 5);
  };
  add('generic', 'all-caps', 'ALL CAPS labels', textEls.filter(isCaps), 'Use sentence case.');

  const headings = shown.filter((el) => /^H[12]$/.test(el.tagName));
  add('generic', 'eyebrows', 'Small label sitting above a heading',
    headings.map((h) => h.previousElementSibling).filter((p) => {
      if (!p || !visible(p) || /^(H\d|NAV|HEADER|IMG|PICTURE|VIDEO|FORM|UL|OL|BUTTON)$/.test(p.tagName)) return false;
      const t = (p.innerText || '').trim();
      const next = p.nextElementSibling;
      return t && t.length <= 48 && parseFloat(getComputedStyle(p).fontSize) < parseFloat(getComputedStyle(next).fontSize) * 0.6;
    }),
    'Delete it, or work the information into the heading.');

  const pictograph = /\p{Extended_Pictographic}/u;
  const plainSymbols = /[©®™↔↕↩↪▶◀☑✔✖]/gu;
  add('generic', 'emoji', 'Emoji used as icons or decoration',
    textEls.filter((el) => pictograph.test(ownText(el).replace(plainSymbols, ''))),
    'Remove, or use one consistent set of line icons.');

  const isPurple = (c) => { const { h, s, l } = hsl(c); return c.a > 0.15 && h >= 235 && h <= 315 && s > 0.35 && l > 0.2 && l < 0.9; };
  const stops = (value) => (value.match(/(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi) || []).map(rgba);
  add('generic', 'purple-gradient', 'Purple or violet gradients',
    shown.concat(document.body).filter((el) => {
      const bg = getComputedStyle(el).backgroundImage;
      return bg.includes('gradient(') && stops(bg).some((c) => isPurple(c) && !isPlanned(c));
    }),
    'Use a flat color from DESIGN.md.');

  add('generic', 'gradient-text', 'Gradient-filled text',
    textEls.filter((el) => { const s = getComputedStyle(el); return s.backgroundClip === 'text' && s.backgroundImage.includes('gradient('); }),
    'Use one solid color.');

  add('generic', 'glow', 'Colored glows',
    shown.filter((el) => {
      const s = getComputedStyle(el).boxShadow;
      if (s === 'none') return false;
      return s.split(/,(?![^(]*\))/).some((part) => {
        const c = stops(part)[0];
        const px = (part.replace(/(?:rgba?|oklch|oklab|color)\([^()]*\)/g, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
        return c && c.a > 0.12 && hsl(c).s > 0.4 && hsl(c).l > 0.25 && px[2] >= 16;
      });
    }),
    'Remove, or use a soft neutral shadow.');

  const isCard = (el) => {
    if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA|IMG|SVG|LABEL|SPAN|CODE|KBD)$/i.test(el.tagName)) return false;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (parseFloat(s.borderTopLeftRadius) < 6 || r.width < 140 || r.height < 60) return false;
    return s.boxShadow !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].every((d) => parseFloat(s[`border${d}Width`]) > 0 && rgba(s[`border${d}Color`]).a > 0);
  };
  const cards = shown.filter(isCard);
  add('generic', 'nested-cards', 'Cards inside cards',
    cards.filter((el) => cards.some((other) => other !== el && other.contains(el))),
    'Keep the outer box and separate the inside with space or a thin line.');

  const pageBg = [document.body, document.documentElement].map((el) => rgba(getComputedStyle(el).backgroundColor)).find((c) => c.a > 0) || { r: 255, g: 255, b: 255, a: 1 };
  const bgHsl = hsl(pageBg);
  if (bgHsl.l > 0.84 && bgHsl.l < 0.995 && bgHsl.h >= 20 && bgHsl.h <= 65 && bgHsl.s > 0.15) {
    add('generic', 'beige', 'Beige or cream page background', [`${hex(pageBg)}${isPlanned(pageBg) ? ' (in DESIGN.md)' : ''}`],
      'Keep it only if DESIGN.md says why it fits this product and not others. Otherwise pick a color from the product\'s world.');
  }

  const family = (el) => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
  const count = (list) => Object.entries(list.reduce((m, k) => ((m[k] = (m[k] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
  const families = count(textEls.map(family));
  if (families.length > 2) {
    add('generic', 'fonts', 'More than 2 font families', families.map(([f, n]) => `${f} (${n} elements)`), 'Keep two at most.');
  }
  const sizes = count(textEls.map((el) => `${Math.round(parseFloat(getComputedStyle(el).fontSize) * 10) / 10}px`));
  if (sizes.length > 8) {
    const sorted = sizes.map(([s]) => s).sort((a, b) => parseFloat(a) - parseFloat(b));
    findings.push({ group: 'generic', id: 'sizes', title: 'Too many font sizes', count: sizes.length, examples: [sorted.join(', ')], fix: 'Merge the ones that are nearly the same, down to 8 or fewer. Use weight and color to separate the rest.' });
  }

  // ---- Off plan: only when DESIGN.md names colors or fonts ----
  if (planned.colors.length) {
    const used = [];
    for (const el of shown.concat(document.body)) {
      const s = getComputedStyle(el);
      const seen = [s.backgroundColor];
      if (ownText(el)) seen.push(s.color);
      if (parseFloat(s.borderTopWidth) > 0) seen.push(s.borderTopColor);
      seen.map(rgba).filter((c) => c.a > 0.98 && !isPlanned(c)).forEach((c) => used.push(hex(c)));
    }
    const strays = count(used);
    add('offplan', 'stray-colors', 'Colors that are not in DESIGN.md', strays.map(([c, n]) => `${c} (${n} places)`), 'Swap for a planned color, or add it to the plan on purpose.');
  }
  if (planned.text) {
    const generic = /^(system-ui|-apple-system|BlinkMacSystemFont|sans-serif|serif|monospace|ui-\w+(-\w+)?|inherit)$/i;
    add('offplan', 'stray-fonts', 'Fonts that are not in DESIGN.md',
      families.filter(([f]) => !generic.test(f) && !planned.text.toLowerCase().includes(f.toLowerCase())).map(([f, n]) => `${f} (${n} elements)`),
      'Swap for a planned font.');
  }

  return { findings, textCount: textEls.length };
}

// Runs inside the page, at both sizes. Finds text wider or taller than the box that cuts it off.
function inspectClipping() {
  const cutBy = (el, box) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (['auto', 'scroll'].includes(s.overflowX) || ['auto', 'scroll'].includes(s.overflowY)) return false;
      if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') return false;
      if (s.position === 'fixed') return false;
      const clips = s.clipPath !== 'none' || ['hidden', 'clip'].includes(s.overflowX);
      const r = n.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false; // text hidden on purpose for screen readers
      if (clips && box.right > r.left && box.left < r.right && (box.right > r.right + 3 || box.left < r.left - 3)) return true;
    }
    return false;
  };
  const hits = new Set();
  for (const el of document.body.querySelectorAll('*')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'OPTION'].includes(el.tagName) || el.closest('svg')) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== 3 || !node.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      if ([...range.getClientRects()].some((box) => box.width > 1 && cutBy(el, box))) hits.add(`<${el.tagName.toLowerCase()}> "${node.textContent.trim().slice(0, 40)}"`);
    }
  }
  return [...hits];
}

function inspectMobile() {
  const width = document.documentElement.clientWidth;
  const overflow = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - width;
  if (overflow <= 1) return { overflow: 0, examples: [] };
  const scrolls = (el) => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      if (['auto', 'scroll', 'hidden', 'clip'].includes(getComputedStyle(n).overflowX)) return true;
    }
    return false;
  };
  const wide = [...document.body.querySelectorAll('*')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.right > width + 1 && !scrolls(el);
  });
  const examples = wide.filter((el) => !wide.some((o) => o !== el && el.contains(o))).slice(0, 4).map((el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    return `<${el.tagName.toLowerCase()}${cls}> sticks out ${Math.round(el.getBoundingClientRect().right - width)}px`;
  });
  return { overflow: Math.round(overflow), examples };
}

function readPlan(path) {
  if (!path) return { colors: [], text: '' };
  const text = readFileSync(path, 'utf8');
  return { colors: [...new Set(text.match(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi) || [])], text };
}

async function run(args) {
  const isUrl = /^(https?|file):\/\//i.test(args.target);
  const file = isUrl ? null : resolve(args.target);
  if (file && !existsSync(file)) fail(`no such file: ${file}`);
  const url = file ? pathToFileURL(file).href : args.target;

  let design = args.design ? resolve(args.design) : null;
  if (design && !existsSync(design)) fail(`no such file: ${design}`);
  if (!design) {
    design = [file && join(dirname(file), 'DESIGN.md'), resolve('DESIGN.md')].filter(Boolean).find((p) => existsSync(p)) || null;
  }
  const plan = readPlan(design);

  const out = resolve(args.out || join(file ? dirname(file) : '.', 'art-director-shots'));
  mkdirSync(out, { recursive: true });

  const browserPath = findBrowser();
  if (!browserPath) fail('no Chrome or Edge found. Install one, or set CHROME_PATH to its program file.');
  const browser = await launch(browserPath);
  let cdp;
  try {
    cdp = await connect(browser.url);
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    const send = (method, params) => cdp.send(method, params, sessionId);

    const errors = new Set();
    let onLoad = () => {};
    cdp.on((msg) => {
      if (msg.sessionId !== sessionId) return;
      if (msg.method === 'Page.loadEventFired') onLoad();
      if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params.exceptionDetails;
        errors.add((d.exception?.description || d.text).split('\n')[0].slice(0, 160));
      }
    });
    await send('Page.enable');
    await send('Runtime.enable');

    const evaluate = async (fn, arg) => {
      const r = await send('Runtime.evaluate', {
        expression: `(${fn})(${JSON.stringify(arg ?? null)})`, awaitPromise: true, returnByValue: true,
      });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };

    const open = async (size, mobile) => {
      await send('Emulation.setDeviceMetricsOverride', { ...size, deviceScaleFactor: 1, mobile });
      const loaded = new Promise((r) => { onLoad = r; });
      const nav = await send('Page.navigate', { url });
      if (nav.errorText) throw new Error(`could not open ${url}: ${nav.errorText}`);
      await Promise.race([loaded, sleep(15000)]);
      // Scroll through once so reveal-on-scroll content and lazy images appear.
      await evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        await Promise.race([document.fonts.ready, wait(4000)]);
        const step = window.innerHeight * 0.8;
        for (let y = 0, i = 0; y < document.documentElement.scrollHeight && i < 25; y += step, i++) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await wait(80);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        await wait(700);
      });
    };

    // First screen as the visitor sees it, then the whole page in pieces.
    const shoot = async (name, size) => {
      const save = async (file, params) => {
        const { data } = await send('Page.captureScreenshot', { format: 'png', ...params });
        writeFileSync(join(out, file), Buffer.from(data, 'base64'));
        return join(out, file);
      };
      const paths = [await save(`${name}.png`, {})];
      const { cssContentSize } = await send('Page.getLayoutMetrics');
      const height = Math.ceil(cssContentSize.height);
      const pieces = Math.min(MAX_PIECES, Math.ceil(height / PIECE[name]));
      for (let i = 0; i < pieces && height > size.height; i++) {
        const y = i * PIECE[name];
        paths.push(await save(`${name}-part${i + 1}.png`, {
          captureBeyondViewport: true,
          clip: { x: 0, y, width: size.width, height: Math.min(PIECE[name], height - y), scale: 1 },
        }));
      }
      if (height > PIECE[name] * MAX_PIECES) cut.push(name);
      return paths;
    };

    // Remove this script's own pictures from an earlier run, so none are out of date.
    readdirSync(out).filter((f) => /^(desktop|mobile)(-part\d)?\.png$/.test(f)).forEach((f) => rmSync(join(out, f)));
    const cut = [];

    await open(DESKTOP, false);
    const { findings, textCount } = await evaluate(inspectPage, plan);
    const clipped = new Set(await evaluate(inspectClipping));
    const shots = await shoot('desktop', DESKTOP);

    await open(MOBILE, true);
    const phone = await evaluate(inspectMobile);
    (await evaluate(inspectClipping)).forEach((text) => clipped.add(text));
    shots.push(...await shoot('mobile', MOBILE));

    if (clipped.size) {
      findings.unshift({ group: 'broken', id: 'clipped-text', title: 'Text that is cut off', count: clipped.size, examples: [...clipped].slice(0, 4), fix: 'Make the text smaller, let it wrap, or give it more room.' });
    }
    if (phone.overflow) {
      findings.unshift({ group: 'broken', id: 'phone-overflow', title: `Page scrolls sideways on a phone (${phone.overflow}px too wide)`, count: Math.max(1, phone.examples.length), examples: phone.examples, fix: 'Let it wrap, shrink or stack at 390px wide.' });
    }
    if (errors.size) {
      findings.unshift({ group: 'broken', id: 'script-errors', title: 'JavaScript errors', count: errors.size, examples: [...errors].slice(0, 4), fix: 'Fix the script.' });
    }
    return { page: args.target, design, textCount, findings, shots, cut };
  } finally {
    cdp?.close();
    await browser.close();
  }
}

function print(result) {
  const groups = [
    ['broken', 'BROKEN - fix these first'],
    ['offplan', 'OFF PLAN - does not match DESIGN.md'],
    ['generic', 'LOOKS GENERIC - fix, or keep on purpose and say why'],
  ];
  console.log(`Checked ${result.page}`);
  console.log(result.design ? `Plan: ${result.design}` : 'Plan: no DESIGN.md found, so colors and fonts were not compared with one');
  if (!result.textCount) console.log('\nWARNING: no visible text on the page. It may not have rendered, so do not trust a clean result.');
  for (const [key, title] of groups) {
    const items = result.findings.filter((f) => f.group === key);
    if (!items.length) continue;
    console.log(`\n${title}`);
    for (const f of items) {
      console.log(`  ${f.title}: ${f.count}`);
      f.examples.forEach((e) => console.log(`      ${e}`));
      console.log(`      -> ${f.fix}`);
    }
  }
  if (!result.findings.length) console.log('\nNothing found by the counts.');
  console.log('\nThe counts cannot judge taste. Now look at the screenshots:');
  result.shots.forEach((s) => console.log(`  ${s}`));
  if (result.cut.length) console.log(`  (very long page: the end of the ${result.cut.join(' and ')} version is not pictured)`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (typeof WebSocket === 'undefined') fail('needs Node 22 or newer');
  const args = parseArgs(process.argv.slice(2));
  try {
    const result = await run(args);
    if (args.json) console.log(JSON.stringify(result, null, 2));
    else print(result);
  } catch (e) {
    fail(e.message);
  }
}
