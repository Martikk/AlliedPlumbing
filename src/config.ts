// src/config.ts
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xblzarjb';

export const PHONE = '604-731-1000';
export const PHONE_HREF = 'tel:+16047311000';
export const EMAIL_INFO = 'info@allied-plumbing.ca';
export const EMAIL_QUOTE = 'quote@allied-plumbing.ca';
/** The named estimating contact for bidders lists, given by Allied on
 *  30 November 2026. A prequalification administrator wants a person, not a
 *  shared inbox, and this is the one place that name and address are written
 *  down, so a change of estimator is one edit rather than a search.
 *
 *  The title was 'HVAC/R Manager', taken from a commissioning report in the
 *  project folder. Allied's organisational chart of 9 December 2026 makes him
 *  Senior Project Manager, and an org chart the company maintains outranks a
 *  title typed into one report, so this now matches `data/team.json`. A reader
 *  who meets him on /rfp and on /team must meet the same job both times.
 *
 *  Who the contact should be is a separate question from what his title is:
 *  Allied named Liam on 30 November 2026 and that stands until Allied says
 *  otherwise. */
export const ESTIMATING = {
  name: 'Liam Dillon',
  role: 'Senior Project Manager',
  email: 'l.dillon@allied-plumbing.ca',
} as const;

/** The named maintenance contact, given by Allied on 30 November 2026. The
 *  title went unpublished until 7 December 2026, because none had been given
 *  and inventing one would have been the only false thing on the page; Allied
 *  gave it that day. It is Account Manager, not Accounts Manager — the
 *  accounting function is Arshia Khoshkoo's, and the two titles are one letter
 *  and a whole different job apart. Account Manager here means sales: Nick
 *  brings in the work and prices the programme, and the scope behind the price
 *  is the service manager's, which is why the maintenance page now says the
 *  programme is priced and set up by Nick rather than written by Nick.
 *  `data/team.json` carries the same title and a test holds the two together.
 *  Liam carries a title because a commissioning report in the project folder
 *  states it. */
export const MAINTENANCE = {
  name: 'Nick Fedele',
  role: 'Account Manager',
  email: 'NickF@allied-plumbing.ca',
} as const;

/** Profiles the structured data points at with `sameAs`. The LinkedIn company
 *  page was supplied on 30 November 2026. The Google Business Profile exists
 *  — it carries the Burnaby address and the phone number — but nobody has
 *  sent its link, so it is absent rather than guessed from a search result. */
export const PROFILES = ['https://www.linkedin.com/company/allied-plumbing-bc/'] as const;

/** Audit I-08 — one display name, used identically here, on the Google
 *  Business Profile, HomeStars, LinkedIn and every directory. The legal name
 *  is kept for schema.org and the footer. */
export const BRAND_NAME = 'Allied Plumbing, Heating & Air Conditioning';
export const LEGAL_NAME = 'Allied Plumbing, Heating & Air Conditioning Ltd.';

export const ADDRESS = {
  street: '4085 2nd Avenue',
  locality: 'Burnaby',
  region: 'BC',
  postalCode: 'V5C 3X1',
  country: 'CA',
} as const;

/** Where Allied works, in one place.
 *
 *  The footer said "Serving British Columbia" while the schema listed nine
 *  municipalities, so the page and the structured data disagreed about the
 *  same fact. Both read this now. Port Moody, Richmond and Surrey are added
 *  per the November 2026 page-copy plan; a service area is a statement about
 *  where crews travel, not a claim that a project page exists for each one.
 *
 *  Keep the sentence and the list in step: the sentence names the three
 *  regions, the list names the municipalities inside them. */
export const SERVICE_AREA_CITIES = [
  'Vancouver',
  'Burnaby',
  'New Westminster',
  'Coquitlam',
  'Port Coquitlam',
  'Port Moody',
  'North Vancouver',
  'West Vancouver',
  'Richmond',
  'Surrey',
  'Squamish',
  'Whistler',
];

export const SERVICE_AREA_SENTENCE =
  'Serving Metro Vancouver, the North Shore and the Sea to Sky corridor';

/** Audit H-04 — a promise Allied can keep, on every form and acknowledgement.
 *  Replaces "Acceptance by our system does not mean a team member has read
 *  your message." */
export const RESPONSE_PROMISE =
  'We reply within one business day. For no-heat, leaks or gas issues, call 604-731-1000 — 24/7.';

/** The January 2025 RFPQ states 25+ years in business, and no founding date
 *  is documented anywhere — see `docs/content-sources.md`. This is that
 *  conservative lower bound plus elapsed calendar years, which is why the
 *  figure is computed rather than written down: a number typed into a page
 *  is wrong from the next January onwards.
 *
 *  It lived inside `AboutCompany`, where the homepage counter is, so /about
 *  could not state the one piece of company history the repo can support. */
export function yearsInBusiness() {
  return 25 + Math.max(0, new Date().getFullYear() - 2025);
}

/** Audit C-03 — one label per action. Import these; do not retype them.
 *  Sentence case everywhere. No ↗ glyph on internal links. */
export const LABEL = {
  quote: 'Price a project',
  call: `Call ${PHONE} (24/7)`,
  callShort: 'Call 24/7',
  tender: 'Send tender documents',
  projects: 'See our projects',
  service: 'View service',
  articles: 'Read our insights',
} as const;
