// Checks on the built site in dist/. Run with `npm test`, which builds first.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PUBLIC = new URL('../public/', import.meta.url).pathname;
const SITE = 'https://edescalona.github.io/my-portafolio/';
const BASE = '/my-portafolio/';
const SECTIONS = ['about', 'projects', 'experience', 'skills', 'education', 'courses', 'contact'];

const read = (path) => readFileSync(join(DIST, path), 'utf8');
const pages = { en: read('index.html'), es: read('es/index.html') };

function htmlFiles(dir = DIST) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

// Opening tags of one element, each as a map of its attributes.
function tags(html, name) {
  const found = [];
  for (const match of html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))) {
    const attrs = {};
    for (const attr of match[1].matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) {
      attrs[attr[1].toLowerCase()] = attr[2] ?? '';
    }
    found.push(attrs);
  }
  return found;
}

// Inner HTML of <section id="…">; sections are never nested.
function section(html, id) {
  const start = html.indexOf(`<section id="${id}"`);
  assert.notEqual(start, -1, `missing section #${id}`);
  return html.slice(start, html.indexOf('</section>', start));
}

const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const meta = (html, key, value) =>
  tags(html, 'meta').find((attrs) => attrs[key] === value)?.content;

test('lang attribute per locale', () => {
  assert.equal(tags(pages.en, 'html')[0].lang, 'en');
  assert.equal(tags(pages.es, 'html')[0].lang, 'es');
  assert.match(pages.en, />About</);
  assert.match(pages.en, />Experience</);
  assert.match(pages.es, />Sobre mí</);
  assert.match(pages.es, />Experiencia</);
});

test('hreflang and canonical are absolute', () => {
  const expected = { en: SITE, es: `${SITE}es/` };
  for (const [locale, html] of Object.entries(pages)) {
    const links = tags(html, 'link');
    const alternates = Object.fromEntries(
      links.filter((attrs) => attrs.rel === 'alternate').map((attrs) => [attrs.hreflang, attrs.href]),
    );
    assert.deepEqual(alternates, { en: expected.en, es: expected.es, 'x-default': expected.en });
    const canonical = links.filter((attrs) => attrs.rel === 'canonical');
    assert.equal(canonical.length, 1);
    assert.equal(canonical[0].href, expected[locale]);
  }
});

test('sitemap with both locales', () => {
  const index = read('sitemap-index.xml');
  const sitemaps = [...index.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(sitemaps, [`${SITE}sitemap-0.xml`]);

  const urlset = read('sitemap-0.xml');
  const urls = [...urlset.matchAll(/<url>(.*?)<\/url>/gs)].map((match) => match[1]);
  const pageUrls = { en: SITE, es: `${SITE}es/` };
  assert.deepEqual(
    urls.map((url) => url.match(/<loc>([^<]*)<\/loc>/)?.[1]),
    [pageUrls.en, pageUrls.es],
  );
  for (const url of urls) {
    const alternates = Object.fromEntries(
      tags(url, 'xhtml:link').map((attrs) => [attrs.hreflang, attrs.href]),
    );
    assert.deepEqual(alternates, pageUrls);
  }
  for (const xml of [index, urlset]) {
    assert.doesNotMatch(xml, /google[0-9a-f]+\.html|\.png/, 'sitemap lists a non-page file');
  }
});

test('sitemap link in head', () => {
  for (const html of Object.values(pages)) {
    const links = tags(html, 'link').filter((attrs) => attrs.rel === 'sitemap');
    assert.equal(links.length, 1);
    assert.equal(links[0].href, `${BASE}sitemap-index.xml`);
  }
});

// Raw text of every <script type="application/ld+json"> in a page.
const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => match[1]);

test('person structured data', () => {
  const expected = {
    en: { url: SITE, jobTitle: 'Senior Odoo Developer · Full Stack' },
    es: { url: `${SITE}es/`, jobTitle: 'Desarrollador Odoo Senior · Full Stack' },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const scripts = jsonLd(html);
    assert.equal(scripts.length, 1, `${locale} has ${scripts.length} JSON-LD scripts`);
    const person = JSON.parse(scripts[0]);
    const canonical = tags(html, 'link').find((attrs) => attrs.rel === 'canonical').href;
    assert.equal(person['@context'], 'https://schema.org');
    assert.equal(person['@type'], 'Person');
    assert.equal(person.name, 'Edilio Daciel Escalona Almira');
    assert.equal(person.alternateName, 'Edilio Escalona Almira');
    assert.equal(person.jobTitle, expected[locale].jobTitle);
    assert.equal(person.url, expected[locale].url);
    assert.equal(person.url, canonical);
    assert.deepEqual(person.address, {
      '@type': 'PostalAddress',
      addressLocality: 'Quito',
      addressCountry: 'EC',
    });
    assert.deepEqual(person.sameAs, [
      'https://www.linkedin.com/in/edilio-escalona-almira-bb3241151',
      'https://github.com/edescalona',
    ]);
    assert.deepEqual(person.knowsAbout, [
      'Odoo', 'Python', 'JavaScript', 'PostgreSQL', 'OWL', 'OCA',
      'Payment gateway integration', 'Electronic invoicing',
      'React', 'Next.js', 'Docker', 'n8n', 'REST APIs', 'SOAP',
    ]);
  }
});

test('structured data without email', () => {
  for (const html of Object.values(pages)) {
    for (const raw of jsonLd(html)) {
      assert.equal('email' in JSON.parse(raw), false);
      assert.doesNotMatch(raw, /ediliodaciel@gmail\.com|@gmail/);
    }
  }
});

test('og images in dist', () => {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of ['og-en.png', 'og-es.png']) {
    const built = readFileSync(join(DIST, name));
    assert.ok(built.subarray(0, 8).equals(signature), `${name} is not a PNG`);
    assert.equal(built.toString('latin1', 12, 16), 'IHDR');
    assert.equal(built.readUInt32BE(16), 1200, `${name} width`);
    assert.equal(built.readUInt32BE(20), 630, `${name} height`);
    assert.ok(built.equals(readFileSync(join(PUBLIC, name))), `${name} differs from public/`);
  }
});

// Google checks this file again from time to time; deleting it unverifies the property.
test('search console verification file', () => {
  const name = 'google3bbeb554a7094783.html';
  const source = readFileSync(join(PUBLIC, name));
  assert.equal(source.toString('utf8'), `google-site-verification: ${name}`);
  assert.ok(readFileSync(join(DIST, name)).equals(source), `dist/${name} differs from public/`);
});

test('language switch links', () => {
  const hrefs = (html) => tags(html, 'a').map((attrs) => attrs.href);
  assert.ok(hrefs(pages.en).includes(`${BASE}es/`));
  assert.ok(hrefs(pages.es).includes(BASE));
});

test('section ids and nav anchors', () => {
  for (const html of Object.values(pages)) {
    const ids = tags(html, 'section').map((attrs) => attrs.id);
    const hrefs = tags(html, 'a').map((attrs) => attrs.href);
    for (const id of SECTIONS) {
      assert.ok(ids.includes(id), `missing section #${id}`);
      assert.ok(hrefs.includes(`#${id}`), `missing nav link to #${id}`);
    }
  }
});

test('meta tags per locale', () => {
  const expected = {
    en: { url: SITE, title: /Senior Odoo Developer/, description: /Senior Odoo and Full Stack Developer/ },
    es: { url: `${SITE}es/`, title: /Desarrollador Odoo Senior/, description: /Desarrollador Odoo Senior y Full Stack/ },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const want = expected[locale];
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
    assert.match(title ?? '', want.title);
    assert.match(meta(html, 'name', 'description') ?? '', want.description);
    assert.equal(meta(html, 'property', 'og:title'), title);
    assert.equal(meta(html, 'property', 'og:description'), meta(html, 'name', 'description'));
    assert.equal(meta(html, 'property', 'og:type'), 'website');
    assert.equal(meta(html, 'property', 'og:url'), want.url);
  }
});

test('og image meta per locale', () => {
  const alt = {
    en: 'Edilio Escalona Almira, Senior Odoo Developer · Full Stack',
    es: 'Edilio Escalona Almira, Desarrollador Odoo Senior · Full Stack',
  };
  for (const [locale, html] of Object.entries(pages)) {
    assert.equal(meta(html, 'property', 'og:image'), `${SITE}og-${locale}.png`);
    assert.equal(meta(html, 'property', 'og:image:width'), '1200');
    assert.equal(meta(html, 'property', 'og:image:height'), '630');
    assert.equal(meta(html, 'property', 'og:image:type'), 'image/png');
    assert.equal(meta(html, 'property', 'og:image:alt'), alt[locale]);
    assert.equal(meta(html, 'name', 'twitter:card'), 'summary_large_image');
  }
});

test('no third-party assets', () => {
  const external = /^(https?:)?\/\//i;
  for (const file of htmlFiles()) {
    const html = readFileSync(file, 'utf8');
    const name = relative(DIST, file);
    for (const attrs of tags(html, 'script')) {
      assert.ok(!external.test(attrs.src ?? ''), `${name}: external script ${attrs.src}`);
    }
    for (const attrs of tags(html, 'link')) {
      if (['stylesheet', 'preload', 'modulepreload', 'icon'].includes(attrs.rel)) {
        assert.ok(!external.test(attrs.href ?? ''), `${name}: external ${attrs.rel} ${attrs.href}`);
      }
    }
    assert.doesNotMatch(html, /@import\s+url\(\s*["']?https?:/i, `${name}: external @import`);
  }
});

test('internal links under base', () => {
  for (const file of htmlFiles()) {
    const html = readFileSync(file, 'utf8');
    const name = relative(DIST, file);
    for (const match of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
      const url = match[1];
      assert.ok(url.startsWith(BASE), `${name}: ${url} is outside ${BASE}`);
    }
  }
});

test('contact links and no phone', () => {
  const emailLabel = { en: 'Email', es: 'Correo' };
  for (const [locale, html] of Object.entries(pages)) {
    const contact = section(html, 'contact');
    const hrefs = tags(contact, 'a').map((attrs) => attrs.href);
    assert.ok(hrefs.includes('mailto:ediliodaciel@gmail.com'));
    assert.ok(hrefs.includes('https://www.linkedin.com/in/edilio-escalona-almira-bb3241151'));
    assert.ok(hrefs.includes('https://github.com/edescalona'));
    const labels = [...contact.matchAll(/<span\b[^>]*>([^<]*)<\/span>/g)].map((match) => match[1].trim());
    assert.deepEqual(labels, [emailLabel[locale], 'LinkedIn', 'GitHub']);
  }
  // Nine or more digits in a row, spaced or not, read as a phone number. The test
  // never spells the real number, since this repository is public.
  const phoneLike = /\+?\d(?:[\s-]?\d){8,}/;
  for (const file of htmlFiles()) {
    const html = readFileSync(file, 'utf8');
    const name = relative(DIST, file);
    assert.doesNotMatch(text(html), phoneLike, `${name} shows a phone number`);
    assert.doesNotMatch(html, /href="tel:/i, `${name} links a phone number`);
  }
});

test('cv pdf per locale', () => {
  const files = { en: 'CV_EDILIO_ESCALONA_ALMIRA_EN_WEB.pdf', es: 'CV_EDILIO_ESCALONA_ALMIRA_WEB.pdf' };
  for (const [locale, html] of Object.entries(pages)) {
    const hrefs = tags(html, 'a').map((attrs) => attrs.href);
    assert.ok(hrefs.includes(`${BASE}cv/${files[locale]}`), `${locale} links its CV`);
    const other = files[locale === 'en' ? 'es' : 'en'];
    assert.ok(!hrefs.some((href) => href?.endsWith(other)), `${locale} links the other CV`);
    assert.ok(existsSync(join(DIST, 'cv', files[locale])));
  }
  const pdfs = readdirSync(join(PUBLIC, 'cv')).filter((name) => name.toLowerCase().endsWith('.pdf'));
  assert.deepEqual(pdfs.sort(), Object.values(files).sort());
});

test('text-only hero without images', () => {
  for (const file of htmlFiles()) {
    const html = readFileSync(file, 'utf8');
    assert.equal(tags(html, 'img').length, 0, `${relative(DIST, file)} has an <img>`);
  }
  const expected = {
    en: { headline: 'Senior Odoo Developer · Full Stack', cv: 'Download CV' },
    es: { headline: 'Desarrollador Odoo Senior · Full Stack', cv: 'Descargar CV' },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const hero = section(html, 'hero');
    const words = text(hero);
    assert.match(hero, /<h1[^>]*>Edilio Daciel Escalona Almira<\/h1>/);
    assert.ok(words.includes(expected[locale].headline));
    assert.ok(words.includes('Quito, Ecuador'));
    const links = [...hero.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g)]
      .map((match) => [match[1], match[2].trim()]);
    assert.ok(links.some(([href, label]) => href.includes('/cv/') && label === expected[locale].cv));
    assert.ok(links.some(([href, label]) => href.includes('linkedin.com') && label === 'LinkedIn'));
    assert.ok(links.some(([href, label]) => href.includes('github.com') && label === 'GitHub'));
  }
});

test('about matches the cv summary', () => {
  const summary = {
    en: 'Senior Odoo and Full Stack Developer with 10+ years in software development and 6+ years '
      + 'specializing in Odoo (v12–19, Community and Enterprise): custom modules, migrations, '
      + 'functional implementation and integrations. Experience with payment gateways (Fiserv, '
      + 'Getnet, QPayPro) and e-invoicing for Ecuador, Guatemala, Panama and El Salvador. Active '
      + 'OCA contributor with 100+ pull requests. Core stack: Python, JavaScript and PostgreSQL; '
      + 'also React, Next.js, Symfony, Laravel, REST/SOAP APIs, Docker and n8n, with a background '
      + 'in Java and .NET/C#.',
    es: 'Desarrollador Odoo Senior y Full Stack con más de 10 años en desarrollo de software y más '
      + 'de 6 años especializado en Odoo (v12–19, Community y Enterprise): módulos a medida, '
      + 'migraciones, implementación funcional e integraciones. Experiencia en pasarelas de pago '
      + '(Fiserv, Getnet, QPayPro) y facturación electrónica para Ecuador, Guatemala, Panamá y El '
      + 'Salvador. Contribuidor activo de la OCA con más de 100 pull requests. Stack principal: '
      + 'Python, JavaScript y PostgreSQL; también React, Next.js, Symfony, Laravel, APIs REST/SOAP, '
      + 'Docker y n8n, con base en Java y .NET/C#.',
  };
  for (const [locale, html] of Object.entries(pages)) {
    const paragraphs = [...section(html, 'about').matchAll(/<p[^>]*>([^<]*)<\/p>/g)].map((m) => m[1]);
    assert.deepEqual(paragraphs, [summary[locale]]);
  }
});

// <article data-project="…"> blocks of #projects, keyed by id, in page order.
function cards(html) {
  return [...section(html, 'projects').matchAll(/<article\b[^>]*data-project="([^"]+)"[^>]*>(.*?)<\/article>/gs)]
    .map((match) => ({ id: match[1], html: match[2] }));
}

test('seven featured cards', () => {
  const ids = [
    'pos-fiserv', 'dte-sv', 'infile-digifact', 'superpaco-pos-offline',
    'fevexpo', 'grain-portal', 'oca-contributions',
  ];
  for (const html of Object.values(pages)) {
    const found = cards(html);
    assert.deepEqual(found.map((card) => card.id), ids);
    for (const card of found) {
      assert.ok(text(card.html.match(/<h3[^>]*>(.*?)<\/h3>/s)?.[1] ?? ''), `${card.id}: title`);
      const paragraphs = [...card.html.matchAll(/<p[^>]*>([^<]*)<\/p>/g)].map((m) => m[1].trim());
      assert.equal(paragraphs.length, 2, `${card.id}: company and summary`);
      assert.ok(paragraphs.every(Boolean), `${card.id}: empty company or summary`);
      assert.ok(tags(card.html, 'li').length > 0, `${card.id}: tags`);
    }
  }
});

test('oca card figures and link', () => {
  for (const html of Object.values(pages)) {
    const card = cards(html).find((found) => found.id === 'oca-contributions');
    const words = text(card.html);
    assert.ok(words.includes('100+'));
    assert.ok(words.includes('35+'));
    const hrefs = tags(card.html, 'a').map((attrs) => attrs.href.replaceAll('&amp;', '&'));
    assert.deepEqual(hrefs, [
      'https://github.com/search?q=is%3Apr+author%3Aedescalona+org%3AOCA&type=pullrequests',
    ]);
  }
});

test('experience order and present label', () => {
  const companies = [
    'Binhex', 'CITEL', 'Benditatech', 'Amarca', 'Alaztisolutions Cía. Ltda.',
    'Empresa de Aplicaciones Informáticas (DESOFT)',
    'Empresa de Tecnologías de la Información para la Defensa (XETID)',
  ];
  const expected = {
    en: {
      roles: ['Senior Odoo Developer', 'Full Stack Developer'],
      periods: ['11/2024 – Present', '10/2026 – Present', '12/2024 – 11/2025', '04/2022 – 01/2023',
        '01/2020 – 06/2023', '08/2018 – 11/2024', '08/2014 – 09/2017'],
      locations: ['Spain (Remote)', 'Guatemala (Remote)', 'Uruguay (Remote)', 'Ecuador (Remote)',
        'Ecuador (Remote)', 'Havana, Cuba', 'Havana, Cuba'],
    },
    es: {
      roles: ['Desarrollador Odoo Senior', 'Desarrollador Full Stack'],
      periods: ['11/2024 – Presente', '10/2026 – Presente', '12/2024 – 11/2025', '04/2022 – 01/2023',
        '01/2020 – 06/2023', '08/2018 – 11/2024', '08/2014 – 09/2017'],
      locations: ['España (Remoto)', 'Guatemala (Remoto)', 'Uruguay (Remoto)', 'Ecuador (Remoto)',
        'Ecuador (Remoto)', 'La Habana, Cuba', 'La Habana, Cuba'],
    },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const want = expected[locale];
    const jobs = [...section(html, 'experience').matchAll(/<article\b[^>]*data-company="([^"]+)"[^>]*>(.*?)<\/article>/gs)];
    assert.deepEqual(jobs.map((job) => job[1]), companies);
    jobs.forEach((job, index) => {
      const words = text(job[2]);
      const role = text(job[2].match(/<h3[^>]*>(.*?)<\/h3>/s)[1]);
      assert.equal(role, want.roles[index < 5 ? 0 : 1], `${job[1]}: role`);
      assert.ok(words.includes(companies[index]), `${job[1]}: company`);
      assert.ok(words.includes(want.periods[index]), `${job[1]}: period`);
      assert.ok(words.includes(want.locations[index]), `${job[1]}: location`);
    });
  }
});

test('courses from the cv', () => {
  const expected = {
    en: {
      titles: [
        'n8n + MCP: Automation and Intelligent AI Agents',
        'Postgraduate: Advanced Odoo for Developers',
        'Claude Code: Complete Guide for Software Developers',
        'React: From Zero to Expert',
      ],
      completed: 'Completed',
      inProgress: 'In progress',
      summary: 'AI-assisted development with Claude Code: MCP servers, skills, commands and hooks, '
        + 'parallel agent orchestration and production deployment with automated routines.',
    },
    es: {
      titles: [
        'n8n + MCP: Automatización y agentes de IA inteligentes',
        'Posgrado: Odoo Avanzado para Desarrolladores',
        'Claude Code: Guía completa para desarrolladores de software',
        'React: De cero a experto',
      ],
      completed: 'Completado',
      inProgress: 'En curso',
      summary: 'Desarrollo asistido por IA con Claude Code: servidores MCP, skills, comandos y hooks, '
        + 'orquestación de agentes en paralelo y despliegue a producción con rutinas automatizadas.',
    },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const want = expected[locale];
    const courses = section(html, 'courses');
    assert.ok(!courses.includes('%'), 'no percentages');
    assert.ok(!courses.includes('\u2060'), 'no word joiner');
    assert.ok(!html.includes('FastAPI'), 'no FastAPI course');
    const items = [...courses.matchAll(/<article\b[^>]*data-course[^>]*>(.*?)<\/article>/gs)].map((m) => m[1]);
    assert.deepEqual(items.map((item) => text(item.match(/<h3[^>]*>(.*?)<\/h3>/s)[1])), want.titles);
    for (const item of items) {
      assert.ok(text(item).includes(want.completed));
      assert.ok(!text(item).includes(want.inProgress));
    }
    const [n8n, , codeCourse, react] = items.map(text);
    assert.ok(react.includes('09/2026 – 10/2026'));
    for (const words of [n8n, codeCourse, react]) assert.ok(words.includes('Udemy'));
    assert.ok(codeCourse.includes(want.summary));
    assert.doesNotMatch(codeCourse, /\d{2}\/\d{4}/);
  }
});

test('skills groups', () => {
  const expected = {
    en: {
      groups: ['Odoo', 'Programming Languages', 'Databases', 'DevOps & Tools', 'Integrations',
        'Other Frameworks', 'Languages'],
      sri: 'Ecuador SRI',
    },
    es: {
      groups: ['Odoo', 'Lenguajes', 'Bases de datos', 'DevOps y herramientas', 'Integraciones',
        'Otros frameworks', 'Idiomas'],
      sri: 'SRI Ecuador',
    },
  };
  for (const [locale, html] of Object.entries(pages)) {
    const want = expected[locale];
    const groups = [...section(html, 'skills').matchAll(/<div\b[^>]*data-group="([^"]+)"[^>]*>(.*?)<\/ul>/gs)]
      .map((match) => ({
        name: match[1].replaceAll('&amp;', '&'),
        items: [...match[2].matchAll(/<li[^>]*>([^<]*)<\/li>/g)].map((item) => item[1].trim()),
      }));
    assert.deepEqual(groups.map((group) => group.name), want.groups);
    const items = (index) => groups[index].items;
    assert.ok(items(4).some((item) => item.includes(want.sri)), 'SRI in integrations');
    assert.ok(items(1).includes('Java') && items(1).includes('C#'), 'Java and C# in languages');
    for (const name of ['React', 'Next.js', '.NET']) {
      assert.ok(items(5).includes(name), `${name} in other frameworks`);
    }
  }
});

test('deploy workflow', () => {
  const workflow = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
  assert.match(workflow, /^on:\n\s+push:\n\s+branches: \[master\]$/m);
  assert.match(workflow, /uses: withastro\/action@v\d+/);
  assert.match(workflow, /uses: actions\/deploy-pages@v\d+/);
});

// The ruleset of master requires a check named `test`, so the job keeps that name.
test('ci workflow', () => {
  const ci = readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
  assert.match(ci, /^on:\n {2}pull_request:\n {4}branches: \[master\]\n {2}workflow_call:\n\n/m);
  assert.match(ci, /^permissions:\n {2}contents: read\n\n/m);

  const concurrency = ci.match(/^concurrency:\n((?: {2}.*\n)+)/m)?.[1] ?? '';
  assert.ok(
    concurrency.includes("group: ${{ github.event_name == 'pull_request' && "
      + "format('ci-{0}', github.head_ref) || format('ci-{0}', github.run_id) }}"),
    'concurrency group by head_ref on pull requests and by run_id otherwise',
  );
  assert.match(concurrency, /^ {2}cancel-in-progress: true$/m);

  const jobs = ci.slice(ci.indexOf('\njobs:\n'));
  assert.deepEqual([...jobs.matchAll(/^ {2}([\w-]+):$/gm)].map((match) => match[1]), ['test']);
  assert.match(jobs, /^ {4}runs-on: ubuntu-latest$/m);
  assert.deepEqual([...jobs.matchAll(/^ {6}- (?:uses|run): (.+)$/gm)].map((match) => match[1]), [
    'actions/checkout@v7',
    'actions/setup-node@v7',
    'npm ci',
    'npm test',
    'npx astro check',
  ]);
  const setupNode = jobs.match(/- uses: actions\/setup-node@v7\n {8}with:\n((?: {10}.*\n)+)/)?.[1] ?? '';
  assert.match(setupNode, /^ {10}node-version: 24$/m);
  assert.match(setupNode, /^ {10}cache: npm$/m);

  // deploy.yml runs the same job before building, so a red test never publishes.
  const deploy = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
  assert.match(deploy, /^on:\n {2}push:\n {4}branches: \[master\]\n {2}workflow_dispatch:\n\n/m);
  assert.match(deploy, /^permissions:\n {2}contents: read\n {2}pages: write\n {2}id-token: write\n\n/m);
  const deployJobs = Object.fromEntries(
    [...deploy.slice(deploy.indexOf('\njobs:\n')).matchAll(/^ {2}([\w-]+):\n((?: {4}.*\n|\n)*)/gm)]
      .map((match) => [match[1], match[2]]),
  );
  assert.deepEqual(Object.keys(deployJobs), ['test', 'build', 'deploy']);
  assert.match(deployJobs.test, /^ {4}uses: \.\/\.github\/workflows\/ci\.yml$/m);
  assert.match(deployJobs.build, /^ {4}needs: test$/m);
  assert.match(deployJobs.deploy, /^ {4}needs: build$/m);
});
