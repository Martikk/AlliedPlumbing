import data from '../data/projects.json';
import { pickRelated } from './related-projects';

/** The FULL project corpus — every case study with its overview, scope,
 *  approach, planning and outcome. 36.5 KB gzipped, and 98 KB of its 139 KB
 *  is prose that only the case-study template renders.
 *
 *  So this module belongs to `pages/ProjectDetail` alone, which is a route
 *  chunk of its own. Everything that lists, counts, links to or previews
 *  projects imports `lib/projects-index` instead, and must keep doing so
 *  (audit B-08): one shared component importing this file puts all
 *  thirty-five case studies into every route that renders it, which is how
 *  the home page came to ship 36 KB of project prose to show four thumbnails.
 *
 *  JSON cannot express the optional shapes the case-study template needs
 *  (audit I-04): `quote` starts as null and `gallery` as an empty array, so
 *  TypeScript infers `null` and `never[]`. This is the one place that widens
 *  them, so no component has to carry a cast. */
export type GalleryPhoto = { src: string; alt: string };
export type ProjectQuote = { text: string; name: string; title: string };

/** A problem the project actually hit, and what was done about it. Older
 *  entries carry an empty array, which JSON widens to `never[]` — hence the
 *  explicit type here, like `gallery` and `quote` above it. */
export type ProjectChallenge = { title: string; text: string };

export type Project = Omit<(typeof data)[number], 'gallery' | 'quote' | 'challenges'> & {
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

export const projects = data as unknown as Project[];
export function findProject(id: string | undefined) {
  return projects.find(project => project.id === id);
}

/** "More from our projects" over the full corpus. The case study already has
 *  every project in its bundle, so it picks from those rather than importing
 *  the index for a second copy of the same thirty-five entries. */
export function relatedProjects(project: Project, limit = 2): Project[] {
  return pickRelated(projects, project, limit);
}
