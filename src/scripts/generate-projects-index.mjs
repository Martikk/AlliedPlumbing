import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/** Audit B-08 — keep the project corpus out of the pages that only list it.
 *
 *  The same defect as the blog corpus, found the same way: the JS budget went
 *  red on the home page. projects.json carries every case study in full —
 *  overview, scope, approach, planning, outcome, challenges — and those six
 *  fields are 98 KB of its 139 KB. Nine components and pages imported the
 *  whole file to render a card, count a category or pick a cover image, and a
 *  bundler cannot tree-shake fields out of a JSON import, so every one of them
 *  shipped all thirty-five case studies.
 *
 *  On the home page it arrived four times over: ProjectsBanner, ClientTestimonials,
 *  WhoWeWorkFor and — through `lib/lcp-preload`, which Home.tsx imports for
 *  HOME_SLIDES — `lib/projects`. One chunk, 36 KB gzipped, on a page that shows
 *  four thumbnails and a count.
 *
 *  This derives the listing fields into projects-index.json (~7 KB gzipped).
 *  Only ProjectDetail.tsx, which actually renders a case study, still imports
 *  the full file, and it is a route chunk of its own.
 *
 *  The index is generated and COMMITTED so that dev, typecheck and tests work
 *  without a build step. tests/content.test.mjs regenerates it in memory and
 *  fails if the committed copy has drifted, so projects.json stays the one
 *  source of truth. */

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(here, '../data/projects.json');
const TARGET = resolve(here, '../data/projects-index.json');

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
 *  Everything else — overview, scope, approach, planning, outcome, challenges,
 *  gallery, quote, engineer, contractType, valueRange, duration, crew,
 *  projectManager, heading, imageCaption, imageAlt, challenge, result — is read
 *  only by the case-study template, and stays in projects.json. */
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

export function readProjects() {
  return JSON.parse(readFileSync(SOURCE, 'utf8'));
}

export function serialise(index) {
  return JSON.stringify(index, null, 2) + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const index = buildIndex(readProjects());
  writeFileSync(TARGET, serialise(index));
  console.log(`projects-index.json: ${index.length} projects, ${INDEX_FIELDS.join(', ')}`);
}
