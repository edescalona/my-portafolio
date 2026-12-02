// Renders the Open Graph images public/og-en.png and public/og-es.png with
// headless Chrome. Name and headline come from the <title> of the built pages,
// so run it through `npm run og`, which builds first. Set CHROME to use a
// Chrome binary other than the default macOS one.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('../', import.meta.url).pathname;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SITE_LABEL = 'edescalona.github.io/my-portafolio';
const WIDTH = 1200;
const HEIGHT = 630;
const MAX_BYTES = 300_000;
const PAGES = { en: 'dist/index.html', es: 'dist/es/index.html' };

// Name and headline from "<name> | <headline>". The parts stay HTML-escaped,
// which is what the card page needs.
function readTitle(page) {
  const path = join(ROOT, page);
  if (!existsSync(path)) throw new Error(`${page} not found, run "npm run og"`);
  const title = readFileSync(path, 'utf8').match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const parts = title.split(' | ');
  if (parts.length !== 2) throw new Error(`<title> of ${page} is not "<name> | <headline>"`);
  return { name: parts[0], headline: parts[1] };
}

function cardHtml({ name, headline }) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 96px;
    background: #714B67;
    color: #ffffff;
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  }
  h1 { margin: 0; font-size: 80px; font-weight: 700; line-height: 1.1; }
  p { margin: 28px 0 0; font-size: 48px; font-weight: 500; line-height: 1.2; }
  footer { position: absolute; left: 96px; bottom: 72px; font-size: 32px; opacity: 0.85; }
</style>
</head>
<body>
  <h1>${name}</h1>
  <p>${headline}</p>
  <footer>${SITE_LABEL}</footer>
</body>
</html>
`;
}

// Throws unless the file is a PNG of WIDTH x HEIGHT under MAX_BYTES.
function checkPng(path) {
  if (!existsSync(path)) throw new Error('Chrome wrote no screenshot');
  const size = statSync(path).size;
  const head = readFileSync(path).subarray(0, 24);
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (head.length < 24 || !head.subarray(0, 8).equals(signature)) throw new Error('not a PNG file');
  if (head.toString('latin1', 12, 16) !== 'IHDR') throw new Error('PNG without IHDR chunk');
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width !== WIDTH || height !== HEIGHT) {
    throw new Error(`PNG is ${width}x${height}, expected ${WIDTH}x${HEIGHT}`);
  }
  if (size >= MAX_BYTES) throw new Error(`PNG weighs ${size} bytes, limit ${MAX_BYTES}`);
}

function render(locale, work) {
  const card = readTitle(PAGES[locale]);
  if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}, set CHROME`);
  const page = join(work, `og-${locale}.html`);
  const shot = join(work, `og-${locale}.png`);
  writeFileSync(page, cardHtml(card));
  execFileSync(CHROME, [
    '--headless=new',
    `--screenshot=${shot}`,
    `--window-size=${WIDTH},${HEIGHT}`,
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    // A throwaway profile keeps the run away from the user's open Chrome.
    `--user-data-dir=${join(work, 'profile')}`,
    pathToFileURL(page).href,
  ], { stdio: 'ignore', timeout: 60_000 });
  checkPng(shot);
  copyFileSync(shot, join(ROOT, 'public', `og-${locale}.png`));
}

const work = mkdtempSync(join(tmpdir(), 'make-og-'));
let failed = false;
try {
  for (const locale of Object.keys(PAGES)) {
    try {
      render(locale, work);
      console.log(`${locale}: OK public/og-${locale}.png`);
    } catch (error) {
      failed = true;
      console.log(`${locale}: ${error.message}`);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
process.exitCode = failed ? 1 : 0;
