import data from '../data/projects-index.json';
import { pickRelated, type Pickable } from './related-projects';

/** Audit B-08 — the listing view of the project corpus.
 *
 *  `src/scripts/generate-projects-data.mjs` derives projects-index.json from
 *  projects.json: the fourteen fields a card, a derived figure or an image
 *  preload reads, and none of the case-study prose. It is 5.6 KB gzipped
 *  against 36.5 KB for the full file.
 *
 *  This is the ONLY list of projects any page loads. Nothing imports
 *  projects.json at runtime: the same generator writes each case study's
 *  prose to `src/data/projects/<id>.json`, and `lib/projects` pulls the one
 *  record the case-study route needs. So this file is what every listing,
 *  count, link and preview reads — and the case-study page reads it too, for
 *  its own facts box and for "More from our projects".
 *
 *  Keep it that way. A field added here is paid for by every visitor who
 *  never opens a project page, and a module that reaches past it to the
 *  corpus puts all thirty-five case studies back into its bundle — which is
 *  the regression this file exists to prevent. The JS budget in
 *  lighthouserc.json and the guards in tests/content.test.mjs are what catch
 *  it if that happens again.
 *
 *  JSON cannot express an optional field, so the generator omits a field that
 *  is absent rather than writing null, and TypeScript infers a union of
 *  shapes from the committed file. This is the one place that widens it to a
 *  single type with optional members, so no component has to carry a cast —
 *  the same job `lib/projects` does for a case study's own record. */
export type ProjectSummary = {
  id: string;
  title: string;
  category: string;
  location: string;
  client: string;
  summary: string;
  cover: string;
  /** How the work was phased around the occupied building. */
  delivery?: string;
  /** A quantified one-liner; five projects carry one. */
  outcomeLine?: string;
  /** On the thank-you pages, the two projects shown as "work like yours". */
  featured?: boolean;
  /** Present only while a project is still running. */
  status?: string;
  /** Completion year; absent on the projects still running. */
  year?: string;
  relatedService?: string;
  /** An editorial pairing for "More from our projects". */
  relatedProject?: string;
};

export const projectSummaries = data as unknown as ProjectSummary[];

/** Everything below is a function, and nothing in this module touches the data
 *  at module scope. That is deliberate (audit B-08): a top-level
 *  `projectSummaries.filter(...)` is a side effect as far as Rollup is
 *  concerned, so the JSON could no longer be dropped from a chunk that imports
 *  only an unrelated helper. `lib/evidence` is the one that showed it — the
 *  trust strip on every service page imports ticket counts from that module and
 *  never asks it about projects, and the index arrived on seven pages that have
 *  no use for it. With the data untouched at module scope, Rollup drops the
 *  unused functions and the import with them. */

/** The projects offered as "work like yours" after an enquiry. */
export function featuredProjects(): ProjectSummary[] {
  return projectSummaries.filter(project => project.featured);
}

export function findProjectSummary(id: string | undefined) {
  return projectSummaries.find(project => project.id === id);
}

/** "More from our projects", on the case-study pages and the article pages
 *  alike. Both carry this index and nothing larger, so both pick from the
 *  same list; the picker only needs the fields in `Pickable`, which is why
 *  the case study can pass its own merged record straight in. */
export function relatedProjects(project: Pickable, limit = 2): ProjectSummary[] {
  return pickRelated(projectSummaries, project, limit);
}
