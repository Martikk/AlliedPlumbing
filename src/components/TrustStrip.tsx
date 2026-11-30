import { yearsInBusiness } from '../config';
import { currentLicences, licensedSummary } from '../lib/credentials';
import { buildingsMaintained, projectsDelivered } from '../lib/evidence';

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
 *  The school districts cell went to make room. It is derived, and it still
 *  appears — in full, with the district numbers — in the sector cards on the
 *  homepage, which is where a school district reader is going anyway. Red
 *  Seal and gasfitter head count is still open, and is the figure that would
 *  earn a fifth cell.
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
      <div className="project-metrics">
        {items.map(item => (
          <div key={item.label}>
            <strong>{item.figure}</strong>
            <span>{item.label}</span>
            <small>{item.note}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
