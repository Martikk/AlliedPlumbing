import data from '../data/projects-index.json';
import { pickRelated } from './related-projects';

/** Audit B-08 — the listing view of the project corpus.
 *
 *  `src/scripts/generate-projects-index.mjs` derives projects-index.json from
 *  projects.json: the fourteen fields a card, a derived figure or an image
 *  preload reads, and none of the case-study prose. It is 5.6 KB gzipped
 *  against 36.5 KB for the full file.
 *
 *  Anything that lists, counts or links to projects imports THIS module.
 *  `lib/projects` loads the full corpus and belongs to ProjectDetail alone —
 *  importing it from a component that several routes share puts all
 *  thirty-five case studies back into all of their bundles, which is the
 *  regression this file exists to prevent. The JS budget in lighthouserc.json
 *  is what catches it if that happens again.
 *
 *  JSON cannot express an optional field, so the generator omits a field that
 *  is absent rather than writing null, and TypeScript infers a union of
 *  shapes from the committed file. This is the one place that widens it to a
 *  single type with optional members, so no component has to carry a cast —
 *  the same job `lib/projects` does for the full corpus. */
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

/** "More from our projects" over the index — for the article pages, which
 *  carry the index and not the corpus. `lib/projects` binds the same picker
 *  to the full corpus for the case study itself. */
export function relatedProjects(project: ProjectSummary, limit = 2): ProjectSummary[] {
  return pickRelated(projectSummaries, project, limit);
}
