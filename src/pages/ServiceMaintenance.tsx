// src/pages/ServiceMaintenance.tsx
import ServiceTemplate from "./ServiceTemplate";
import ServiceSections from "../components/ServiceSections";
import FaqItem from "../components/FaqItem";
import JsonLd from "../components/JsonLd";
import { canonicalURL } from "../lib/site-url";
import { ticketCount } from "../lib/evidence";
import { MAINTENANCE } from "../config";

/** No project page carries `relatedService: 'maintenance'`, so this page
 *  shows no case list — a programme is not a project, and inventing one
 *  would be the first false thing on the page. The articles it links to are
 *  about records and turnover, which is what a programme actually runs on.
 *
 *  The compliance table added below is the most useful thing here for a
 *  building manager, and every row was checked against a primary source on
 *  30 November 2026:
 *
 *  - Backflow: cross-connection control in BC is municipal, not provincial.
 *    Testing on installation and annually thereafter by a tester certified
 *    by the BCWWA (some bylaws name the AWWA's BC Section) is the common
 *    pattern across Metro Vancouver; Vancouver requires the report online.
 *  - Halocarbons: Federal Halocarbon Regulations, 2022 (SOR/2022-110) — a
 *    leak test of components containing a halocarbon at least once each
 *    calendar year and no more than 15 months after the previous test, and
 *    a detected leak repaired, isolated and recovered from, or the charge
 *    recovered, within seven days. The regulations' size thresholds were
 *    not confirmed, so the row does not state one.
 *  - Boilers and pressure vessels: Technical Safety BC's own process — the
 *    permit holder files a Boiler and Refrigeration Inspection Declaration,
 *    and safety officers then waive the inspection, schedule it remotely, or
 *    attend where a high hazard is identified or suspected; a certificate of
 *    inspection follows an inspection but not a waiver. There is deliberately
 *    no universal interval on the page, because the search for one found the
 *    process rather than a fixed number, and inventing a number here would
 *    be worse than describing the process accurately.
 *  - Legionella: a written water management plan is guidance (CDC, ASHRAE)
 *    rather than a BC regulation, and the row says so.
 *
 *  The two ticket counts are read through `ticketCount`, which throws if a
 *  certificate is renamed rather than printing a quiet zero. */
export default function ServiceMaintenance() {
  return (
    <ServiceTemplate
      title="Preventive Maintenance Programs"
      subtitle="01 / Mechanical PM"
      description="Planned maintenance for peace of mind. Monthly, quarterly, and annual programs with DDC trend reviews, safety checks, and lifecycle forecasting — ensuring your systems run efficiently, safely, and within budget."
      heroImg="https://res.cloudinary.com/dzytbkc5l/image/upload/v1760074307/Allied/Gemini_Generated_Image_9on55p9on55p9on5_ga0mso.png"
      highlights={[]}
      bullets={[
        "Custom PM checklists aligned with equipment type and manufacturer specs",
        "DDC trend reviews and performance optimization reports",
        "Capex forecasting and lifecycle planning tools",
        "Predictive alerts and pre-season inspections",
        "Detailed documentation for compliance and budgeting",
      ]}
    >
      <ServiceSections
        sections={[
          {
            title: 'A programme is a list of equipment before it is a schedule',
            paragraphs: [
              'Useful preventive maintenance starts from what is actually in the building: the boilers, pumps, rooftop units, air handlers, unit ventilators, exhaust fans, domestic hot water plant and backflow assemblies, each with its make, model, age and location. Until that list exists, a maintenance quote is a guess, and the visits that follow are a tour rather than a programme.',
              'Visit frequency then comes from the equipment and the season rather than from a flat monthly habit. Heating plant is checked before the heating season, cooling before the cooling season; filters, belts and water treatment run on their own intervals; safety devices and combustion checks run on theirs.',
            ],
            list: [
              'An equipment register with location, make, model, age and service history where it exists.',
              'Task lists built from the manufacturer’s requirements for that equipment, not a generic checklist.',
              'Seasonal inspections scheduled before the season that will test the equipment.',
              'Trend and alarm review where the building has DDC, so a fault is found before a call-out.',
              'A written record after each visit, with what was found, what was done and what is deteriorating.',
            ],
          },
          {
            title: 'The value is in the records, not the visit',
            paragraphs: [
              'A maintenance programme earns its place when it changes a budget decision. Readings taken on the same equipment over several seasons show what is drifting; a repair log shows what keeps being repaired; a sequence that keeps being overridden shows a control problem rather than a mechanical one. That is the material a building team takes into a capital planning conversation.',
              'It is also what makes the next contractor cheap rather than expensive. A building with a complete equipment register and a consistent service history can be priced from the records. A building without one gets priced from a survey, with the uncertainty included.',
            ],
          },
          {
            title: 'Starting from a project we handed over',
            paragraphs: [
              'Where a programme follows our own installation, it begins from the turnover package — equipment data, as-built drawings, the sequence of operation and the commissioning records — rather than from a fresh inspection of a building we have just finished. Where it follows someone else’s work, the first visits are partly a survey, and we say so rather than pricing them as routine.',
              'Either way the programme belongs to the building. If you move it elsewhere, the register and the service history go with it.',
            ],
          },
          {
            title: 'The half of a programme that is not optional',
            paragraphs: [
              'Some of what happens on a maintenance visit is good practice, and some of it is a legal obligation that sits with the building owner whether or not anyone has scheduled it. The second kind is where buildings get caught, because nothing fails: the equipment runs, nobody complains, and the first sign of a problem is a letter from the city or a question during a sale or a refinancing.',
              'The table below is the part of a programme we would want in writing even if the rest were handled in-house. The obligations are the owner’s; what a contractor can do is schedule them, hold the certifications that let them be signed, and keep the records where they can be produced.',
              `We hold ${ticketCount('Backflow assembly tester')} backflow assembly tester certifications and ${ticketCount('Refrigerant handling (ODS)')} refrigerant handling certifications across the crews, which is what lets the annual testing and the halocarbon leak testing be scheduled visits rather than separate procurements.`,
            ],
          },
        ]}
      />

      <section className="page-shell pb-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold">
            The compliance calendar nobody owns
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Four recurring obligations attach to the mechanical systems in a typical commercial or
            institutional building in British Columbia. Three of them are law and one is guidance;
            all four are the owner&rsquo;s responsibility rather than the regulator&rsquo;s or the
            contractor&rsquo;s. Checked against the sources named in the last column on 30 November
            2026 — verify the current text before relying on any of it, and your municipal bylaw
            rather than ours.
          </p>
          <p className="mt-2 text-sm text-slate-600 md:hidden">
            The table scrolls sideways on a narrow screen.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th scope="col" className="py-3 pr-4 font-bold">What</th>
                <th scope="col" className="py-3 pr-4 font-bold">How often</th>
                <th scope="col" className="py-3 pr-4 font-bold">What it needs</th>
                <th scope="col" className="py-3 font-bold">Where it is written</th>
              </tr>
            </thead>
            <tbody>
              {OBLIGATIONS.map(row => (
                <tr key={row.what} className="border-b border-slate-200 align-top">
                  <td className="py-3 pr-4 font-semibold">{row.what}</td>
                  <td className="py-3 pr-4 text-slate-700">{row.when}</td>
                  <td className="py-3 pr-4 text-slate-700">{row.needs}</td>
                  <td className="py-3 text-slate-700">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-slate-700 leading-relaxed">
          Two of these have a deadline attached to a finding rather than to a date, which is the
          detail most likely to catch a building out. A failed backflow assembly needs a repair or
          replacement and a retest before the file closes, and on a fire line or a boiler make-up
          connection that is not a part anybody keeps on a shelf. A detected halocarbon leak has
          seven days, which is a week to find a technician, a part and a window — not a week of
          deciding whether to act.
        </p>
      </section>

      <section className="page-shell pb-4">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold">Three programme levels</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Most buildings land on one of these three. They differ in how often we come and how
            deep each visit goes; every level produces the same written record, because a visit
            nobody can read afterwards is a visit you paid for twice.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {LEVELS.map(level => (
            <article
              key={level.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold">{level.name}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-600">{level.visits}</p>
              <p className="mt-3 text-slate-700 leading-relaxed">{level.fit}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                {level.includes.map(item => (
                  <li key={item} className="flex gap-2.5">
                    <svg className="mt-[3px] h-4 w-4 shrink-0 text-[var(--brand)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path d="M7.5 13.5 3.8 9.8l1.4-1.4 2.3 2.3 6.3-6.3 1.4 1.4-7.7 7.7Z" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 max-w-3xl space-y-4">
          <p className="text-slate-700 leading-relaxed">
            Response targets and after-hours labour rates are agreed in the contract rather than
            advertised here. A number on a web page that dispatch cannot hold in February is worth
            less than none.
          </p>
          <h3 className="pt-2 text-xl font-bold">Contract terms, in plain words</h3>
          <p className="text-slate-700 leading-relaxed">
            A twelve-month term that renews annually, with a written notice period either side. A
            fixed annual price covers the scheduled visits. Anything found during a visit is
            quoted before it is done, except for a small pre-approved threshold you set, so a
            twenty-minute fix does not wait a fortnight for a signature. The notice period, the
            invoicing schedule and that threshold are the three numbers to settle when the
            programme is written.
          </p>
          <h3 className="pt-2 text-xl font-bold">Who to ask</h3>
          <p className="text-slate-700 leading-relaxed">
            Maintenance programmes are priced and set up by {MAINTENANCE.name},{' '}
            {MAINTENANCE.role} —{' '}
            <a
              href={`mailto:${MAINTENANCE.email}`}
              className="font-semibold text-[var(--brand-ink)] underline underline-offset-4"
            >
              {MAINTENANCE.email}
            </a>
            . Send the equipment list if you have one and the building&rsquo;s age if you do
            not, and the first conversation is about what is in the building rather than
            about us. The scope behind the price comes from the service manager for the
            trade &mdash; Cory Kessler for plumbing, heating and boiler plant, Samuel Mason
            for HVAC and refrigeration, and Kyle Ellis for anything on Vancouver Island
            &mdash; because the person who replaces a plant is the person who knows what it
            needs looking at.
          </p>
          <h3 className="pt-2 text-xl font-bold">The records belong to the building</h3>
          <p className="text-slate-700 leading-relaxed">
            Inventories, visit reports and as-builts are yours. If you change contractors, we hand
            them over — no fee, no delay. That is worth asking of whoever maintains your building
            now, because the answer decides how much of your building&rsquo;s history survives the
            change.
          </p>
        </div>
      </section>

      {/* Same reasoning as the other service pages: not a rich-result play,
          since Google stopped showing FAQ results outside government and
          health in 2023. The answer engines read it, the questions are
          already on the page, and no answer states a response time, an
          hourly rate or a price — those are contract terms, and the page
          says above why they are not advertised. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${canonicalURL('/services/maintenance')}#faq`,
          mainEntity: FAQ.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <section className="page-shell pb-4">
        <div className="mb-6">
          <span className="inline-block text-xs md:text-sm px-3 py-1 rounded-full bg-slate-100 text-slate-600">
            FAQ
          </span>
          <h2 className="mt-3 text-2xl md:text-4xl font-extrabold">
            What building managers ask before signing a programme
          </h2>
        </div>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQ.map(item => (
            <FaqItem key={item.q} question={item.q}>
              {item.a}
            </FaqItem>
          ))}
        </div>
      </section>

      <ServiceSections
        sections={[]}
        reading={[
          { to: '/blog/preventive-maintenance-records-building-teams', label: 'Preventive maintenance records that help building teams', note: 'what a visit report should contain to be worth filing.' },
          { to: '/blog/project-turnover-om-package', label: 'What belongs in an O&M package', note: 'the documents a programme starts from.' },
          { to: '/blog/commissioning-and-handover', label: 'From startup to handover', note: 'how commissioning records become maintenance baselines.' },
          { to: '/blog/testing-balancing-programme', label: 'Why testing and balancing belongs in the programme', note: 'and why the balance report is worth keeping.' },
        ]}
      />
    </ServiceTemplate>
  );
}

/* ========= data =========
 *
 * Section 6a of the November 2026 page-copy plan. Two of its rows are not
 * here: the emergency response target and the after-hours rate, both
 * bracketed, and the plan's own note says to set them to what dispatch can
 * actually deliver before publishing. Nobody has. */
const LEVELS = [
  {
    name: 'Essential',
    visits: 'Two visits a year',
    fit: 'Pre-heating and pre-cooling season. The minimum that still catches a failing plant before the weather finds it.',
    includes: [
      'Boilers, domestic hot water, pumps and PRVs: inspect, test and clean',
      'Rooftop units, make-up air, air handlers and heat pumps: filter and belt check',
      'Backflow testing available as an add-on',
      'Written visit report with photographs',
      'Equipment inventory with a condition rating',
    ],
  },
  {
    name: 'Standard',
    visits: 'Quarterly',
    fit: 'The usual choice for a strata or a commercial building with a central plant and mixed equipment.',
    includes: [
      'Everything in Essential, plus combustion analysis on the plant',
      'Full preventive maintenance to the manufacturer schedule on air equipment',
      'Annual certified backflow testing included',
      'Annual DDC and BAS trend review',
      'Five-year capital forecast you can hand to a council or a budget committee',
    ],
  },
  {
    name: 'Complete',
    visits: 'Monthly, plus seasonal',
    fit: 'Buildings where a failure is expensive or disruptive — larger plants, district energy, and portfolios where the plant runs hard all year.',
    includes: [
      'Everything in Standard, plus water treatment testing',
      'Coil cleaning on air equipment',
      'Quarterly DDC and BAS trend review',
      'Capital forecast updated every year',
      'Priority dispatch',
    ],
  },
];

/** The four recurring obligations, each with the instrument that creates it.
 *
 *  Written out rather than derived, because these are citations and not data
 *  the site holds elsewhere. Two deliberate omissions: no size threshold on
 *  the halocarbon row, because the regulations' thresholds were not confirmed
 *  on 30 November 2026, and no universal interval on the boiler row, because
 *  Technical Safety BC's published process is declaration-driven rather than
 *  a fixed number. An invented interval on the page a building manager plans
 *  from would be worse than describing the process accurately. */
const OBLIGATIONS = [
  {
    what: 'Backflow prevention assemblies',
    when: 'On installation, then annually',
    needs:
      'A tester holding current certification, and the test report filed with the municipality — online in Vancouver. A failed assembly needs repair or replacement and a retest.',
    source:
      'The local cross-connection control bylaw. Municipal rather than provincial, so the governing document is your city’s; most name the BCWWA, some the AWWA’s BC Section.',
  },
  {
    what: 'Refrigeration and air conditioning containing halocarbons',
    when:
      'A leak test at least once each calendar year, and no more than 15 months after the previous one',
    needs:
      'A certified technician, a record of the test, and — where a leak is found — repair, or isolation and recovery, or recovery of the charge, within seven days of detection.',
    source: 'Federal Halocarbon Regulations, 2022 (SOR/2022-110).',
  },
  {
    what: 'Boilers and pressure vessels',
    when: 'On the cycle Technical Safety BC sets for the plant, through a declaration',
    needs:
      'The permit holder files a Boiler and Refrigeration Inspection Declaration. Safety officers then waive the inspection, schedule a remote one, or attend where a high hazard is identified or suspected; a certificate of inspection follows an inspection, not a waiver.',
    source:
      'Safety Standards Act, and the Power Engineers, Boiler, Pressure Vessel and Refrigeration Safety Regulation.',
  },
  {
    what: 'Domestic hot water and cooling towers (Legionella)',
    when: 'Continuous, with verification on a schedule the plan sets',
    needs:
      'A written water management plan, storage and recirculation temperatures verified at the far end of the system rather than at the tank, and delivered temperatures recorded.',
    source:
      'Guidance rather than BC regulation — the CDC’s potable water control toolkit and ASHRAE. The duty of care is the owner’s either way.',
  },
];

/** Published as FAQPage structured data above as well, so an answer that
 *  stops being true is corrected in one place. No answer states a response
 *  time or an after-hours rate: both are contract terms, and the page says
 *  why a number dispatch cannot hold in February is worth less than none. */
const FAQ = [
  {
    q: 'What is the difference between a maintenance contract and a service call?',
    a: 'A programme is scheduled, priced annually and produces a record; a service call is reactive and priced by the visit. The practical difference shows up in the second year, when a programme can tell you what is drifting and a history of call-outs can only tell you what has already failed. Most buildings need both — the programme to find things early, and a service arrangement for when something fails anyway.',
  },
  {
    q: 'We already have staff doing filters and belts. Is a programme still worth it?',
    a: 'Often yes, but for a narrower scope than a full contract. The parts worth buying in are the ones that need a certification your team does not hold or equipment it does not own: backflow testing, halocarbon leak testing, combustion analysis, and the annual trend review on a building with DDC. We would rather write that programme than sell a monthly visit that duplicates work your own people already do well.',
  },
  {
    q: 'Who is responsible if a regulatory test is missed?',
    a: 'The building owner, in every one of the four cases in the table above. A contractor can schedule the work, hold the certifications and keep the records, but the obligation does not transfer by signing a maintenance contract. That is worth knowing because it decides what to ask for in writing: which obligations the programme covers, which it does not, and where the certificates are kept.',
  },
  {
    q: 'What happens to our records if we change contractors?',
    a: 'They are yours and we hand them over — the equipment register, the visit reports and the as-builts — with no fee and no delay. It is worth asking the same question of whoever maintains your building now, before you need the answer, because it decides how much of the building’s history survives the change. A building with a complete register can be priced from records; one without gets priced from a survey, with the uncertainty included.',
  },
  {
    q: 'Can a programme give us numbers for a capital plan?',
    a: 'That is most of its long-run value. Readings taken on the same equipment across several seasons show what is deteriorating and roughly how fast, which is the material a council or a budget committee needs to schedule a replacement before it becomes an emergency. Our Standard and Complete levels produce a five-year forecast; on a strata that is the document that makes a contingency reserve fund vote a decision rather than a surprise.',
  },
  {
    q: 'Do you take on buildings you did not install?',
    a: 'Yes, and the first visits are partly a survey — building the equipment register, finding what has been changed since the drawings, and establishing baselines. We price those visits as what they are rather than as routine maintenance, because a building nobody has documented takes longer the first time and then stops being expensive.',
  },
];
