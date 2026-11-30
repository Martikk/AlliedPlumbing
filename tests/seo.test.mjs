import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const canonicalPath = path => path === '/' ? '/' : path.replace(/\/+$/, '') + '/';
const pages = JSON.parse(readFileSync('src/data/seo.json', 'utf8'));

test('every public route ships its own canonical and readable metadata without JavaScript', () => {
  const titles = new Set();
  for (const [path, page] of Object.entries(pages)) {
    const html = readFileSync(join('dist', path === '/' ? '' : path.slice(1), 'index.html'), 'utf8');
    const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    if (page.noindex) {
      // Audit H-03: a noindex route is still prerendered so a direct hit or a
      // refresh works, but it must not claim a canonical or an og:url.
      assert.equal(canonical.length, 0, path);
      assert.ok(html.includes('name="robots" content="noindex,follow"'), path);
      assert.ok(!html.includes('property="og:url"'), path);
    } else {
      assert.equal(canonical.length, 1, path);
      assert.equal(canonical[0][1], 'https://www.alliedplumbing.ca' + canonicalPath(path));
    }
    assert.ok(html.includes('<title>' + page.title.replaceAll('&', '&amp;') + '</title>'), path);
    assert.ok(html.includes('name="description"'), path);
    assert.ok(!titles.has(page.title), 'Duplicate title for ' + path); titles.add(page.title);
    assert.ok(!html.includes('aggregateRating'), 'Unverified rating should not be structured data');
  }
});

test('titles and descriptions stay inside the limits in audit A-02', () => {
  const descriptions = new Set();
  for (const [path, page] of Object.entries(pages)) {
    assert.ok(page.title.length <= 60, `Title ${page.title.length} chars at ${path}`);
    assert.ok(
      page.description.length >= 120 && page.description.length <= 155,
      `Description ${page.description.length} chars at ${path}`,
    );
    assert.ok(!descriptions.has(page.description), 'Duplicate description for ' + path);
    descriptions.add(page.description);
  }
});
test('sitemap lists only indexable canonical routes, with lastmod from content history', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  const indexable = Object.entries(pages).filter(([, page]) => !page.noindex).map(([path]) => path);
  assert.deepEqual(
    locations.sort(),
    indexable.map(path => 'https://www.alliedplumbing.ca' + canonicalPath(path)).sort(),
  );
  // Audit A-03: lastmod is the content file's last commit date, never the
  // build clock, so a redeploy must not look like a content change.
  const dates = [...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(match => match[1]);
  assert.ok(dates.length > 0, 'sitemap should carry lastmod');
  for (const date of dates) assert.ok(!Number.isNaN(Date.parse(date)), `invalid lastmod: ${date}`);

  const commitDate = file =>
    execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
  const lastmodFor = path => {
    const entry = sitemap.match(
      new RegExp(`<loc>https://www\\.alliedplumbing\\.ca${path}</loc><lastmod>(.*?)</lastmod>`),
    );
    return entry && entry[1];
  };
  // The sitemap library normalises to UTC, so compare instants, not strings.
  const sameInstant = (a, b) => assert.equal(Date.parse(a), Date.parse(b));
  sameInstant(lastmodFor('/blog/planning-school-hvac-upgrades/'), commitDate('src/data/posts.json'));
  sameInstant(lastmodFor('/projects/ridgeview/'), commitDate('src/data/projects.json'));
});
test('404 artifact is noindex and has no homepage canonical or misleading open graph URL', () => {
  const html = readFileSync('dist/404.html', 'utf8');
  assert.ok(html.includes('noindex,follow'));
  assert.ok(!html.includes('rel="canonical"'));
  assert.ok(!html.includes('property="og:url"'));
  assert.ok(!readFileSync('dist/_redirects', 'utf8').includes('/* /index.html 200'));
});

test('all public routes include visible page content without JavaScript', () => {
  for (const path of Object.keys(pages)) {
    const html=readFileSync(join('dist',path==='/'?'':path.slice(1),'index.html'),'utf8');
    assert.ok(html.includes('data-prerendered="true"'),path);
    assert.ok(html.includes('<h1'),path);
    assert.ok(html.includes('<main'),path);
    assert.ok(!html.includes('>Loading…</div>'),path);
    assert.ok(!html.includes('id="S:0"'),path+' must not require a script to reveal content');
  }
  assert.ok(readFileSync('dist/blog/integrating-commercial-boiler-controls/index.html','utf8').includes('Make controls responsibilities explicit'));
  assert.ok(readFileSync('dist/projects/ridgeview/index.html','utf8').includes('Converted 12 classrooms'));
});


test('business and article structured data match visible facts without invented review or hours', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json', 'utf8'));
  const schemas = path => [...readFileSync(path, 'utf8').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const types = item => [item['@type']].flat();
  const business = schemas('dist/index.html').find(item => types(item).includes('HVACBusiness'));
  assert.ok(business, 'homepage must carry the organisation schema');
  assert.ok(types(business).includes('Plumber'), 'audit A-05: also a Plumber');
  assert.equal(business.address.streetAddress, '4085 2nd Avenue');
  assert.equal(business.address.addressLocality, 'Burnaby');
  assert.equal(business.openingHours, undefined);
  assert.equal(business.aggregateRating, undefined);
  // `index.html` used to carry a hand-copied snapshot of this schema, and that
  // snapshot — not `organizationSchema()` — is what every page served. The
  // function listed Whistler for weeks while no page did. Comparing the built
  // page against `src/config.ts` is the only check that catches that drift.
  const cities = [
    ...readFileSync('src/config.ts', 'utf8')
      .match(/export const SERVICE_AREA_CITIES = \[([\s\S]*?)\];/)[1]
      .matchAll(/'([^']+)'/g),
  ].map(match => match[1]);
  assert.ok(cities.length >= 10, 'config must list the service area');
  assert.deepEqual(business.areaServed, cities, 'the built schema must match src/config.ts');
  // Every indexable page, not just the homepage: the schema is injected by the
  // prerender, so a missing placeholder would drop it from all of them.
  for (const [path, metadata] of Object.entries(JSON.parse(readFileSync('src/data/seo.json', 'utf8')))) {
    if (metadata.noindex) continue;
    const file = join('dist', path === '/' ? '' : path.slice(1), 'index.html');
    assert.ok(
      schemas(file).some(item => types(item).includes('HVACBusiness')),
      `${path} must carry the organisation schema`,
    );
  }
  for (const post of posts) {
    const article = schemas(`dist/blog/${post.slug}/index.html`).find(item => types(item).includes('BlogPosting'));
    assert.ok(article, post.slug);
    assert.equal(article.headline, post.title);
    assert.equal(article.mainEntityOfPage, `https://www.alliedplumbing.ca/blog/${post.slug}/`);
    assert.equal(article.datePublished, post.date);
    assert.equal(article.author.name, post.author);
    assert.equal(article.reviewedBy, undefined);
    assert.equal(article.dateModified, undefined);
  }
});

/** Internal linking, measured on the built site rather than on the source.
 *
 *  Two defects this locks shut, both invisible in the components that caused
 *  them. `/rfp` was reachable only from the sitemap — no page, and not even a
 *  menu, linked to it — which is a poor way to publish the page institutional
 *  buyers are meant to arrive on. And three pages linked to `/GetQuote`, which
 *  exists only as a 301 for links already out in the world. A redirect spent
 *  on our own navigation is latency and lost signal for nothing. */
test('every indexable route is linked from the site, and no link spends a redirect', () => {
  const aliases = new Set(['/GetQuote', '/getquote', '/projects/icbc', '/blog/foundations',
    '/blog/materials-2025', '/blog/tech-changing-game', '/services/boiler-plants-controls',
    '/services/maintenance-programs', '/services/emergency-service', '/procurement']);
  const inbound = new Map(Object.keys(pages).map(path => [path, 0]));

  for (const path of Object.keys(pages)) {
    const html = readFileSync(join('dist', path === '/' ? '' : path.slice(1), 'index.html'), 'utf8');
    for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)) {
      const target = href === '/' ? '/' : '/' + href.replace(/^\/+|\/+$/g, '');
      assert.ok(!aliases.has(target), `${path} links to the redirect ${target} — link the target`);
      if (target !== path && inbound.has(target)) inbound.set(target, inbound.get(target) + 1);
    }
  }
  for (const [path, count] of inbound) {
    if (pages[path].noindex) continue;
    assert.ok(count > 0, `nothing on the site links to ${path}`);
  }
});

/** Thin pages, measured on the rendered page rather than on the component.
 *
 *  `/about` shipped 189 words and `/rfp` 92 — both are pages an institutional
 *  buyer opens to decide whether to believe the rest of the site, and neither
 *  could carry that. The six service detail pages were worse: 159 to 211
 *  words each, every one of them shorter than the articles that link to it,
 *  and they are where a commercial or strata buyer lands from a search.
 *
 *  The floor is a regression guard, not a target: it exists so a page cannot
 *  quietly go back to being a stub. A page that has to convince someone to
 *  make contact is held to more than one that only has to be complete.
 *
 *  Only the text inside `<main>` counts. Header, footer and the no-JavaScript
 *  fallback add the same ~110 words to all 60 pages, which would hide a stub. */
test('no indexable page is a stub, and the pages that must persuade are not thin', () => {
  // The checking route an institutional buyer takes before a bid closes:
  // about, tenders, clients, team, and whichever service the scope needs.
  const PERSUADE = new Set(['/about', '/rfp', '/clients', '/team', '/services']);
  const persuades = path => PERSUADE.has(path) || /^\/services\/./.test(path);
  // The four service pages the business is actually bid on. Each was brought
  // to full depth deliberately — a boiler plant, a commercial plumbing scope,
  // an air-side upgrade and a maintenance programme are what a school
  // district, a campus or a strata council puts out to tender — so they get a
  // floor high enough that the depth cannot be edited away a paragraph at a
  // time without the build saying so. It is still a regression guard: none of
  // them should be padded to meet it.
  //
  // /services/emergency and /services/residential-plumbing are deliberately
  // not in here. An emergency page should be short and actionable, and
  // whether residential is a target segment at all is still an open question
  // with Allied (audit Q4).
  const FLAGSHIP = new Set([
    '/services/boilers',
    '/services/commercial-plumbing',
    '/services/hvac',
    '/services/maintenance',
  ]);
  for (const [path, page] of Object.entries(pages)) {
    if (page.noindex) continue;
    const html = readFileSync(join('dist', path === '/' ? '' : path.slice(1), 'index.html'), 'utf8');
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
    assert.ok(main, `${path} renders no <main>`);
    const words = main[1]
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
      .replace(/<[^>]+>/g, ' ')
      .match(/[A-Za-z0-9][A-Za-z0-9'’./-]*/g) ?? [];
    const floor = FLAGSHIP.has(path) ? 1500 : persuades(path) ? 400 : 250;
    assert.ok(words.length >= floor, `${path} carries ${words.length} words, under its ${floor} floor`);
  }
});
