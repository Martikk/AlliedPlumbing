import projects from '../data/projects.json';

/** The figures the site is allowed to state about itself, derived from the
 *  evidence already in the repository rather than typed into a page.
 *
 *  The November 2026 page-copy plan asked for a trust strip of five numbers
 *  and marked four of them to confirm: "[50+] boiler plants installed",
 *  "[200+] buildings on scheduled maintenance", "[9] school districts" and
 *  "[10+] Red Seal plumbers and gasfitters on staff". None is evidenced
 *  here. A trust strip is the worst place on the site to guess, because it
 *  is the part a visitor reads before deciding whether to believe anything
 *  else, so what it states is counted from `projects.json` instead — and a
 *  count that is computed cannot drift away from the pages behind it.
 *
 *  Two of the plan's figures may well be true. Allied knows how many
 *  buildings it maintains and how many districts it has worked for; the
 *  repository does not, and until it does these functions report the floor
 *  that can be shown rather than the number that was hoped for. */

/** District numbers taken from the client names, low to high. */
export function schoolDistricts(): string[] {
  const numbers = projects
    .map(project => project.client)
    .filter(client => client.includes('School District'))
    .map(client => client.match(/No\. (\d+)/)?.[1])
    .filter((value): value is string => Boolean(value));
  return [...new Set(numbers)].sort((a, b) => Number(a) - Number(b));
}

/** The same districts written out: "No. 39, No. 40 … and No. 48". */
export function districtSentence(): string {
  const districts = schoolDistricts();
  if (districts.length === 0) return '';
  if (districts.length === 1) return `No. ${districts[0]}`;
  return `No. ${districts.slice(0, -1).join(', No. ')} and No. ${districts.at(-1)}`;
}

/** Projects with a page on this site. */
export function documentedProjects(): number {
  return projects.length;
}
