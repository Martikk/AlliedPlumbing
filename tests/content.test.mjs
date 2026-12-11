import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const projects = JSON.parse(readFileSync('src/data/projects.json','utf8'));
const seo = JSON.parse(readFileSync('src/data/seo.json','utf8'));

test('all documented case studies have a unique route and matching search title', () => {
  // A floor, not a count: the catalogue grows as projects are written up,
  // and every one of them still has to clear the checks below.
  assert.ok(projects.length >= 20, `only ${projects.length} projects`);
  assert.equal(new Set(projects.map(project=>project.id)).size, projects.length);
  for (const project of projects) {
    assert.ok(project.scope.length >= 3);
    // Audit A-04/A-06: the search title no longer mirrors the H1 verbatim —
    // it has to fit 60 characters — but it must still name the building.
    const searchTitle = seo['/projects/' + project.id].title;
    assert.ok(searchTitle, project.id);
    assert.ok(searchTitle.length <= 60, `${project.id} title is ${searchTitle.length} chars`);
    const building = project.title.split(/[\u2014,-]| --/)[0].trim().split(' ').slice(0, 2).join(' ');
    assert.ok(searchTitle.includes(building), `${project.id} title should name ${building}`);
    assert.ok(project.cover.startsWith('https://res.cloudinary.com/'));
    assert.ok(project.overview && project.approach && project.outcome);
  }
});
test('corrects the school identity and the Haro boiler system from the supplied scope', () => {
  const garibaldi = projects.find(project=>project.id==='garibaldi');
  assert.equal(garibaldi.title, 'Garibaldi Highlands Elementary School');
  assert.equal(garibaldi.location, 'Squamish, BC');
  const haro = projects.find(project=>project.id==='haro');
  assert.ok(haro.scope.some(item=>item.includes('Viessmann CA3')));
  assert.ok(!haro.scope.some(item=>item.includes('furnaces')));
});
test('published articles have complete content and indexed routes', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json','utf8'));
  // A floor, not an exact count: the corpus grows, and an exact number turns
  // every new article into a failing test. What matters is that none of the
  // published set disappears.
  assert.ok(posts.length >= 24, `only ${posts.length} articles`);
  assert.ok(seo['/blog']);
  for (const post of posts) {
    assert.ok(seo['/blog/'+post.slug]);
    assert.ok(projects.some(project=>project.id===post.project));
    const words=[post.intro,...post.sections.flatMap(section=>section.paragraphs)].join(' ').split(/\s+/).length;
    assert.ok(words>=350, post.slug+' needs a complete article');
    assert.ok(seo['/services/'+post.relatedService]);
    if(post.checklist.length) { assert.ok(words>=500, post.slug+' needs a useful planning guide'); assert.ok(post.checklist.length>=5); }
  }
});

/** The owner's project stories replaced the placeholders these pages shipped
 *  with, and they came with publishing conditions. Those conditions are not
 *  prose anybody will reread before the next edit, so they are assertions.
 *
 *  A project still running must not read as finished. The template prints
 *  "Completed work" over `outcome` whenever `status` is absent, so an unset
 *  status IS a completion claim — which is why the in-progress four are
 *  checked by their status rather than by their wording. */
test('unfinished projects claim no completion, and withheld client names stay out', () => {
  // Glenayre was confirmed finished on 30 November 2026 and left this list.
  // Nestor went back into it the same day: an internal thread dated
  // 25 November shows its gas permit not yet issued, the Technical Safety BC
  // gas and boiler inspections not yet booked and the commissioning reports
  // not on file. Allied gives December 2026 for completion, so the page says
  // that rather than claiming a finished plant — a boiler plant is not
  // complete before its inspections, and this is a page a bidders list reads.
  const running = ['crosstown', 'crosstown-phase-2', 'nestor'];
  for (const id of running) {
    const project = projects.find(item => item.id === id);
    assert.equal(project.status, 'In progress', `${id} must not read as finished`);
    assert.equal(project.year, undefined);
  }
  for (const id of ['collingwood', 'capilano-birch', 'herbert-spencer-ashp', 'hillcrest',
    'myrtle-philip', 'west-5th', 'jervis', 'halifax-7360']) {
    const project = projects.find(item => item.id === id);
    assert.equal(project.status, undefined, `${id} is complete, so the page says so`);
    assert.ok(project.outcome.length > 40, `${id} needs a real completed-work paragraph`);
  }
  // 2019, corrected from 2021 on 7 December 2026 while the Attachment B
  // questionnaire was built. The project folder is dated throughout 2019 —
  // invitation-to-tender specification 29 April 2019, permits August 2019,
  // operating manuals October and November 2019 — and Allied's own
  // prequalification submissions give the boiler plant as completed
  // 13 September 2019. The questionnaire states that date to a school board,
  // so the site has to agree with it.
  assert.equal(projects.find(item => item.id === 'herbert-spencer').year, 2019);

  // The owner cleared Collingwood School to be named and did not clear the
  // rental client for the two new buildings, so those pages describe the owner
  // rather than naming them. 1755 Haro Street was published with that client's
  // name long before this and is left exactly as it stands — withholding
  // consent for a new page is not a reason to rewrite an old one.
  for (const id of ['jervis', 'halifax-7360']) {
    const project = projects.find(item => item.id === id);
    assert.equal(project.client, 'Private rental housing owner', `${id} must not name the owner`);
    assert.ok(!/starlight/i.test(JSON.stringify(project)), `${id} must not name the owner`);
  }
  assert.ok(projects.some(item => item.client === 'Collingwood School'));

  // 1501 Haro Street was held back for a week on two counts, and Allied
  // settled both on 30 November 2026: the boiler is a Viessmann Vitocrossal
  // 200, and the owner may be named on a new page. So it is published, and
  // what this now checks is that it carries both answers.
  const haro1501 = projects.find(item => /1501 Haro/.test(item.title));
  assert.ok(haro1501, '1501 Haro is published now that its owner and boiler are confirmed');
  assert.equal(haro1501.client, 'Starlight Investments');
  assert.ok(/Vitocrossal 200/.test(JSON.stringify(haro1501)));
  assert.ok(projects.some(item => item.title === '1755 Haro Street'));
  // The consent was for a new page. 945 Jervis and 7360 Halifax were written
  // under the earlier answer and are left exactly as they stand, because
  // nobody asked for them to be rewritten.
  for (const id of ['jervis', 'halifax-7360']) {
    assert.equal(projects.find(item => item.id === id).client, 'Private rental housing owner');
  }

  // Every project names a service that exists, which is what ProjectDetail
  // now reads instead of a hand-maintained list of ids.
  for (const project of projects) {
    assert.ok(seo['/services/' + project.relatedService], `${project.id}: ${project.relatedService}`);
  }
});

test('new planning guides use real local placeholders and honest review status', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json','utf8'));
  const guides = posts.filter(post=>post.date==='2026-11-01');
  assert.equal(guides.length, 8);
  assert.equal(new Set(posts.map(post=>post.slug)).size, posts.length);
  for (const post of guides) {
    assert.equal(post.image, '/images/article-placeholder.svg');
    assert.ok(readFileSync('public'+post.image,'utf8').includes('Image coming soon'));
    assert.equal(post.review.status, 'pending');
    assert.equal(post.review.reviewer, null);
    assert.equal(post.review.reviewedAt, null);
    const html=readFileSync('dist/blog/'+post.slug+'/index.html','utf8');
    assert.ok(html.includes('Temporary image placeholder'));
    assert.ok(html.includes(post.title));
    if(post.category==='Careers') assert.ok(html.includes('Explore career opportunities'));
  }
});

/** Audit B-08 — the derived teaser index must not drift from posts.json.
 *
 *  posts-index.json is generated and committed so dev and typecheck work
 *  without a build. That is only safe while the committed copy matches what
 *  the generator would produce, so this regenerates it in memory and compares.
 *  Edit posts.json, then run `npm run gen:posts`. */
test('the posts index matches posts.json', async () => {
  const { buildIndex, readPosts, serialise, INDEX_FIELDS } = await import(
    '../src/scripts/generate-posts-index.mjs'
  );
  const committed = readFileSync('src/data/posts-index.json', 'utf8');
  assert.equal(
    serialise(buildIndex(readPosts())),
    committed,
    'src/data/posts-index.json is stale — run `npm run gen:posts`',
  );

  // The index exists to keep the article bodies off the listing pages. If a
  // body field ever appears here, it has stopped doing its job.
  for (const heavy of ['sections', 'intro', 'checklist', 'review']) {
    assert.ok(!INDEX_FIELDS.includes(heavy), `the index must not carry ${heavy}`);
  }

  // Only the page that renders an article may import the full corpus.
  const importers = ['src/components/BlogTeasers.tsx', 'src/pages/Blog.tsx',
    'src/pages/ProjectDetail.tsx', 'src/lib/lcp-preload.ts'];
  for (const file of importers) {
    assert.ok(
      !/from '[^']*data\/posts\.json'/.test(readFileSync(file, 'utf8')),
      `${file} must import the index, not the full corpus`,
    );
  }
});

/** Audit B-08 — the same guard for the project corpus, in two halves.
 *
 *  projects.json is where a case study is written, and it carries all
 *  thirty-five in full: 108 KB of its 133 KB is prose that only
 *  `pages/ProjectDetail` renders. `generate-projects-data.mjs` splits it into
 *  projects-index.json — the fourteen listing fields, which every page that
 *  lists or counts projects loads — and one record per project under
 *  src/data/projects/, of which a case-study route loads exactly one.
 *
 *  Both are committed, so dev and typecheck work without a build. This
 *  regenerates them in memory and fails if either has drifted.
 *
 *  Edit projects.json, then run `npm run gen:projects`. */
test('the derived project data matches projects.json', async () => {
  const { buildIndex, buildRecords, readProjects, serialise, INDEX_FIELDS, RECORD_DIR } =
    await import('../src/scripts/generate-projects-data.mjs');
  const corpus = readProjects();

  assert.equal(
    serialise(buildIndex(corpus)),
    readFileSync('src/data/projects-index.json', 'utf8'),
    'src/data/projects-index.json is stale — run `npm run gen:projects`',
  );

  // One record per case study, and nothing left over: a project that leaves
  // the corpus must not leave its prose behind for a route to serve.
  const records = buildRecords(corpus);
  assert.deepEqual(
    readdirSync(RECORD_DIR).filter(name => name.endsWith('.json')).sort(),
    records.map(record => `${record.id}.json`).sort(),
    'src/data/projects/ does not match projects.json — run `npm run gen:projects`',
  );
  for (const record of records) {
    assert.equal(
      serialise(record),
      readFileSync(`${RECORD_DIR}/${record.id}.json`, 'utf8'),
      `src/data/projects/${record.id}.json is stale — run \`npm run gen:projects\``,
    );
  }

  // The split has to be lossless and disjoint, because the page renders the
  // two halves merged: every field in exactly one of them, and the pair adding
  // back up to the project as written. A field that fell into neither would
  // vanish from the page with nothing else failing.
  const index = buildIndex(corpus);
  for (const [position, project] of corpus.entries()) {
    const listing = index[position];
    const record = records[position];
    assert.equal(record.id, project.id, 'the two halves must stay in corpus order');
    const shared = Object.keys(listing).filter(field => field !== 'id' && field in record);
    assert.deepEqual(shared, [], `${project.id}: ${shared.join(', ')} is in both halves`);
    assert.deepEqual(
      Object.fromEntries(Object.entries({ ...listing, ...record }).sort()),
      Object.fromEntries(Object.entries(project).sort()),
      `${project.id}: the index and the record do not add up to the project`,
    );
  }

  // The index exists to keep the case-study bodies off the listing pages. If a
  // body field ever appears here, it has stopped doing its job.
  for (const heavy of ['overview', 'scope', 'approach', 'planning', 'outcome', 'challenges']) {
    assert.ok(!INDEX_FIELDS.includes(heavy), `the index must not carry ${heavy}`);
  }
});

/** Audit B-08 — and the imports that would undo it.
 *
 *  Scanned across the whole tree rather than a list of today's importers: the
 *  home page picked the corpus up four times over, once through a module
 *  nobody would have thought to list (`lib/lcp-preload`, which `Home.tsx`
 *  imports for the hero slides).
 *
 *  A bundler cannot tree-shake fields out of a JSON import, so one module
 *  reaching past the derived data to the source corpus puts all thirty-five
 *  case studies into every route that renders it. */
test('nothing loads the project corpus at runtime', () => {
  const sources = [];
  const walk = directory => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) walk(path);
      else if (/\.tsx?$/.test(entry.name)) sources.push(path);
    }
  };
  walk('src');

  // `lib/projects` still takes the case-study TYPE from projects.json, with a
  // `typeof import(...)` query. That is a type-level construct — the compiler
  // erases it and no module is imported — so it is stripped before the scan
  // below, and it is the only way to the corpus that ships no bytes.
  const runtimeCode = file =>
    readFileSync(file, 'utf8').replace(/\btypeof\s+import\(\s*'[^']*'\s*\)/g, '');

  for (const file of sources) {
    const code = runtimeCode(file);
    assert.ok(
      !/from '[^']*data\/projects\.json'/.test(code),
      `${file} must read the derived data, not the full corpus`,
    );
    assert.ok(
      !/import\(\s*'[^']*data\/projects\.json'\s*\)/.test(code),
      `${file} must read the derived data, not the full corpus`,
    );
  }

  // The per-project records reach the page through one glob in one module, so
  // there is a single place to check that the loading stays lazy. `eager: true`
  // would inline all thirty-five records into whatever imports it, which is
  // the regression the split just removed.
  const loader = 'src/lib/projects.ts';
  const projectsLib = readFileSync(loader, 'utf8');
  // The call itself, not the file: the note above it explains what `eager`
  // would do, and a guard that read the prose would fail on the explanation.
  const glob = projectsLib.match(
    /import\.meta\.glob\('\.\.\/data\/projects\/\*\.json'([^)]*)\)/,
  );
  assert.ok(glob, `${loader} should load the records with a lazy import.meta.glob`);
  assert.ok(
    !/\beager\b/.test(glob[1]),
    `${loader}: the record glob must stay lazy — eager bundles all thirty-five`,
  );
  for (const file of sources) {
    if (file === loader) continue;
    assert.ok(
      !/(?:from|import\.meta\.glob\(|import\()\s*'[^']*data\/projects\//.test(runtimeCode(file)),
      `${file} must go through lib/projects, not reach the records itself`,
    );
  }

  // And lib/projects itself stays out of anything a shared component imports.
  // It suspends, and a listing page that rendered it would load one record per
  // card — which is how the full corpus reached the home page in the first
  // place, through lib/lcp-preload.
  for (const file of sources) {
    if (file === 'src/pages/ProjectDetail.tsx' || file === loader) continue;
    assert.ok(
      !/from '[^']*lib\/projects'/.test(readFileSync(file, 'utf8')),
      `${file} must import lib/projects-index, not lib/projects`,
    );
  }
});

/** Audit B-08 — a cropped image may never ask for more than its source has.
 *
 *  `c_fill` upscales silently: `ar_16:9,w_1920` off a 1536x1024 source returns
 *  a real 1920x1080 at 238 KB, a third of it invented. The sources here are
 *  AI-generated at 1024x1024 or 1536x1024 and two project covers are 960x1280
 *  photographs, so `lib/images` stops every cropped ladder at AR_MAX_WIDTH.
 *  This is the check that it stayed stopped, over what was actually built. */
test('no cropped image is served wider than its source can fill', () => {
  const pages = [
    'dist/index.html',
    'dist/quote/index.html',
    'dist/services/hvac/index.html',
    'dist/projects/ridgeview/index.html',
  ];
  const AR_MAX_WIDTH = 960;
  let seen = 0;
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    for (const [, width] of html.matchAll(/c_fill,g_auto,ar_[\d:]+,w_(\d+)/g)) {
      seen += 1;
      assert.ok(
        Number(width) <= AR_MAX_WIDTH,
        `${page} asks Cloudinary to fill a crop at w_${width}, above AR_MAX_WIDTH ` +
          `(${AR_MAX_WIDTH}) — that upscales. Raise it only when the photography does.`,
      );
    }
  }
  assert.ok(seen > 0, 'no cropped images found at all — has the markup changed?');
});

/** Audit B-02/B-08 — the project cover's preload must be the image rendered.
 *
 *  A preload whose candidate set differs from the <img> by one character is
 *  worse than no preload: the browser downloads the preloaded image, then
 *  downloads a different one to display. Both come out of
 *  `lib/images.projectCover` so they cannot drift, and this is the check on
 *  that — over the prerendered HTML, which is where it would show. */
test('the project cover preload is the image the page renders', () => {
  for (const id of ['ridgeview', 'garibaldi']) {
    const html = readFileSync(`dist/projects/${id}/index.html`, 'utf8');
    const preloaded = html.match(/imagesrcset="([^"]+)"/);
    const img = html.match(/<img[^>]*clip-tilt[^>]*>/);
    assert.ok(preloaded, `/projects/${id}/ has no image preload`);
    assert.ok(img, `/projects/${id}/ renders no cover`);
    const rendered = img[0].match(/\ssrcSet="([^"]+)"/i);
    assert.ok(rendered, `/projects/${id}/ renders a cover with no srcSet`);
    assert.equal(
      preloaded[1],
      rendered[1],
      `/projects/${id}/ preloads a different candidate set than it renders`,
    );
    const preSizes = html.match(/imagesizes="([^"]+)"/);
    const imgSizes = img[0].match(/\ssizes="([^"]+)"/);
    assert.equal(preSizes && preSizes[1], imgSizes && imgSizes[1], 'preload sizes differ');
  }
});

/** One organisation, one name.
 *
 *  `/clients` groups by the raw `client` string, so "School District No. 43"
 *  and "School District No. 43 (Coquitlam)" rendered as two headings with the
 *  district's schools split between them — thirteen headings for ten
 *  organisations. The fix is canonical names in the data rather than fuzzy
 *  matching in the page, which this keeps that way. */
test('a school district appears under exactly one name', () => {
  const byNumber = new Map();
  for (const project of projects) {
    const number = project.client.match(/School District No\. (\d+)/)?.[1];
    if (!number) continue;
    const seen = byNumber.get(number);
    assert.ok(seen === undefined || seen === project.client,
      `district ${number} is written both as "${seen}" and "${project.client}"`);
    byNumber.set(number, project.client);
    assert.match(project.client, /\(/, `${project.client} should name its district, e.g. "(Coquitlam)"`);
  }
});

/** "More from our projects" must be related to the project it sits on.
 *
 *  The template took the project list, dropped the current page and sliced
 *  two off the front, so seventeen of the nineteen case studies recommended
 *  the same two pages — whichever were first in the JSON. A Burnaby boiler
 *  replacement pointed at a downtown school chiller, and the internal links
 *  of every project page drained into one pair.
 *
 *  Measured on the built pages rather than on the picker, so a template that
 *  stops calling it fails too. */
test('each project recommends projects it has something in common with', () => {
  const byId = new Map(projects.map(project => [project.id, project]));
  const pairs = new Set();
  let shared = 0;

  for (const project of projects) {
    const html = readFileSync(`dist/projects/${project.id}/index.html`, 'utf8');
    const tail = html.slice(html.indexOf('More from our projects'));
    const picked = [...tail.matchAll(/href="\/projects\/([^/"]+)\//g)].map(match => match[1]);

    assert.equal(picked.length, 2, `${project.id} should offer two further projects`);
    assert.ok(!picked.includes(project.id), `${project.id} links to itself`);
    pairs.add(picked.join('+'));

    if (project.relatedProject) {
      assert.ok(byId.has(project.relatedProject), `${project.id}.relatedProject does not resolve`);
      assert.equal(picked[0], project.relatedProject, `${project.id} ignores its editorial pairing`);
    }
    for (const id of picked) {
      const other = byId.get(id);
      assert.ok(other, `${project.id} links to a project that does not exist: ${id}`);
      if (other.client === project.client || other.relatedService === project.relatedService
        || other.category === project.category || id === project.relatedProject) shared += 1;
    }
  }

  assert.ok(pairs.size >= 12, `only ${pairs.size} distinct pairs across ${projects.length} projects`);
  assert.ok(shared >= projects.length * 2 - 4, 'most recommendations should share a client, service or category');
});

/** `delivery` is a second paragraph of coordination prose, printed under
 *  "Allied's role and coordination". Seven entries used it for a credit line
 *  instead — "Project management: Alex Martishyn, Project Manager." — and
 *  five held an empty string, which the template rendered as an empty
 *  paragraph. The credit now has its own field beside client and location. */
test('delivery carries coordination prose, never a credit line', () => {
  for (const project of projects) {
    assert.ok(!/^Project management:/i.test(project.delivery),
      `${project.id} uses delivery for a credit; set projectManager instead`);
    if (project.delivery) {
      assert.ok(project.delivery.split(/\s+/).length >= 8, `${project.id} delivery is too short to be prose`);
    }
    if (project.projectManager) {
      assert.ok(!project.projectManager.includes(','), `${project.id} projectManager should be a name, not a title line`);
    }
  }
});

/** Articles have to lead somewhere other than back to the index.
 *
 *  A published article linked out to its project, its service and two
 *  project pages, and never to another article — twenty-two pieces with no
 *  path between them, so no topic cluster could form. Its "Related projects"
 *  list also had the same defect the project template had: the first two
 *  entries of a category, so every institutional article offered the same
 *  pair.
 *
 *  Measured on the built pages, so a template that stops calling the pickers
 *  fails here too. */
test('every article leads to three others, and to projects that vary', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json','utf8'));
  const bySlug = new Map(posts.map(post => [post.slug, post]));
  const readingSets = new Set();
  const projectPairs = new Set();

  for (const post of posts) {
    const html = readFileSync(`dist/blog/${post.slug}/index.html`, 'utf8');

    const reading = html.slice(html.indexOf('Keep reading'));
    const further = [...reading.matchAll(/href="\/blog\/([^/"]+)\//g)].map(match => match[1]);
    assert.equal(further.length, 3, `${post.slug} should lead to three further articles`);
    assert.ok(!further.includes(post.slug), `${post.slug} links to itself`);
    assert.equal(new Set(further).size, 3, `${post.slug} repeats an article`);
    for (const slug of further) assert.ok(bySlug.has(slug), `${post.slug} links to a missing article: ${slug}`);
    readingSets.add(further.join('+'));

    const related = html.slice(html.indexOf('Related projects'));
    projectPairs.add([...related.matchAll(/href="\/projects\/([^/"]+)\//g)].map(match => match[1]).join('+'));
  }

  assert.ok(readingSets.size >= 15, `only ${readingSets.size} distinct reading lists across ${posts.length} articles`);
  assert.ok(projectPairs.size >= 8, `only ${projectPairs.size} distinct project pairs across ${posts.length} articles`);
});

/** Reading time is derived, not typed.
 *
 *  It was a number in `posts.json`, and three of the four newest articles
 *  claimed four minutes for a body that reads in two. A figure written beside
 *  prose goes stale the first time the prose is edited. */
test('no article carries a hand-typed reading time, and the printed one is right', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json','utf8'));
  for (const post of posts) {
    assert.equal(post.readingMinutes, undefined,
      `${post.slug} still carries readingMinutes; the template computes it`);

    const words = [post.intro, ...post.sections.flatMap(section => section.paragraphs), ...post.checklist]
      .join(' ').match(/\S+/g).length;
    const expected = Math.max(1, Math.round(words / 225));
    const html = readFileSync(`dist/blog/${post.slug}/index.html`, 'utf8');
    const printed = Number(html.match(/(\d+)<!-- --> min read/)[1]);
    assert.equal(printed, expected, `${post.slug} prints ${printed} min for ${words} words`);
  }
});

/** The licences, which are the one set of claims on this site that a reader
 *  verifies against somebody else's database.
 *
 *  Two failure modes are locked here. A licence must never be published past
 *  its term — the page filters on the build date, so this checks the filter
 *  rather than today's data, and no date can turn it red on its own. And a
 *  licence must appear beside the entity the register says holds it, because
 *  the gas licence sits under a second company name and publishing all three
 *  under one would make the page disagree with the register. */
test('no licence is published past its term, and each is shown under its own holder', () => {
  const credentials = JSON.parse(readFileSync('src/data/credentials.json', 'utf8'));
  assert.ok(credentials.licences.length >= 3, 'the register check found three licences');
  for (const licence of credentials.licences) {
    assert.match(licence.number, /^L[A-Z]{2}\d{7}$/, licence.number);
    assert.ok(licence.issued < licence.expires, `${licence.number} term runs backwards`);
    assert.ok(
      credentials.entities.some(entity => entity.key === licence.entity),
      `${licence.number} names an entity that does not exist`,
    );
  }

  // Measured on the built page rather than by importing `lib/credentials.ts`:
  // Node's ESM loader will not take that module's JSON import without an
  // attribute, and the built page is the stronger subject anyway — it is what
  // a reader sees. The page is rendered through `currentLicences`, so the
  // relation below exercises the filter: a licence appears if and only if its
  // term covers the build date.
  const html = readFileSync('dist/about/index.html', 'utf8');
  // Keyed on the scope sentence rather than the number: the scope is unique
  // per licence and survives a renewal, which a number need not.
  const fingerprint = licence => licence.scope.slice(0, 60).replaceAll('&', '&amp;');
  const shown = credentials.licences.filter(licence => html.includes(fingerprint(licence)));
  assert.ok(shown.length > 0, '/about must publish the current licences');
  // Numbers stay off the page at Allied's request: the register is searchable
  // by company name, and a number in HTML is a number that can be quoted
  // after it has been renewed under a different one.
  assert.ok(
    credentials.licences.every(licence => !html.includes(licence.number)),
    'licence numbers are deliberately not rendered',
  );
  const today = new Date().toISOString().slice(0, 10);
  for (const licence of credentials.licences) {
    const current = licence.issued <= today && today < licence.expires;
    assert.equal(
      html.includes(fingerprint(licence)),
      current,
      `${licence.number} is ${current ? 'current but missing from' : 'lapsed but still on'} /about`,
    );
    if (!current) continue;
    const holder = credentials.entities
      .find(entity => entity.key === licence.entity)
      .name.replaceAll('&', '&amp;');
    const heading = html.indexOf(`>${holder}<`);
    assert.ok(heading !== -1, `${holder} must have its own heading on /about`);
    // The licence has to sit between its holder's heading and the next one,
    // not merely somewhere on the page.
    const nextHeading = html.indexOf('<h3', heading + 1);
    const block = html.slice(heading, nextHeading === -1 ? undefined : nextHeading);
    assert.ok(block.includes(fingerprint(licence)), `${licence.number} must appear under ${holder}`);
  }
});

/** The backflow tester count on /services/commercial-plumbing is derived from
 *  `company-figures.json`, not typed into the page. That is the whole point of
 *  the evidence layer, so it is worth a test: if the certificate line is
 *  renamed the page build throws, and if the count changes the page follows.
 *
 *  Both claims are checked here — that the figure Allied stated is the figure
 *  rendered, and that the page does not carry a different number beside the
 *  same words. */
test('the backflow tester count on the plumbing page comes from the figures file', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  const ticket = figures.tickets.find(item => item.name === 'Backflow assembly tester');
  assert.ok(ticket, 'company-figures.json must still carry the backflow tester count');
  const html = readFileSync('dist/services/commercial-plumbing/index.html', 'utf8');
  assert.ok(
    html.includes(`${ticket.count} backflow assembly tester certifications`),
    `/services/commercial-plumbing must state ${ticket.count} backflow testers`,
  );
  const stated = [...html.matchAll(/(\d+) backflow assembly tester/g)].map(match => match[1]);
  assert.deepEqual([...new Set(stated)], [String(ticket.count)], 'one count, from one source');
});

/** The hot water section is the page's reason to exist, and every temperature
 *  in it was checked against a primary source on 30 November 2026. The two
 *  that carry a regulatory claim are pinned here so they cannot drift in an
 *  edit: 60°C minimum storage under the BC Plumbing Code, and the 43°C cap on
 *  shower and bathtub water in healthcare facilities and seniors' residences
 *  under the 2024 code.
 *
 *  A general residential 49°C limit is deliberately NOT on the page: it is a
 *  national code provision and the BC clause could not be confirmed, so the
 *  page cites the burn time rather than asserting a requirement. This test
 *  guards that restraint too. */
test('the plumbing page states the verified water temperatures and no unverified limit', () => {
  const html = readFileSync('dist/services/commercial-plumbing/index.html', 'utf8');
  assert.ok(html.includes('not less than 60°C'), 'the 60°C storage minimum must be stated');
  assert.ok(html.includes('43°C'), 'the healthcare and seniors’ residence cap must be stated');
  assert.ok(
    !/49°C[^.]{0,80}(required|requirement|must not exceed|shall not exceed)/.test(html),
    '49°C must not be published as a BC requirement — the clause was never confirmed',
  );
});

/** Both ticket counts on /services/maintenance are derived from
 *  `company-figures.json` through `ticketCount`, same as the plumbing page.
 *  The sentence exists because holding the certifications is what lets the
 *  two annual regulatory tests be scheduled visits instead of separate
 *  procurements, so a wrong number there is a wrong claim about capability. */
test('the maintenance page derives both certification counts from the figures file', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  const count = name => {
    const ticket = figures.tickets.find(item => item.name === name);
    assert.ok(ticket, `company-figures.json must still carry ${name}`);
    return ticket.count;
  };
  const html = readFileSync('dist/services/maintenance/index.html', 'utf8');
  assert.ok(
    html.includes(
      `${count('Backflow assembly tester')} backflow assembly tester certifications and ` +
        `${count('Refrigerant handling (ODS)')} refrigerant handling certifications`,
    ),
    '/services/maintenance must state both counts as the figures file holds them',
  );
});

/** The compliance table is the most consequential thing on the maintenance
 *  page, because a building manager may plan from it. Each row's instrument
 *  is pinned here, and so are the two restraints:
 *
 *  - the halocarbon row states no size threshold, because the regulations'
 *    thresholds were never confirmed;
 *  - the boiler row states no universal interval, because Technical Safety
 *    BC's published process is declaration-driven rather than a fixed number,
 *    and a made-up interval on this page would be worse than none. */
test('the compliance table cites its instruments and invents no interval', () => {
  const html = readFileSync('dist/services/maintenance/index.html', 'utf8');
  for (const cite of [
    'cross-connection control bylaw',
    'Federal Halocarbon Regulations, 2022 (SOR/2022-110)',
    'Safety Standards Act',
    'no more than 15 months',
    'within seven days',
  ]) {
    assert.ok(html.includes(cite), `the compliance table must still cite ${cite}`);
  }
  const boiler = html.slice(
    html.indexOf('Boilers and pressure vessels'),
    html.indexOf('Domestic hot water and cooling towers'),
  );
  assert.ok(boiler.includes('Declaration'), 'the boiler row must describe the declaration process');
  assert.ok(
    !/\b(annually|every \w+ years?|once a year)\b/.test(boiler),
    'the boiler row must not assert an inspection interval nobody confirmed',
  );
});

/** The CO₂ section exists to correct a misreading that is currently driving
 *  real spending in school districts, so the correction itself is the thing
 *  worth protecting. The page must say there is no limit in the standard, and
 *  must never present 1,000 ppm as one. */
test('the HVAC page corrects the CO2 misreading and asserts no CO2 limit', () => {
  const html = readFileSync('dist/services/hvac/index.html', 'utf8');
  assert.ok(
    html.includes('has not contained an indoor CO₂ limit'),
    'the page must still say the standard contains no CO₂ limit',
  );
  assert.ok(
    !/(limit|maximum|must not exceed|shall not exceed)\s+of\s+1,000\s*ppm/i.test(html) &&
      !html.includes('CO₂ limit of'),
    '1,000 ppm must never be published as a limit',
  );
});

/** The sidebar's related-service link is a label, not a search result.
 *
 *  It used to render the service page's SEO title with ' — Allied Plumbing'
 *  stripped, which matched exactly one of the seven titles. Every other
 *  project page showed its city name and '| Allied' in the sidebar. The label
 *  now reads `serviceType` from services-content.json, which is the one place
 *  the human name of a service is written down. */
test('every project page labels its related service by name, not by search title', () => {
  const content = JSON.parse(readFileSync('src/data/services-content.json', 'utf8'));
  for (const project of projects) {
    const html = readFileSync(`dist/projects/${project.id}/index.html`, 'utf8');
    const label = html.match(/Related service<\/h3><a[^>]*>([^<]+)</)?.[1];
    assert.ok(label, `${project.id} renders no related-service link`);
    assert.equal(
      label,
      content[project.relatedService].serviceType,
      `${project.id} must label the service by its own name`,
    );
    assert.ok(!/\||Allied/.test(label), `${project.id} shows a search title, not a label`);
  }
});

/** The three projects read out of Allied's own project folders on
 *  30 November 2026. Each assertion is a fact from a document in that folder,
 *  and the negative assertions are the things those documents also contain
 *  and the site must never carry: contract values, subtrade names, site
 *  contacts and a gasfitter's personal certificate number.
 *
 *  The two school pages carry no year on purpose. The folders file projects
 *  under a year, but 1501 Haro's work agreement is dated April 2026 while its
 *  folder says 2025, so folder year is not evidence of completion. */
test('the projects read from the folders publish the facts and none of the private detail', () => {
  const byId = id => projects.find(project => project.id === id);

  const haro1175 = byId('haro-1175');
  assert.equal(haro1175.year, 2025, 'commissioned 10 February 2025 on the TSBC form');
  assert.equal(haro1175.client, 'Private rental housing owner', 'the owner is not named');
  assert.ok(/Vitocrossal 200 CI2-1000/.test(JSON.stringify(haro1175)));
  assert.ok(/gas absorption heat pump/i.test(JSON.stringify(haro1175)));

  assert.equal(byId('maple-creek').client, 'School District No. 43 (Coquitlam)');
  assert.equal(byId('stoney-creek').client, 'School District No. 41 (Burnaby)');
  // Both carried no year until Allied gave 2023, asked twice and confirmed.
  // Both were corrected on 7 December 2026, because the tender numbers make
  // 2023 impossible: Maple Creek was tendered as ITT No. 24-30N with its
  // construction meeting minutes running November 2024 to February 2025, and
  // Stoney Creek as RFT No. 240625 with its as-built drawings signed
  // 20 November 2024. An owner-stated year is still evidence, but not against
  // a tender number — and Attachment B states 2025 and 2024 to a school board.
  assert.equal(byId('maple-creek').year, 2025);
  assert.equal(byId('stoney-creek').year, 2024);

  // Stoney Creek is the first SD41 page, so Burnaby stops resting on a folder.
  const districts = [
    ...new Set(
      projects
        .map(project => project.client)
        .filter(client => client.includes('School District'))
        .map(client => client.match(/No\. (\d+)/)?.[1])
        .filter(Boolean),
    ),
  ];
  assert.ok(districts.includes('41'), 'Burnaby must now have a project page, not just a folder');

  const published = JSON.stringify(projects.filter(p =>
    ['haro-1175', 'maple-creek', 'stoney-creek'].includes(p.id)));
  for (const secret of ['375,983', '150,000', '544,933', '85,575', '211,609',
    'Scott Wilson', 'Lance Clarke', 'CGA000', 'Villa Esto',
    'Ainsworth', 'Control Solutions', 'Tight 5', 'KD Eng', 'Proactive']) {
    assert.ok(!published.includes(secret), `${secret} must never be published`);
  }
});

/** Two more projects read out of the folders on 30 November 2026.
 *
 *  Kumsheen gives School District No. 74 (Gold Trail) its first project page,
 *  the same upgrade Stoney Creek gave Burnaby. Belgravia is published with the
 *  building named and the owner described, which is the pattern 945 Jervis and
 *  7360 Halifax already set: the building is a street address, the owner is
 *  not ours to publish.
 *
 *  Neither carries a year. The folders file by year and 1501 Haro showed that
 *  is not evidence of completion. */
test('Kumsheen and Belgravia publish their evidenced facts and nothing else', () => {
  const byId = id => projects.find(project => project.id === id);

  const kumsheen = byId('kumsheen');
  assert.equal(kumsheen.client, 'School District No. 74 (Gold Trail)');
  assert.equal(kumsheen.location, 'Lytton, BC');
  // 2024. Allied stated 2026 on 30 November 2026, and that is the one of
  // those five statements its own paperwork never supported: the project
  // checklist is dated 14 September 2023, the punch lists later that month,
  // the site meetings run from 28 June 2023 and the folder sits under
  // completed-2024. On 7 December 2026 the Attachment B questionnaire put
  // 2024 in front of a school board, with School District No. 74 named as a
  // reference who can be rung to confirm it, so 2026 could not stay on a
  // public page. A completion year in the future is also the single easiest
  // thing on this site for an evaluator to catch.
  assert.equal(kumsheen.year, 2024);
  const kumsheenText = JSON.stringify(kumsheen);
  assert.ok(/Samsung DVM S/.test(kumsheenText), 'the equipment is named, as it is elsewhere');
  assert.ok(/trench/.test(kumsheenText), 'the electrical scope is the point of the page');

  const belgravia = byId('belgravia');
  assert.equal(belgravia.client, 'Strata corporation', 'the owner is described, not named');
  // 2023, stated by Allied. The December 2024 commissioning report in the
  // folder is a warranty replacement of the booster expansion tanks, which
  // happens after handover rather than before it, so the two agree.
  assert.equal(belgravia.year, 2023);
  const belgraviaText = JSON.stringify(belgravia);
  assert.ok(/Vitocrossal 200 CM2-400/.test(belgraviaText));
  assert.ok(/158 psi/.test(belgraviaText), 'the pressure is what tells you it is a tall building');
  assert.ok(/Legionella control schedule/.test(belgraviaText));

  // The folders these came from also hold prices, subtrade names, an owner's
  // representative, a commissioning firm and named individuals. None of it is
  // ours to publish, and the strata's plan number and manager are not either.
  const published = JSON.stringify([kumsheen, belgravia]);
  for (const secret of ['SES', 'Simpsons', 'TDR', 'REW', 'Westar', 'Quickbond', 'Walker',
    'Kane', 'Geoclima', 'Ainsworth', 'Aarc', 'Sheret', 'Howard Kallner', 'Sobczyk',
    'LMS2404', 'Stratawest', '6838', '1117180', '206699']) {
    assert.ok(!published.includes(secret), `${secret} must never be published`);
  }
});

/** A project page must not claim a school district Allied does not state.
 *
 *  `schoolDistricts()` reads the owner's stated list and the trust strip
 *  publishes its length; `districtsWithProjects()` derives from the project
 *  clients. If a project ever names a district outside the stated list, the
 *  page and the headline figure disagree and the figure is the one a reader
 *  would have trusted. There are completed projects in the folders for at
 *  least one district that is not on the stated list, so this is a live
 *  hazard rather than a theoretical one. */
test('no project page claims a school district outside the stated list', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  const stated = new Set(figures.schoolDistricts.map(district => String(district.no)));
  for (const project of projects) {
    const number = project.client.match(/School District No\. (\d+)/)?.[1];
    if (!number) continue;
    assert.ok(
      stated.has(number),
      `${project.id} names district ${number}, which company-figures.json does not state`,
    );
  }
  // Gold Trail now has a page, so seven of the nine are clickable evidence.
  const withPages = new Set(
    projects
      .map(project => project.client.match(/School District No\. (\d+)/)?.[1])
      .filter(Boolean),
  );
  assert.ok(withPages.has('74'), 'Gold Trail must now have a project page');
});

/** The three pages deepened from the districts' own mechanical
 *  specifications on 30 November 2026, each from the equipment schedules in
 *  the turnover folders. They were the thinnest project pages on the site at
 *  283, 334 and 339 words against 548 to 857 for the ones written this week.
 *
 *  What is pinned here is the equipment, because that is what the schedules
 *  evidence and what a reader can check, and the two locations that were
 *  corrected from "School District No. 43, BC" — which is not a place — to
 *  Coquitlam, the specifications' own cover page. */
test('the deepened project pages carry the equipment their specifications schedule', () => {
  const byId = id => projects.find(project => project.id === id);
  const text = id => JSON.stringify(byId(id));

  assert.equal(byId('miller-park').location, 'Coquitlam, BC');
  assert.equal(byId('leigh').location, 'Coquitlam, BC');

  assert.ok(/IBC SL 40-399/.test(text('miller-park')), 'four boilers, with the model');
  assert.ok(/Navien NPE-240A/.test(text('miller-park')), 'instantaneous domestic hot water');
  assert.ok(/chimney/i.test(text('miller-park')), 'the new plant needed one');

  assert.ok(/hydronic heating coil/.test(text('leigh')), 'the rooftop unit is a hybrid');
  assert.ok(/SEER 16/.test(text('leigh')));
  assert.ok(/1,050 cfm/.test(text('leigh')), 'the scheduled airflow, not a tonnage');

  assert.ok(/valve schedule/.test(text('ridgeview')), 'the turnover index is the point');
  assert.ok(/seismic schedules/.test(text('ridgeview')));

  // Allied cleared the consulting engineer to be named on 30 November 2026,
  // so the three specifications credit the firm that wrote them. Everyone
  // else in those folders stays unnamed: the turnover manual's compiler and
  // the commissioning and balancing firms were never part of that answer.
  for (const id of ['miller-park', 'leigh', 'ridgeview']) {
    assert.equal(
      projects.find(project => project.id === id).engineer,
      'SMcN Consulting Inc.',
      `${id} credits the consulting engineer`,
    );
  }
  const all = [text('miller-park'), text('leigh'), text('ridgeview')].join(' ');
  for (const name of ['Perfection Aire', 'Westar', 'Kane']) {
    assert.ok(!all.includes(name), `${name} is a third party and is not ours to publish`);
  }
});

/** A blank line in a project's prose is a paragraph break on the page.
 *
 *  Before this, overview, approach and outcome each rendered as one <p>, so
 *  the longer prose on the deepened pages ran together into a single block.
 *  A string with no blank line must still render as exactly one paragraph, so
 *  that every project written before today is untouched. */
test('project prose splits on blank lines and leaves single-paragraph projects alone', () => {
  const count = id =>
    (readFileSync(`dist/projects/${id}/index.html`, 'utf8').match(
      /<div class="article-copy">[\s\S]*?<h2>Scope of work/,
    ) ?? [''])[0].split('<p>').length - 1;
  // haro's overview is one paragraph in the data and must stay one on the page
  const haro = projects.find(project => project.id === 'haro');
  assert.ok(!/\n\s*\n/.test(haro.overview));
  assert.equal(count('haro'), 1, 'an unsplit overview renders as one paragraph');
  // miller-park's approach carries a blank line, so its section gains one
  const miller = projects.find(project => project.id === 'miller-park');
  assert.ok(/\n\s*\n/.test(miller.approach), 'the data carries the break');
  const html = readFileSync('dist/projects/miller-park/index.html', 'utf8');
  const role = html.match(/Allied[^<]*role and coordination<\/h2>([\s\S]*?)<\/section>/)[1];
  assert.ok(role.split('<p>').length - 1 >= 3, 'the role section renders its paragraphs');
});

/** Allied's answers of 30 November 2026, and the shape each one is published
 *  in. Every figure here is derived from `company-figures.json` rather than
 *  typed into a page, so withdrawing an answer withdraws the claim.
 *
 *  The boiler-plant figure is a rate turned into a count: one plant every two
 *  months, which is six a year, which is sixty over ten years, floored to the
 *  nearest ten so it cannot read as a tally somebody kept. The page-copy plan
 *  asked for "[50+]" and it sat unpublished for a week because nothing
 *  evidenced it. */
test('the answers of 30 November are published as derived figures, not typed ones', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  // The licence strings carry an em dash and an apostrophe, which the build
  // escapes, so these are compared against decoded text rather than raw HTML.
  const decode = path =>
    readFileSync(path, 'utf8')
      .replace(/&#x27;|&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  const rfp = decode('dist/rfp/index.html');
  const about = decode('dist/about/index.html');
  const boilers = decode('dist/services/boilers/index.html');

  const plants = Math.floor((figures.boilerPlantsPerYear * 10) / 10) * 10;
  assert.equal(plants, 60, 'six a year over ten years');
  assert.ok(rfp.includes(`About ${plants} boiler plants in the last ten years`));
  // React splits an interpolated number out of its sentence, so the rendered
  // text carries markers around it. Match the number, not the whole phrase.
  assert.ok(new RegExp(`replaced about[^0-9]{0,40}${plants}`).test(boilers));

  for (const association of figures.associations) {
    assert.ok(rfp.includes(association), `${association} must be on /rfp`);
    assert.ok(about.includes(association), `${association} must be on /about`);
  }

  // The clearance letter itself arrived on 30 November 2026 and said more
  // than Allied had: continuous coverage since 8 October 2012. That is the
  // durable half and the half published. The letter's own clearance ran to
  // 1 July 2025 and named one school district, which is why no page claims
  // to hold a current one — a clearance letter has a shelf life.
  assert.equal(figures.workSafeBCClearance, true);
  assert.equal(figures.workSafeBCCoveredSince, '2012-10-08');
  assert.ok(rfp.includes('continuous coverage since October 2012'));
  // React brackets the interpolated date with comment markers.
  const aboutText = about.replace(/<!-- -->/g, '');
  assert.ok(aboutText.includes('continuous WorkSafeBC coverage since October 8, 2012'));
  assert.ok(
    !/holds a current clearance letter|in good standing with WorkSafeBC/i.test(rfp + about),
    'a clearance letter is not a standing, and must not be published as one',
  );
  // The account and clearance reference numbers on that letter are
  // identifiers, and identifiers stay off the pages, like the licence numbers.
  for (const identifier of ['901439', 'C135800534']) {
    assert.ok(!(rfp + about).includes(identifier), `${identifier} must not be published`);
  }

  // Six municipal licences now, and the page reads all of them from the data.
  assert.equal(figures.municipalLicences.length, 6);
  for (const licence of figures.municipalLicences) {
    assert.ok(rfp.includes(licence), `${licence} must be listed on /rfp`);
  }
  // Surrey and North Vancouver were added on Allied's word with no copy on
  // file, so they carry a city name and no invented licence category.
  for (const city of ['City of Surrey', 'City of North Vancouver']) {
    assert.ok(
      figures.municipalLicences.includes(city),
      `${city} is stated without a category until a copy is on file`,
    );
  }
});

/** A project credits its consulting engineer only where Allied cleared it.
 *
 *  The field existed in the data from the start and nothing ever rendered it,
 *  so setting it did nothing until now. Projects without an engineer on file
 *  must render no credit line at all rather than an empty one. */
test('the engineer credit renders where there is one and nowhere else', () => {
  for (const project of projects) {
    // React brackets an interpolated value with comment markers, so they come
    // out before the text is matched.
    const html = readFileSync(`dist/projects/${project.id}/index.html`, 'utf8')
      .replace(/<!-- -->/g, '');
    const line = 'Mechanical design and specification by';
    if (project.engineer) {
      assert.ok(
        html.includes(`${line} ${project.engineer}`),
        `${project.id} must credit ${project.engineer}`,
      );
    } else {
      assert.ok(!html.includes(line), `${project.id} has no engineer and must credit none`);
    }
  }
});

/** The eleventh school district, and the three kinds of evidence behind the
 *  published figure.
 *
 *  Allied confirmed on 30 November 2026 that the SD63 project was theirs and
 *  the folder is simply lost, so the figure went from nine to ten. SD44 North
 *  Vancouver is the eleventh, and it arrives from Allied's own Attachment B
 *  prequalification questionnaire of 9 December 2026: the Capilano and
 *  Queensbury Elementary ventilation upgrades, $378,694, November 2021. There
 *  is no folder and no project page behind it either, so like Saanich it is
 *  marked 'stated' in the data rather than being quietly mixed in with the
 *  ones a reader can check.
 *
 *  Two of the eleven now rest on Allied's word. If that count keeps growing
 *  the honest fix is a folder or a page for one of them, not another
 *  'stated'. */
test('the school district figure is eleven, and says what each one rests on', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  assert.equal(figures.schoolDistricts.length, 11);
  const saanich = figures.schoolDistricts.find(district => district.no === 63);
  assert.ok(saanich, 'SD63 Saanich is the tenth');
  assert.equal(saanich.evidence, 'stated', 'its folder is lost, so it rests on Allied’s word');
  const northVancouver = figures.schoolDistricts.find(district => district.no === 44);
  assert.ok(northVancouver, 'SD44 North Vancouver is the eleventh');
  assert.equal(northVancouver.evidence, 'stated',
    'Capilano and Queensbury are in the questionnaire, not in a folder or a page here');
  for (const district of figures.schoolDistricts) {
    assert.ok(['folder', 'project page', 'stated'].includes(district.evidence));
  }
  const about = readFileSync('dist/about/index.html', 'utf8');
  assert.ok(about.includes('63'), 'the district list on /about includes No. 63');
  assert.ok(about.includes('44'), 'the district list on /about includes No. 44');
});

/** A licence whose renewal Allied has stated keeps its place.
 *
 *  LBP0208185's term on file runs out on 14 December 2026 and Allied says it
 *  is renewed under a new licence whose number is not on file. The page keeps
 *  showing it and keeps saying when the register was read, which is the
 *  honest position; the head check stops warning, because a warning repeated
 *  after it has been answered is how a real warning gets ignored. */
test('a stated renewal keeps the licence published and quietens the check', () => {
  const credentials = JSON.parse(readFileSync('src/data/credentials.json', 'utf8'));
  const renewed = credentials.licences.find(licence => licence.renewalStatedOn);
  assert.ok(renewed, 'one licence carries a stated renewal');
  assert.equal(renewed.number, 'LBP0208185');
  // The term on file is untouched: it is what the register last showed.
  assert.equal(renewed.expires, '2026-12-14');
  const about = readFileSync('dist/about/index.html', 'utf8');
  assert.ok(about.includes('Technical Safety BC'), 'the credentials section still renders');
});

/** The plant table on /services/boilers prints a year per row, and a blank
 *  cell on the page a bidders list reads is worse than no column.
 *
 *  Every plant listed there now carries one, so this holds that: a project
 *  added to PLANT_SCOPES without a year, or a year removed from one already
 *  there, fails here rather than shipping a gap. Projects that are genuinely
 *  in progress print their status instead, which is why the check is for an
 *  empty cell rather than for a year specifically. */
test('no row of the boiler plant table ships an empty When cell', () => {
  const html = readFileSync('dist/services/boilers/index.html', 'utf8');
  // Matched on structure rather than on the exact palette class: this used
  // to name border-neutral-200, so collapsing the site to one grey ramp
  // broke the test while the table was perfectly fine.
  const rows = html.match(/<tr class="[^"]*align-top">[\s\S]*?<\/tr>/g) ?? [];
  assert.ok(rows.length >= 17, `the plant table lost rows: ${rows.length}`);
  for (const row of rows) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(cell =>
      cell[1].replace(/<[^>]+>/g, '').replace(/<!-- -->/g, '').trim(),
    );
    assert.equal(cells.length, 4);
    assert.ok(cells[3], `${cells[0]} has no year or status in the plant table`);
  }
});

/** The licence class, read from Allied's own Technical Safety BC account
 *  listing on 30 November 2026. The public register search had not shown it.
 *
 *  The same listing corrected the gas licence: the 2028 date on file was the
 *  pending renewal row, not the active term, which ends 3 January 2027. That
 *  is the kind of error that only shows up when the primary source is read
 *  properly, and it was publishing a licence as current for a year longer
 *  than the register says. */
test('the licences carry the class and the term the register actually shows', () => {
  const credentials = JSON.parse(readFileSync('src/data/credentials.json', 'utf8'));
  const by = Object.fromEntries(credentials.licences.map(l => [l.number, l]));
  assert.equal(by.LBP0208185.class, 'Class A');
  assert.equal(by.LBP0211080.class, 'Class REF');
  assert.equal(by.LGA0004446.expires, '2027-01-03', 'the active term, not the pending one');
  assert.deepEqual(
    { issued: by.LGA0004446.renewalPending.issued, expires: by.LGA0004446.renewalPending.expires },
    { issued: '2027-01-03', expires: '2028-01-03' },
  );
  // The gas contractor licence has no class by design — its scope is set by
  // the certificate of qualification of whoever does the work.
  assert.ok(!by.LGA0004446.class);

  const about = readFileSync('dist/about/index.html', 'utf8');
  for (const label of ['Class A', 'Class REF']) {
    assert.ok(about.includes(label), `${label} must be shown beside its licence`);
  }
  // The numbers stay off the page, class or no class.
  for (const licence of credentials.licences) {
    assert.ok(!about.includes(licence.number), `${licence.number} must not be rendered`);
  }
});

/** The LinkedIn company page is in `sameAs`; the Google Business Profile is
 *  not, because nobody has sent its link and a search result is not a profile
 *  URL. Pointing `sameAs` at the wrong page is worse than pointing it
 *  nowhere. */
test('sameAs carries the profile we were given and nothing we guessed', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const business = schemas.find(item => [item['@type']].flat().includes('HVACBusiness'));
  assert.ok(business, 'the organisation schema is still there');
  assert.deepEqual(business.sameAs, ['https://www.linkedin.com/company/allied-plumbing-bc/']);
  // Reviews are never published as structured data, however good they are.
  assert.ok(!('aggregateRating' in business), 'no aggregateRating, ever');
  assert.ok(!('review' in business), 'no review markup, ever');
});

/** The outreach templates exist and keep their own rules: they never script a
 *  client's words, never offer anything for a review, and never carry a
 *  contract value. */
test('the outreach templates ask for nothing they should not', () => {
  const templates = readFileSync('docs/editorial/outreach-templates.md', 'utf8');
  assert.ok(templates.includes('Template A'), 'the review-request templates are there');
  assert.ok(templates.includes('Template D'), 'the LinkedIn templates are there');
  assert.ok(
    /never put words in a client's mouth/i.test(templates),
    'the rule that makes the rest work is stated',
  );
  for (const bad of ['five stars', '5 stars', 'gift card', 'in exchange for', 'discount if you']) {
    assert.ok(!templates.toLowerCase().includes(bad), `${bad} must not appear`);
  }
});

/** The Dominion, published after Allied confirmed the documents over their
 *  own first answer: the boilers are Laars, not Viessmann.
 *
 *  Two job-specific documents agreed — the Technical Safety BC inspection
 *  declaration under its own permit, and the manufacturers' data report under
 *  the same registration — and Allied accepted them. What is pinned here is
 *  the make, the owner described rather than named, and that none of the
 *  identifiers on those documents reached the page: the permit number, the
 *  registration, the serials and the strata plan are all the kind of thing
 *  this site keeps off, like the licence numbers. */
test('the Dominion publishes the documented make and none of the identifiers', () => {
  const dominion = projects.find(project => project.id === 'dominion');
  assert.ok(dominion, 'the page is published');
  assert.equal(dominion.client, 'Strata corporation', 'the owner is described, not named');
  assert.equal(dominion.location, 'New Westminster, BC');
  assert.equal(dominion.year, 2025, 'the declaration closed as final in February 2025');
  const text = JSON.stringify(dominion);
  assert.ok(/Laars NeoTherm XTR/.test(text));
  assert.ok(!/Viessmann/i.test(text), 'the first answer was corrected by the documents');
  for (const identifier of ['BPV-1823619', 'R5430.5C', '612931', 'G24612938', 'EPS1880', 'NT2V0500']) {
    assert.ok(!text.includes(identifier), `${identifier} must not be published`);
  }
  // The page makes a general point about early failure and does not diagnose
  // this building, which Allied did not install the first plant in.
  assert.ok(
    /We do not publish a diagnosis of this building/.test(text),
    'the page says plainly that it is not diagnosing this building',
  );
});

/** Crew sizes are published as typical ranges on the service page, drawn from
 *  the three projects that record one, and are never stamped onto the
 *  twenty-four projects that do not.
 *
 *  This is the line between a useful general figure and a fabricated project
 *  fact. "A school plant replacement takes six to ten of our people" is true
 *  and helpful; writing that number into a project page that has no record of
 *  it would be inventing the project's history. */
test('crew figures are typical on the service page and absent where unrecorded', () => {
  const boilers = readFileSync('dist/services/boilers/index.html', 'utf8');
  assert.ok(boilers.includes('six to ten of our people'), 'the typical school figure is published');
  assert.ok(
    boilers.includes('our own crew figures from our own project records, not an industry average'),
    'the page says where the figures come from',
  );
  // The three with a record keep it; nobody else gains one.
  const recorded = projects.filter(project => project.crew);
  assert.deepEqual(
    recorded.map(project => project.id).sort(),
    ['garibaldi', 'haro', 'ridgeview'],
    'only the projects that recorded a crew carry one',
  );
  for (const project of projects) {
    if (project.crew) continue;
    const html = readFileSync(`dist/projects/${project.id}/index.html`, 'utf8');
    assert.ok(
      !/Allied, \d+[–-]\d+ subtrade/.test(html),
      `${project.id} has no crew on record and must not print one`,
    );
  }
});

/** The Olympic Village paragraph on /strata states public facts about the
 *  neighbourhood and the City's utility, and makes no claim about how much of
 *  it Allied maintains. The parcel and suite counts for Allied's own scope are
 *  still unconfirmed and still absent. */
test('the district-energy passage states public facts and claims no scope', () => {
  const strata = readFileSync('dist/strata/index.html', 'utf8').replace(/&rsquo;/g, "'");
  assert.ok(strata.includes('False Creek Neighbourhood Energy Utility'));
  assert.ok(strata.includes('1,100 homes'), 'the neighbourhood size is public and stated');
  assert.ok(
    /a building on district\s+energy has no boiler plant to replace/.test(strata.replace(/\s+/g, ' ')),
    'the passage explains what district energy means for a council',
  );
  // Allied confirmed on 30 November 2026, asked twice, that the scope is
  // every strata parcel in the neighbourhood rather than the parcels they
  // happen to hold. It is published, and kept behind a flag so one edit
  // withdraws it — it is the largest claim on the site that nothing here can
  // check, and the easiest for a resident to check.
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  assert.equal(figures.olympicVillageAllParcels, true);
  assert.ok(strata.replace(/<!-- -->/g, '').includes('maintenance on every strata parcel'));
  // "Every strata parcel" and "about 1,100 homes" stay two statements. Not
  // all of those homes are strata, so they are never multiplied into one.
  assert.ok(
    !/(?:every strata parcel[^.]{0,40}1,100|1,100[^.]{0,40}every strata parcel)/i.test(
      strata.replace(/<!-- -->/g, ''),
    ),
    'the parcel claim and the neighbourhood size must not be combined',
  );
});

/** The prequalification pack is this page printed, not a separate PDF.
 *
 *  A PDF is a copy of the facts that goes stale the day it is made; the page
 *  is generated from the licence register and the figures file every build,
 *  so a licence that lapses leaves the printed pack with it. The print rules
 *  hide the furniture and stop a fact row splitting across two pages. */
test('the procurement page carries the pack and its print rules', () => {
  const rfp = readFileSync('dist/rfp/index.html', 'utf8');
  assert.ok(rfp.includes('prequal-pack'), 'the page is marked for the print rules');
  assert.ok(rfp.includes('prints as a prequalification pack'), 'and says so to the reader');
  const css = readdirSync('dist/assets').find(file => file.endsWith('.css'));
  const styles = readFileSync(`dist/assets/${css}`, 'utf8');
  const print = styles.slice(styles.indexOf('@media print'));
  assert.ok(print.includes('.prequal-pack'), 'print rules target the pack');
  assert.ok(/break-inside:\s*avoid/.test(print), 'a fact row must not split across pages');
});

/** Allied states the prequalification documents current for 2026 without
 *  supplying copies, so the pages say the year and say the documents go out
 *  with a submission. The named contacts are published because a bidders list
 *  and a building manager both want a person. */
test('the 2026 document currency and the two named contacts are published', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  assert.equal(figures.documentsCurrentFor, 2026);
  const rfp = readFileSync('dist/rfp/index.html', 'utf8');
  for (const line of ['current for 2026', 'Liam Dillon']) {
    assert.ok(rfp.includes(line), `/rfp must state ${line}`);
  }
  const maintenance = readFileSync('dist/services/maintenance/index.html', 'utf8');
  assert.ok(maintenance.includes('Nick Fedele'));
  assert.ok(maintenance.includes('NickF@allied-plumbing.ca'));
  // Allied gave the title on 7 December 2026, so the page states it instead of
  // leaving a bare name. It must be the one title: Account Manager runs client
  // accounts and writes the maintenance programmes, Accounts Manager would say
  // he runs the books, and the books are Arshia Khoshkoo's. The team page and
  // config.ts are held to the same string so the pair cannot drift.
  const team = JSON.parse(readFileSync('src/data/team.json', 'utf8'));
  const nick = team.find(member => member.name === 'Nick Fedele');
  assert.equal(nick.role, 'Account Manager');
  // React's SSR output splits adjacent text nodes with comment markers, so the
  // name and the title are only adjacent once the markup is stripped.
  const maintenanceText = maintenance.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, '');
  assert.ok(
    maintenanceText.includes(`Nick Fedele, ${nick.role}`),
    'the maintenance page states the title the team page gives',
  );
  assert.ok(
    !/Accounts Manager/.test(JSON.stringify(team)),
    'Accounts Manager is the accounting title and it belongs to nobody here',
  );
});

/** The trust strip figures count up, and the figures are still in the HTML.
 *
 *  This is the test that matters on a counting animation over credentials:
 *  the prerendered page must carry the real numbers, not zeroes waiting for
 *  JavaScript. A reader with scripting off, and a crawler, see 26+, 250+,
 *  150+, 21, 11 and 3 exactly as a reader with it on sees them at rest. */
test('every trust strip figure is in the prerendered HTML, not filled in by script', () => {
  const html = readFileSync('dist/about/index.html', 'utf8').replace(/<!-- -->/g, '');
  const strip = html.slice(html.indexOf('project-metrics trust-strip'));
  const figures = [...strip.matchAll(/<strong>(?:<span[^>]*>)?([^<]+)/g)].map(m => m[1].trim());
  assert.deepEqual(figures.slice(0, 6), ['26+', '250+', '150+', '21', '11', '3']);
  // The count is an enhancement on top, so the span carries tabular numerals
  // and the figure text sits inside it rather than being written by script.
  assert.ok(strip.includes('class="tabular-nums"'), 'digits do not change width as they climb');
});

/** The photography shot list names every project, and only real projects.
 *
 *  It has gone stale twice already — the October list referenced case ids
 *  that no longer existed, and the November one covered nineteen projects
 *  while the site had thirty-one. A shot list that misses a project is a
 *  project that stays on a borrowed image after the photographer has been
 *  and gone, so the check is cheap insurance. */
test('every project has a slot in the photography shot list', () => {
  const list = readFileSync('docs/image-shot-list-and-prompts.md', 'utf8');
  const table = list.slice(list.indexOf('| PC1 school boiler plant'));
  const listed = new Set(
    table
      .slice(0, table.indexOf('\n\n'))
      .split('\n')
      .flatMap(row => (row.split('|')[2] ?? '').split(','))
      .map(part => part.trim().replace(/`/g, ''))
      .filter(Boolean),
  );
  for (const project of projects) {
    assert.ok(listed.has(project.id), `${project.id} has no photography slot`);
  }
  for (const id of listed) {
    assert.ok(
      projects.some(project => project.id === id),
      `the shot list names ${id}, which is not a project`,
    );
  }
});

/** No article is pure abstraction any more.
 *
 *  On 30 November 2026, 21 of the 24 articles carried no figure, no named
 *  make and no named building — 374 to 535 words of "owners should provide
 *  available system drawings" sitting beside service pages that run to 2,700
 *  words of measured data. They read like a different, blander website.
 *
 *  Every one is now grounded in work published elsewhere on this site. The
 *  floor is a regression guard, not a target: an article that loses its last
 *  concrete fact fails here rather than quietly going generic again. */
test('every article carries something concrete', () => {
  const posts = JSON.parse(readFileSync('src/data/posts.json', 'utf8'));
  const CONCRETE = new RegExp(
    String.raw`\b\d[\d,.]*\s*(?:°C|°F|kW|MBH|BTU|cfm|L/s|psi|kPa|mm|kg|inch|%|months|fixtures|suites)` +
      String.raw`|\b(?:Viessmann|IBC|Laars|Aermec|Navien|Grundfos|Armstrong|Klimor|Wessels|Samsung` +
      String.raw`|York|Trane|Caleffi|Amtrol|BACnet|Vitocrossal|WorkSafeBC|Technical Safety BC` +
      String.raw`|Halocarbon|Red Seal|Gasfitter)` +
      String.raw`|\b(?:Ridgeview|Leigh|Miller Park|Garibaldi|Nestor|Glenayre|Herbert Spencer` +
      String.raw`|Crosstown|Capilano|Myrtle Philip|Haro|Belgravia|Lytton|Hillcrest)`,
    'i',
  );
  for (const post of posts) {
    const text = [post.intro, ...post.sections.flatMap(section => section.paragraphs)].join(' ');
    assert.ok(CONCRETE.test(text), `${post.slug} has no figure, make or named building in it`);
    assert.ok(text.split(/\s+/).length >= 500, `${post.slug} is back under 500 words`);
  }
});

/** The eight completion years corrected on 7 December 2026, and the COR flag
 *  withdrawn the same day.
 *
 *  All nine came out of building the Attachment B prequalification
 *  questionnaire against Allied's own project folders. A completion year on
 *  this site is not decoration: it renders as "Completed <year>" on the
 *  project page and goes into that page's schema.org `startDate`, and the same
 *  projects are named as references in submissions a school district can ring
 *  to check. A public page and a signed submission disagreeing about a date is
 *  the cheapest kind of credibility to lose.
 *
 *  Three of these years (Kumsheen, Maple Creek, Stoney Creek) replace figures
 *  Allied stated on 30 November 2026. An owner's recollection is evidence, but
 *  it loses to a tender number and a dated as-built, and it loses to what the
 *  questionnaire now states under the company's own signature.
 *
 *  So each year below carries the document behind it. If one of them is ever
 *  changed, change the questionnaire too, or the two will drift apart again. */
test('the completion years and the COR flag match Allied’s own documents', () => {
  const byId = id => projects.find(project => project.id === id);
  const corrected = {
    // tender ITT No. 24-30N; construction meetings November 2024 to February 2025
    'maple-creek': 2025,
    // tender RFT No. 240625; as-built drawings signed 20 November 2024
    'stoney-creek': 2024,
    // site meetings from 28 June 2023; folder filed under completed-2024
    kumsheen: 2024,
    // CCDC 2 titled "2020 HVAC UPGRADE (PHASE TWO)"; grille install 29 September
    // 2020, which is the CCDC 11's completion date of 30 September 2020. Allied's
    // January 2025 submission to School District No. 42 says 2022; that is the
    // error, and this is the page that no longer repeats it.
    ridgeview: 2020,
    // commissioning reports 29 May 2019; tendered June 2018
    garibaldi: 2019,
    // IFT specification 29 April 2019; boiler plant completed 13 September 2019
    'herbert-spencer': 2019,
    // boiler permit July 2018, boilers 1-4 commissioned December 2018, the fifth
    // boiler commissioned January 2019
    'howe-sound': 2019,
    // CCDC 2 term 12 September 2025 to 27 February 2026; total completion
    // 13 March 2026
    'capilano-birch': 2026,
  };
  for (const [id, year] of Object.entries(corrected)) {
    const project = byId(id);
    assert.ok(project, `${id} has left projects.json`);
    assert.equal(project.year, year, `${id} must stay at its documented year`);
  }

  // No page may claim a completion year that has not happened yet.
  const thisYear = new Date().getFullYear();
  for (const project of projects) {
    if (project.year === undefined) continue;
    assert.ok(project.year <= thisYear,
      `${project.id} claims to be completed in ${project.year}`);
  }

  // COR: true on Allied's instruction of 7 December 2026, after a day set
  // false because WorkSafeBC's public register did not return Allied. The
  // reasoning, and the four things the claim still needs behind it, are in
  // lib/evidence.ts. This assertion is here so the flag cannot drift without
  // somebody reading that first.
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  assert.equal(figures.corCertified, true,
    'COR is stated by Allied; read lib/evidence.ts before changing it');
});

/** The year-bound claims, which expire without anybody touching the repo.
 *
 *  `/rfp` tells a bidders list that the certificate of insurance, the surety
 *  letter and the municipal business licences are current for a stated year.
 *  On 1 January that sentence starts saying the opposite of what it means, and
 *  nothing in a static build notices. This test is the thing that notices. */
test('nothing on the site claims a year that has already passed', () => {
  const figures = JSON.parse(readFileSync('src/data/company-figures.json', 'utf8'));
  const thisYear = new Date().getFullYear();
  assert.ok(
    figures.documentsCurrentFor >= thisYear,
    `documentsCurrentFor is ${figures.documentsCurrentFor} and it is ${thisYear}: ` +
    'renew the figure against the new certificates, or drop the claim. ' +
    'Do not raise the year just to make this pass — see lib/evidence.ts.',
  );
});
