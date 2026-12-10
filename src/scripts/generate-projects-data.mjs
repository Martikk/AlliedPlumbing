import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/** Audit B-08 — keep the project corpus off the pages that do not render it.
 *
 *  projects.json is the one place a case study is written, and it carries all
 *  thirty-five in full: 133 KB, of which 108 KB is prose — scope, heading,
 *  overview, approach, planning, outcome, challenges and the facts box — that
 *  only `pages/ProjectDetail` renders. A bundler cannot tree-shake fields out
 *  of a JSON import, so every module that touched the file shipped the lot.
 *
 *  This splits it two ways, and nothing imports the source file at runtime any
 *  more:
 *
 *    projects-index.json     the fourteen listing fields, one array, 5.6 KB
 *                            gzipped. Everything that lists, counts, links to
 *                            or previews projects reads this.
 *    projects/<id>.json      the case-study fields, one file per project,
 *                            ~1.3 KB gzipped each. `lib/projects` loads one
 *                            of them, by dynamic import, for the page being
 *                            rendered.
 *
 *  Together they hold each project exactly once: a field is in the index or in
 *  the record, never in both, so the two files cannot disagree and splitting
 *  them costs no bytes on disk. The case-study page merges the two halves.
 *
 *  The first failure, 1-10 December, was the home page: the corpus reached it
 *  through four paths — ProjectsBanner, ClientTestimonials, WhoWeWorkFor and,
 *  by way of `lib/lcp-preload`, `lib/projects` — and it shipped all thirty-five
 *  case studies to show four thumbnails and a count. The index fixed that and
 *  left the case-study page carrying 142 KB of the 150 KB budget, because the
 *  template still loaded every project to render one. The records fix that:
 *  what a project page costs no longer depends on how many case studies exist.
 *
 *  Both outputs are generated and COMMITTED, so dev, typecheck and tests work
 *  without a build step. tests/content.test.mjs regenerates them in memory and
 *  fails if the committed copies have drifted, so projects.json stays the one
 *  source of truth. Edit it, then run `npm run gen:projects`. */

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(here, '../data/projects.json');
const INDEX_FILE = resolve(here, '../data/projects-index.json');

/** Where the per-project records live. Exported so the drift test can look for
 *  files the corpus no longer accounts for. */
export const RECORD_DIR = resolve(here, '../data/projects');

/** The fields a listing needs. Deliberately minimal: adding one here costs
 *  every visitor who never opens a project page, so add only what a card,
 *  a derived figure or an image preload actually reads.
 *
 *  Who reads what, so that nothing here is cargo:
 *    id, title            every card and link
 *    cover                card images, and the /projects/ LCP preload
 *    summary              cards on /projects, /thanks, the testimonial strip
 *                         and "More from our projects"
 *    client               /clients, the testimonial strip, the boiler plant
 *                         table, and the district count in lib/evidence
 *    category            /projects filter, and the institutional count on the
 *                         home page
 *    location, year       the /projects card meta line
 *    status               the /projects card, and the in-progress count on
 *                         /about
 *    delivery             the second sentence of a testimonial card
 *    featured             the two projects shown on the thank-you pages
 *    outcomeLine          the thank-you page card
 *    relatedService,
 *    relatedProject       the "More from our projects" picker
 *
 *  The case-study page reads these too — it is a project page, it shows the
 *  title and the client — and gets them from the index, which it already
 *  carries for the picker. So they are listed here and nowhere else.
 *
 *  Everything else — overview, scope, approach, planning, outcome, challenges,
 *  gallery, quote, engineer, contractType, valueRange, duration, crew,
 *  projectManager, heading, imageCaption, imageAlt, challenge, result — is read
 *  only by the case-study template, and goes into that project's own record. */
export const INDEX_FIELDS = [
  'id',
  'title',
  'category',
  'location',
  'client',
  'summary',
  'delivery',
  'outcomeLine',
  'cover',
  'featured',
  'status',
  'year',
  'relatedService',
  'relatedProject',
];

export function buildIndex(projects) {
  return projects.map(project => {
    const entry = {};
    for (const field of INDEX_FIELDS)
      if (project[field] !== undefined) entry[field] = project[field];
    return entry;
  });
}

/** One case study's own fields: `id`, then everything the index does not carry,
 *  in the order projects.json writes them.
 *
 *  `id` is repeated here on purpose. It is the only thing tying a record to the
 *  project it belongs to once the file is on its own — the glob key is the
 *  other, and a renamed file would silently serve the wrong case study. The
 *  drift test checks the two agree. */
export function buildRecord(project) {
  const record = { id: project.id };
  for (const [field, value] of Object.entries(project))
    if (!INDEX_FIELDS.includes(field)) record[field] = value;
  return record;
}

export function buildRecords(projects) {
  return projects.map(buildRecord);
}

export function readProjects() {
  return JSON.parse(readFileSync(SOURCE, 'utf8'));
}

export function serialise(value) {
  return JSON.stringify(value, null, 2) + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const projects = readProjects();
  const index = buildIndex(projects);
  writeFileSync(INDEX_FILE, serialise(index));

  mkdirSync(RECORD_DIR, { recursive: true });
  const records = buildRecords(projects);
  const written = new Set();
  for (const record of records) {
    writeFileSync(resolve(RECORD_DIR, `${record.id}.json`), serialise(record));
    written.add(`${record.id}.json`);
  }
  // A project that leaves the corpus must not leave its record behind. The
  // glob in lib/projects is the route's data source, so an orphan file is a
  // case study the site would still serve from a URL nothing links to.
  const stale = readdirSync(RECORD_DIR).filter(name => name.endsWith('.json') && !written.has(name));
  for (const name of stale) rmSync(resolve(RECORD_DIR, name));

  const bytes = records.reduce((total, record) => total + serialise(record).length, 0);
  console.log(
    `projects-index.json: ${index.length} projects, ${INDEX_FIELDS.join(', ')}\n` +
      `projects/: ${records.length} records, ${Math.round(bytes / records.length)} bytes each on average` +
      (stale.length ? `, ${stale.length} stale removed (${stale.join(', ')})` : ''),
  );
}
