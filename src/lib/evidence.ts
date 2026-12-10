import { projectSummaries as projects } from './projects-index';
import figures from '../data/company-figures.json';
import { yearsInBusiness } from '../config';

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

/** Every BC school district Allied has worked for, low to high.
 *
 *  Five are evidenced by a project page on this site. The other four —
 *  Surrey, Burnaby, Maple Ridge and Gold Trail — come from the completed
 *  projects in Allied's own folder: Bear Creek Elementary in Surrey, Gilmore
 *  and Stoney Creek in Burnaby, Laity View in Maple Ridge and Kumsheen
 *  Secondary in Lytton. Each school's district was checked against the
 *  district's own listing rather than assumed from the town.
 *
 *  So the list is stated rather than derived, and `data/company-figures.json`
 *  records which of the two kinds of evidence each one rests on. */
export function schoolDistricts(): string[] {
  return figures.schoolDistricts.map(district => String(district.no));
}

/** The districts that have a project page here, which is the subset a
 *  reader can click through and check. */
export function districtsWithProjects(): string[] {
  const numbers = projects
    .map(project => project.client)
    .filter(client => client.includes('School District'))
    .map(client => client.match(/No\. (\d+)/)?.[1])
    .filter((value): value is string => Boolean(value));
  return [...new Set(numbers)].sort((a, b) => Number(a) - Number(b));
}

/** The same districts written out: "No. 36, 39 … and 74". Nine numbers do
 *  not want the word "No." nine times. */
export function districtSentence(): string {
  const districts = schoolDistricts();
  if (districts.length === 0) return '';
  if (districts.length === 1) return `No. ${districts[0]}`;
  return `No. ${districts.slice(0, -1).join(', ')} and ${districts.at(-1)}`;
}

/** Projects with a page on this site. */
export function documentedProjects(): number {
  return projects.length;
}

/** Projects delivered, from the rate Allied states — ten a year — against
 *  the years the January 2025 RFPQ supports. Rounded down to the nearest
 *  fifty, because a rate multiplied by a span is an estimate and should not
 *  arrive at the page looking like a count. Twenty-six years at ten a year
 *  is 260; the site says 250+.
 *
 *  The nineteen projects with a page of their own are a different number and
 *  a different claim, and `/projects` is where that one belongs. */
export function projectsDelivered(): number {
  return Math.floor((figures.projectsPerYear * yearsInBusiness()) / 50) * 50;
}

/** Buildings on a scheduled maintenance contract, as Allied states it.
 *  Nothing in the repository can check this one, so it carries the date it
 *  was given in `company-figures.json`. */
export function buildingsMaintained(): number {
  return figures.buildingsMaintained;
}

/** The date Allied last stated the two figures above. */
export function figuresStatedOn(): string {
  return figures.statedOn;
}

export type Ticket = { name: string; count: number; redSeal: boolean };

/** The trade certificates held across Allied's crews, counted by Allied on
 *  30 November 2026.
 *
 *  These are tickets, not people, and the site must never add them up into
 *  a head count: one technician can hold a Red Seal plumber ticket, a
 *  Gasfitter Class B and a backflow tester certificate, and in this trade
 *  many do. Every figure below is therefore labelled as a ticket.
 *
 *  Gasfitter is not a Red Seal trade in British Columbia — it is a Technical
 *  Safety BC certificate of qualification, and the class is what decides
 *  what a person may legally work on. So the two kinds are counted
 *  separately rather than summed, which is also why the page-copy plan's
 *  "Red Seal plumbers and gasfitters" could not be a single number. */
export function tickets(): Ticket[] {
  return figures.tickets as Ticket[];
}

/** Red Seal tickets across the crews: plumbing, refrigeration and sprinkler
 *  fitting. */
export function redSealTickets(): number {
  return countTickets(ticket => ticket.redSeal);
}

/** Gasfitter certificates of qualification, Class A and Class B. For a
 *  contractor whose work is mostly gas-fired heating these matter as much
 *  as the Red Seal tickets, and the strip showed only the Red Seal ones. */
export function gasfitterTickets(): number {
  return countTickets(ticket => ticket.name.startsWith('Gasfitter'));
}

/** Everything else held across the crews — backflow testing and refrigerant
 *  handling today. */
export function otherTickets(): number {
  return countTickets(
    ticket => !ticket.redSeal && !ticket.name.startsWith('Gasfitter'),
  );
}

/** One named certificate's count, for a page that needs to say how many
 *  people hold a specific ticket rather than how many hold any of them.
 *
 *  It throws rather than returning zero if the name is gone from the data:
 *  a page that quietly drops "five certified testers" to "0 certified
 *  testers" because a line was renamed is worse than a failed build. */
export function ticketCount(name: string): number {
  const ticket = tickets().find(item => item.name === name);
  if (!ticket) throw new Error(`No ticket named ${name} in company-figures.json`);
  return ticket.count;
}

function countTickets(match: (ticket: Ticket) => boolean): number {
  return tickets()
    .filter(match)
    .reduce((total, ticket) => total + ticket.count, 0);
}

/** Whether Allied holds a Certificate of Recognition. **True on Allied's own
 *  instruction, restated 7 December 2026**, after being set false earlier the
 *  same day.
 *
 *  The reason it was set false is still on the table and is recorded here
 *  rather than dropped: a search of WorkSafeBC's public register of certified
 *  employers did not return Allied. That register is what an evaluator checks,
 *  and COR is scored in public tenders, so this is the one claim on the site
 *  that a reader can disprove in a minute if it is wrong.
 *
 *  There is a plausible reason the register and the owner can both be right.
 *  Allied trades as two companies — Allied Plumbing Heating & Air Conditioning
 *  Ltd. holds the boiler and refrigeration licences, Allied Plumbing and
 *  Heating Ltd. holds the gas contractor licence — and a certificate held
 *  under the other name, or through a certifying partner that registers it
 *  under its own, would not come back on a search for the first. Nobody has
 *  checked which.
 *
 *  So what this still needs, and what a submission will be asked for anyway:
 *  the certifying partner, the certificate number, the audit year, and the
 *  legal name the certificate is issued to. Put them in
 *  `company-figures.json` beside the flag when they are to hand.
 *
 *  The flag governs the whole claim: `pages/About.tsx` renders a paragraph and
 *  `pages/RFP.tsx` opens its Safety row with it, and both go silent when it is
 *  false. That is the point of keeping it behind a flag — one edit withdraws
 *  it everywhere. */
export function corCertified(): boolean {
  return figures.corCertified;
}

/** The year through which Allied states its prequalification documents are
 *  current: the certificate of insurance, the WorkSafeBC clearance letter,
 *  the surety letter and the municipal business licences.
 *
 *  Stated on 30 November 2026, and stated rather than evidenced — the copies
 *  were not supplied. The site says what that means: these are sent with a
 *  submission or on request, and the year is the year Allied says they run
 *  to. A reader who needs them asks for them, which is how prequalification
 *  works anyway.
 *
 *  This is the one figure on the site that goes from true to false by itself,
 *  on a date nobody is watching: "current for 2026" read in January 2027 says
 *  the documents have lapsed. So `tests/content.test.mjs` fails the build once
 *  this year falls behind the calendar. When that happens the fix is to renew
 *  the figure against the new certificates — not to raise it because the year
 *  turned over. If the renewals are not to hand, drop the claim instead: the
 *  three lines it governs on `/rfp` already say the documents are sent with a
 *  submission or on request, which is the part that does not expire. */
export function documentsCurrentFor(): number {
  return figures.documentsCurrentFor;
}

/** Whether Allied holds scheduled maintenance on every strata parcel in
 *  Vancouver's Olympic Village. Stated by Allied on 30 November 2026, asked
 *  twice and confirmed as the whole neighbourhood rather than the parcels
 *  they happen to hold.
 *
 *  It is behind a flag for the same reason COR is: it is the largest single
 *  claim on the site that nothing in this repository can check, and it is
 *  trivially checkable by a reader who lives there. Turn the flag off and
 *  every mention goes with it.
 *
 *  Note what is deliberately not derived from it. The neighbourhood has
 *  about 1,100 homes, and not all of them are strata — a couple of hundred
 *  are non-market. "Every strata parcel" and "1,100 homes" are therefore two
 *  separate statements on the page and are never multiplied into one. */
export function olympicVillageAllParcels(): boolean {
  return figures.olympicVillageAllParcels;
}

/** Commercial general liability limit, in dollars. */
export function insuranceCGL(): number {
  return figures.insuranceCGL;
}

/** How bonding is arranged, in Allied's own words. */
export function bondingNote(): string {
  return figures.bonding;
}

/** Boiler plants replaced in the last ten years.
 *
 *  Allied states the rate rather than a total: one plant every two months,
 *  on 30 November 2026. Six a year over ten years is sixty, floored to the
 *  nearest ten so the published figure cannot read as a count somebody
 *  tallied. The page-copy plan asked for "[50+] high-efficiency boiler
 *  plants" and the figure sat unpublished until now because nothing
 *  evidenced it.
 *
 *  One thing to keep in view: the question asked about plants and the answer
 *  said "one boiler every two months". A plant can hold four to six boilers,
 *  so if that answer meant appliances the true figure is far lower. It is
 *  published as plants because that is what was asked, and the confirmation
 *  is a one-line item in the open list. */
export function boilerPlantsReplaced(): number {
  return Math.floor((figures.boilerPlantsPerYear * 10) / 10) * 10;
}

/** Industry associations Allied belongs to, stated on 30 November 2026.
 *
 *  These matter to exactly one reader and matter a lot to them: a strata
 *  council or a property manager checking whether a contractor is part of
 *  the industry their own association belongs to. CCI is the strata world,
 *  BOMA the commercial property world, and MCABC the trade's own. */
export function associations(): string[] {
  return figures.associations;
}

/** Whether Allied holds a current WorkSafeBC clearance letter, stated on
 *  30 November 2026.
 *
 *  Registration was deliberately unstated on this site until now: the audit
 *  found no evidence for it and a WorkSafeBC claim is the kind a prime
 *  contractor is held to. A clearance letter is point-in-time, so the site
 *  says the letter is held and sent on request rather than asserting a
 *  standing that could lapse between a page build and a reader. */
export function workSafeBCClearance(): boolean {
  return figures.workSafeBCClearance;
}

/** The date WorkSafeBC coverage began, read from the clearance letter itself
 *  rather than taken on anyone's word: "This firm has had continuous coverage
 *  with us since October 08, 2012."
 *
 *  This is the durable half of that letter and the half worth publishing. A
 *  clearance letter is issued to a named prime contractor for a stated period
 *  — the one on file was issued to a school district and ran to 1 July 2025 —
 *  so "we hold a current clearance letter" is a claim with a shelf life,
 *  while continuous coverage since a date is a fact that only grows.
 *
 *  It is the Air Conditioning entity, the one that holds the boiler and
 *  refrigeration licences and the insurance certificate. The older Plumbing
 *  and Heating company is why the site says more than 26 years in business
 *  and WorkSafeBC coverage since 2012 without contradicting itself. */
export function workSafeBCCoveredSince(): string {
  return figures.workSafeBCCoveredSince;
}

/** Municipal business licences held. The first four are quoted from the
 *  copies in the credentials folder, which name the trade each licence
 *  covers. Surrey and the City of North Vancouver were added on Allied's
 *  word on 30 November 2026, with no copy on file yet, so they carry the
 *  city name alone rather than an invented category. */
export function municipalLicences(): string[] {
  return figures.municipalLicences;
}
