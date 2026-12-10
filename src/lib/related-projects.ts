/** What to put under "More from our projects".
 *
 *  The template used to take `projects.filter(other => other.id !== id)` and
 *  slice two off the front, so seventeen of the nineteen case studies
 *  recommended the same two pages — whichever happened to be first in the
 *  JSON. A reader finishing a Burnaby boiler replacement was pointed at a
 *  downtown school chiller, and every page's internal links drained into one
 *  pair.
 *
 *  Preference order: an editorial pairing (`relatedProject`, which exists in
 *  the data and was never read by anything), then the same client, then the
 *  same service, then the same category. The last resort walks the list from
 *  this project's own position rather than from the top, so pages that share
 *  nothing still spread their links instead of piling onto the first entry.
 *
 *  It takes the list rather than importing one, and that is the whole reason
 *  this file is separate (audit B-08). The case study has the full corpus in
 *  its bundle and the article beside it has only the index; a picker that
 *  imported either would put a second copy of thirty-five projects into one
 *  of those two routes. `lib/projects` and `lib/projects-index` each bind it
 *  to the list they already hold. */
export type Pickable = {
  id: string;
  client: string;
  category: string;
  relatedService?: string;
  relatedProject?: string;
};

export function pickRelated<T extends Pickable>(all: T[], project: Pickable, limit = 2): T[] {
  const picked: T[] = [];
  const add = (candidate: T | undefined) => {
    if (!candidate || candidate.id === project.id) return;
    if (picked.length >= limit) return;
    if (picked.some(already => already.id === candidate.id)) return;
    picked.push(candidate);
  };

  add(all.find(other => other.id === project.relatedProject));
  for (const other of all) if (other.client === project.client) add(other);
  for (const other of all) if (other.relatedService === project.relatedService) add(other);
  for (const other of all) if (other.category === project.category) add(other);

  const start = all.findIndex(other => other.id === project.id);
  for (let step = 1; step <= all.length; step += 1) {
    add(all[(start + step) % all.length]);
  }
  return picked;
}
