import { yearsInBusiness } from '../config';
import { currentLicences, licensedSummary } from '../lib/credentials';
import { districtSentence, documentedProjects, schoolDistricts } from '../lib/evidence';

/** Section 1 of the November 2026 page-copy plan: the band of figures under
 *  the hero, on the homepage, the About page and every service page.
 *
 *  Every figure is computed — from `projects.json`, from the Technical
 *  Safety BC register through `lib/credentials.ts`, and from the lower bound
 *  the January 2025 RFPQ states for years in business. Nothing here is
 *  typed, so finishing a project or letting a licence lapse changes the band
 *  instead of leaving a claim behind that nobody remembers to correct.
 *
 *  Four of the plan's five figures are not here, because the repository
 *  cannot show them: boiler plants installed, buildings under scheduled
 *  maintenance, the number of districts served, and Red Seal and gasfitter
 *  head count. Three of those are things Allied can supply in an afternoon,
 *  and the counts below are deliberately the floor — what this site can
 *  prove — rather than what the business has done.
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
  const districts = schoolDistricts();
  const licences = currentLicences();
  const items = [
    {
      figure: `${yearsInBusiness()}+`,
      label: 'years in Metro Vancouver buildings',
      note: 'schools, strata, rental and public',
    },
    {
      figure: String(documentedProjects()),
      label: 'projects written up on this site',
      note: 'scope, constraints and handover',
    },
    {
      figure: String(districts.length),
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
