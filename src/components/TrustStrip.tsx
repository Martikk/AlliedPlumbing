import CountUp from './CountUp';
import { yearsInBusiness } from '../config';
import { currentLicences, licensedSummary } from '../lib/credentials';
import {
  buildingsMaintained,
  districtSentence,
  projectsDelivered,
  gasfitterTickets,
  otherTickets,
  redSealTickets,
  schoolDistricts,
} from '../lib/evidence';

/** Section 1 of the November 2026 page-copy plan: the band of figures under
 *  the hero, on the homepage, the About page and every service page.
 *
 *  Every figure is computed — from `projects.json`, from the Technical
 *  Safety BC register through `lib/credentials.ts`, and from the lower bound
 *  the January 2025 RFPQ states for years in business. Nothing here is
 *  typed, so finishing a project or letting a licence lapse changes the band
 *  instead of leaving a claim behind that nobody remembers to correct.
 *
 *  Two of the four cells are Allied's own figures rather than the site's,
 *  given on 29 November 2026: ten projects a year, and more than a hundred
 *  buildings under scheduled maintenance. They live in
 *  `data/company-figures.json` with the date they were stated, because a
 *  number nothing in the repository can check should at least carry its
 *  provenance. Projects delivered is the rate multiplied by the years and
 *  then rounded down, so it reads as the estimate it is.
 *
 *  Six cells rather than four, in three columns on a desktop and two on a
 *  phone, so the grid stays even either way. The Red Seal count arrived on
 *  30 November and is the cell a procurement reader looks for first: it says
 *  the work is done by journeypersons rather than by subcontracted labour.
 *  Gasfitter is a provincial certificate rather than a Red Seal trade, so
 *  the plan's "Red Seal plumbers and gasfitters" is split — the classes stay
 *  on `/team`, against the people who hold them.
 *
 *  The licence cell disappears entirely once no licence is current, which is
 *  the behaviour that makes the band safe to put on nine pages at once:
 *  the homepage, the About page and all seven service pages.
 *
 *  Layout comes from the caller, because the band sits at page level on the
 *  homepage and the service template and inside a padded container on the
 *  About page. The `.project-metrics` grid it renders into is the one the
 *  homepage already used for a single lonely counter: four across on a
 *  desktop, two on a phone. */
export default function TrustStrip({ className = '' }: { className?: string }) {
  const licences = currentLicences();
  const items = [
    {
      figure: `${yearsInBusiness()}+`,
      label: 'years in Metro Vancouver buildings',
      note: 'schools, strata, rental and public',
    },
    {
      figure: `${projectsDelivered()}+`,
      label: 'mechanical projects delivered',
      note: 'about ten a year',
    },
    {
      figure: `${buildingsMaintained()}+`,
      label: 'buildings on scheduled maintenance',
      note: 'from century-old walk-ups to district energy',
    },
    {
      figure: String(redSealTickets()),
      label: 'Red Seal tickets across the crews',
      note: `plus ${gasfitterTickets()} gasfitter and ${otherTickets()} other certificates`,
    },
    {
      figure: String(schoolDistricts().length),
      label: 'BC school districts',
      note: districtSentence(),
    },
    ...(licences.length > 0
      ? [
          {
            figure: String(licences.length),
            label: 'current Technical Safety BC licences',
            note: licensedSummary(),
          },
        ]
      : []),
  ];

  return (
    <section aria-label="Allied in numbers" className={className}>
      <div className="project-metrics trust-strip">
        {/* The figures count up once, together, when the band is first
            scrolled to. The figure itself is rendered on the server and is
            what sits in the DOM at rest — see CountUp, which explains why
            that matters on a band of credentials rather than a band of
            marketing numbers, and why there is no stagger. */}
        {items.map(item => (
          <div key={item.label}>
            <strong>
              <CountUp value={item.figure} />
            </strong>
            <span>{item.label}</span>
            <small>{item.note}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
