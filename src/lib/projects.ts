import { findProjectSummary, type ProjectSummary } from './projects-index';

/** Audit B-08 — the case study's own data, one project at a time.
 *
 *  This module used to import projects.json and search the array for the
 *  requested id, which meant loading all thirty-five case studies to render
 *  one. The prose fields — overview, scope, approach, planning, outcome,
 *  challenges — are 108 KB of the corpus's 133 KB, and the case-study page
 *  measured 142 KB of script against a 150 KB budget. Two or three more
 *  write-ups would have failed the build, and it would have read as a content
 *  problem when it was this file.
 *
 *  So `src/scripts/generate-projects-data.mjs` now writes one record per
 *  project into `src/data/projects/`, and the glob below imports exactly the
 *  one the route asks for. A project page's weight no longer depends on how
 *  many case studies exist.
 *
 *  The glob must stay LAZY. `import.meta.glob` without `eager` compiles to a
 *  map of `() => import(...)` thunks, one chunk each; with `eager: true` it
 *  would inline all thirty-five records into whatever imports this file, which
 *  is the regression we just removed. tests/content.test.mjs asserts that.
 *
 *  WHY THIS SUSPENDS, AND WHY THE PRERENDER IS FINE WITH IT
 *
 *  `readProject` returns the record synchronously once it is in the cache, and
 *  throws the in-flight promise until then — the same contract React's own
 *  `lazy()` has, and for the same reason: the prerender renders routes
 *  synchronously.
 *
 *  `src/entry-server.tsx` renders each route twice. The first pass is
 *  `renderToPipeableStream`, which waits on `onAllReady`, so every suspended
 *  thing — the lazy route chunk, and now this record — is resolved and cached
 *  by the time the stream ends. The second pass is `renderToString`, which
 *  finds the cache filled and renders without suspending. That is where the
 *  committed HTML comes from.
 *
 *  So the prerendered markup is the fully-loaded page, and it has to be: the
 *  client renders the same thing after hydration, and any difference between
 *  the two is a hydration mismatch (React #418 — see the note in
 *  `lib/lcp-preload`, which keeps <link> tags out of the component tree for
 *  exactly this reason). `errors-in-console` in lighthouserc.json is at error
 *  level, so a mismatch fails the build.
 *
 *  On the client the record is a second chunk after the route chunk, and the
 *  route's `<Suspense>` boundary in App.tsx is already there for the first. A
 *  boundary whose server HTML is complete keeps that HTML on screen while its
 *  children suspend during hydration, so there is no fallback flash and no
 *  re-render: the DOM the prerender wrote stays until React has the record and
 *  agrees with it.
 *
 *  If the cache were ever cold in the second pass the page would render the
 *  Suspense fallback instead of the case study, and generate-sitemap.mjs
 *  rejects any route whose HTML contains "Loading…" or carries no <h1>. The
 *  failure mode is a failed build, not a silently empty page. */

export type GalleryPhoto = { src: string; alt: string };
export type ProjectQuote = { text: string; name: string; title: string };

/** A problem the project actually hit, and what was done about it. Older
 *  entries carry an empty array, which JSON widens to `never[]` — hence the
 *  explicit type here, like `gallery` and `quote` above it. */
export type ProjectChallenge = { title: string; text: string };

/** The shape of a case study, still read from projects.json — the file the
 *  case studies are written in — by a TYPE QUERY. `typeof import(...)` is a
 *  type-level construct: the compiler erases it, no module is imported and no
 *  bytes ship, so the types come from the source corpus while the data comes
 *  from the records derived from it. A plain `import` here would put all 133 KB
 *  back into this chunk, which is what the guard in tests/content.test.mjs
 *  watches for. */
type SourceProject = (typeof import('../data/projects.json'))[number];

/** JSON cannot express the optional shapes the case-study template needs
 *  (audit I-04): `quote` starts as null and `gallery` as an empty array, so
 *  TypeScript infers `null` and `never[]`. This is the one place that widens
 *  them, so no component has to carry a cast. */
export type Project = Omit<SourceProject, 'gallery' | 'quote' | 'challenges'> & {
  gallery: GalleryPhoto[];
  quote: ProjectQuote | null;
  challenges: ProjectChallenge[];
  relatedProject?: string;
  outcomeLine?: string;
  /** Who ran it. This used to be written into `delivery`, where the template
   *  printed "Project management: Alex Martishyn, Project Manager." as the
   *  closing paragraph of a coordination section — a credit standing in for
   *  prose. It belongs beside client and location, which is where it is now. */
  projectManager?: string;
  /** Allied + subtrade head count on site, where the November 2026 page-copy
   *  plan states it. A procurement reader reads this as capacity; nobody
   *  else notices it, which is the right trade for a facts box. */
  crew?: string;
};

/** What a record file holds: `id`, and every field the listing index does not
 *  carry. The two halves together are the project, each field in exactly one
 *  of them. */
type ProjectBody = Omit<Project, keyof ProjectSummary> & { id: string };

const records = import.meta.glob('../data/projects/*.json', { import: 'default' }) as Record<
  string,
  () => Promise<ProjectBody>
>;

type Entry =
  | { state: 'loading'; promise: Promise<void> }
  | { state: 'loaded'; body: ProjectBody }
  | { state: 'failed'; error: unknown };

const cache = new Map<string, Entry>();

/** The case study for `id`, or undefined if there is no such project.
 *
 *  Suspends while the record loads; see the note at the top of this file. An
 *  unknown id resolves synchronously to undefined so that a bad URL renders
 *  NotFound in one pass instead of suspending on a chunk that does not exist. */
export function readProject(id: string | undefined): Project | undefined {
  const summary = id ? findProjectSummary(id) : undefined;
  const load = summary ? records[`../data/projects/${summary.id}.json`] : undefined;
  if (!summary || !load) return undefined;

  const entry = cache.get(summary.id);
  if (entry?.state === 'loaded') return { ...summary, ...entry.body } as unknown as Project;
  if (entry?.state === 'failed') throw entry.error;
  if (entry?.state === 'loading') throw entry.promise;

  const promise = load().then(
    body => {
      cache.set(summary.id, { state: 'loaded', body });
    },
    error => {
      cache.set(summary.id, { state: 'failed', error });
    },
  );
  cache.set(summary.id, { state: 'loading', promise });
  throw promise;
}
