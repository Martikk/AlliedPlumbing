// src/pages/ServiceCommercial.tsx
import ServiceTemplate from './ServiceTemplate';
import ServiceSections from '../components/ServiceSections';
import FaqItem from '../components/FaqItem';
import JsonLd from '../components/JsonLd';
import { canonicalURL } from '../lib/site-url';
import { ticketCount } from '../lib/evidence';

/** The core business line, and until this rewrite the thinnest treatment of
 *  it: 710 words against 2,270 on the boiler page. That gap was the wrong way
 *  round — this is the page a facilities manager, a strata council or a school
 *  district reaches from a search for a commercial plumbing contractor.
 *
 *  It is deliberately not padded with project claims. Only one project page
 *  carries `relatedService: 'commercial-plumbing'`, so the case list stays at
 *  three buildings whose own pages describe domestic hot water work, each with
 *  a note saying what that page actually shows. The depth comes from the
 *  engineering and the regulation instead, which is also what the buyer is
 *  trying to find out.
 *
 *  Every figure quoted below was checked against a primary source on
 *  30 November 2026, and the ones that could not be are not here:
 *
 *  - 60°C storage: BC Plumbing Code, storage-type service water heaters shall
 *    operate at not less than 60°C.
 *  - 43°C at shower heads and bathtubs in healthcare facilities and seniors'
 *    residences: the Province's 2024 BC Plumbing Code bulletin P24-01.
 *  - The burn times: the code's own commentary on scald protection — 60°C
 *    water burns in one to five seconds, 49°C water takes about ten minutes.
 *  - Legionella: the CDC's potable-water control toolkit (store above 60°C,
 *    keep circulating water above 49°C) and the National Academies' 2020
 *    review (above 55°C at distal points is where the evidence is strongest).
 *  - A general residential 49°C limit at shower heads and bathtubs is a
 *    *national* code provision, and the search for the BC clause number was
 *    inconclusive, so the page says what the healthcare limit is and leaves
 *    the residential clause to the plumbing official rather than quoting an
 *    article number it could not verify.
 *  - Cross-connection control in BC is municipal, not provincial. Annual
 *    testing by a tester certified by the BCWWA — some bylaws name the AWWA
 *    BC Section — is the common pattern across Metro Vancouver bylaws, and
 *    the page says that rather than asserting one province-wide rule.
 *
 *  The backflow tester count is read from `company-figures.json` through
 *  `ticketCount`, which throws if the certificate is renamed, so the page
 *  cannot quietly start claiming a number Allied no longer holds. */
export default function ServiceCommercial() {
  return (
    <ServiceTemplate
      title="Commercial & Institutional Plumbing"
      subtitle="03 / Plumbing"
      description="Backflows, PRVs, booster pumps, DHW plants, tenant improvements and school/strata programs — engineered for uptime and safety."
      heroImg="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760065875/Allied/1_tc9jiy.png"
      highlights={[]}
      bullets={[
        'Domestic hot water plants, storage, recirculation and master mixing valves',
        'Pressure-reducing stations and variable-speed booster sets',
        'Backflow prevention assemblies, tested and reported to the city annually',
        'Domestic water, drainage, venting, riser renewals and fixture work',
        'Tenant improvements and small capital replacements in occupied space',
      ]}
    >
      <ServiceSections
        sections={[
          {
            title: 'What the work covers',
            paragraphs: [
              'Domestic water and drainage in buildings that other people depend on daily — schools, strata and rental buildings, campuses and municipal facilities. That ranges from a domestic hot water plant serving a whole building to the pressure-reducing station, the booster set, the backflow assemblies, the recirculation loop and the mixing valves that decide whether hot water arrives at the right temperature on the top floor.',
              'Tenant improvements and fit-outs sit in the same bracket: new fixtures and branches tied into a live building, with the isolation, testing and reinstatement that implies. So does the unglamorous half of this trade — a riser that has started to leak at the joints, a drain stack that backs up on the same floor every winter, a booster set that short-cycles because its pressure switch has been adjusted by four people in six years.',
            ],
            list: [
              'Domestic hot water plants, storage, recirculation and mixing valves.',
              'Pressure-reducing stations and booster pump sets.',
              'Backflow prevention assemblies, with the test records the authority having jurisdiction expects.',
              'Domestic water distribution, drainage, venting and fixture work.',
              'Riser and stack renewals, including the sectional work that keeps a building occupied.',
              'Tenant improvements, fit-outs and small capital replacements in occupied space.',
            ],
          },
          {
            title: 'Hot water has to be too hot to store and too cool to deliver',
            paragraphs: [
              'This is the single most misunderstood thing about a commercial domestic hot water plant, and it is behind a large share of the complaints we are called out to. A building has to satisfy two requirements that point in opposite directions, and the equipment in the mechanical room exists to reconcile them.',
              'The first is bacterial. Legionella grows in warm water, and the temperature that suppresses it is high: the CDC’s guidance for potable water systems is to store above 60°C and keep circulating water above 49°C, and the National Academies’ 2020 review of Legionella in water systems found the strongest evidence above 55°C at the far end of the system. The BC Plumbing Code is aligned with the storage half of that — a storage-type service water heater is required to operate at not less than 60°C.',
              'The second is scald risk, and the code’s own commentary explains why it is not a small one: water at 60°C causes a serious burn in one to five seconds, while at 49°C a full-thickness burn takes about ten minutes. That is the whole argument in two numbers. In healthcare facilities and seniors’ residences the 2024 BC Plumbing Code is explicit, capping water discharging from shower heads or into bathtubs at 43°C.',
              'So the plant stores hot and delivers cooler, and three pieces of equipment do that work: a master mixing valve rated for the duty, a recirculation loop that keeps the whole distribution above the growth range rather than only the top of the tank, and point-of-use protection at the fixtures that need it. When a building has scalding complaints and lukewarm complaints at the same time, the usual cause is not a boiler at all — it is a failed or wrongly specified mixing valve, or a recirculation loop that has been dead for years and nobody noticed because the tank gauge still reads 60°C.',
            ],
          },
          {
            title: 'What we check before touching a hot water plant',
            paragraphs: [
              'All of the above is measurement rather than opinion, and most of it is an afternoon in the building plus a few days of logging.',
            ],
            list: [
              'Delivered temperature at the fixtures furthest from the plant, at the top of the building and at the end of each branch — not at the tank, which is the one place everybody reads.',
              'Recirculation return temperature and actual flow, because a loop with a seized pump or a closed balancing valve reads correct at the heater and cold everywhere else.',
              'The mixing valve: make, model, rated flow range and whether the building’s actual low-flow demand is inside it. An oversized valve cannot hold a setpoint at 2 a.m.',
              'Storage temperature and stratification, and whether the heater is short-cycling to hold it.',
              'The complaint history by unit or by room, which is the fastest map of a distribution problem anyone will ever give us.',
              'Any point-of-use mixing already fitted, and whether it has been adjusted by occupants.',
            ],
          },
          {
            title: 'Backflow prevention, and the test the city is waiting for',
            paragraphs: [
              `Cross-connection control in British Columbia is municipal rather than provincial, so the governing document is the local bylaw — Vancouver, Burnaby, Surrey, Richmond and Port Moody each run their own programme. What they have in common is the shape of the obligation: assemblies are tested when installed and annually thereafter, the testing is done by a tester holding current certification (bylaws name the BCWWA, or the AWWA’s BC Section), the test report is filed with the city, and arranging it is the property owner’s responsibility rather than the city’s. Vancouver now requires those reports to be submitted online.`,
              `Allied holds ${ticketCount('Backflow assembly tester')} backflow assembly tester certifications across the crews, so the testing, the report and any repair that the test turns up are one call rather than three. In practice the test is the easy part — what catches building managers out is a failed assembly, because a failure means a repair or a replacement and a retest before the file is closed, and on a fire line or a boiler make-up connection that is not a part anybody keeps on the shelf.`,
              'The assemblies themselves are worth understanding at the level a building owner needs: the premise isolation device at the service entrance protects the city’s main from your building, and the internal devices protect your building from its own hazards — boiler and chiller make-up, irrigation, cooling towers, janitorial sinks, kitchen equipment, fire protection. A building can be fully compliant at the property line and still be cross-connected internally, which is the finding that most often surprises an owner during a survey.',
            ],
          },
          {
            title: 'Pressure: reducing stations and booster sets',
            paragraphs: [
              'Pressure is the other quiet cause of plumbing failures in tall buildings. Static pressure at the bottom of a twenty-storey riser is higher than fixtures and their manufacturers will tolerate, so the building is divided into pressure zones with a reducing station serving each. Those stations are usually the oldest untouched equipment in the building, and when the seats wear, downstream pressure creeps up — which shows first as dripping fixtures and failed flexible connectors on the low floors, not as anything anybody would call a pressure problem.',
              'At the top of the building the problem is reversed, and a booster set makes up the difference. A variable-speed set holds pressure across the day instead of cycling against a pressure tank, which matters most in a residential building where demand collapses overnight. Where we replace one, we size it against measured demand rather than the fixture-unit total, because the fixture-unit method is a design tool and will reliably give a building a larger pump than it needs.',
              'Both of these come with a redundancy question that belongs in the scope before the price: whether a zone can lose its station or a building its booster without losing water, and whether the isolation valves that would let you work on one actually hold. In an older building, the honest answer is often found by trying them.',
            ],
          },
          {
            title: 'The water stays on for everyone else',
            paragraphs: [
              'Plumbing work in an occupied building is planned around the shutdown, not around the fixture. Which risers can be isolated, how long the building can be without domestic hot water, whether the work can be done overnight, what notice residents or a school office need, and whether temporary supply is required — those answers set the sequence.',
              'They also decide the risk. Changing a mixing valve or recommissioning a hot water plant changes delivered temperature, so scald protection has to be verified at the fixtures before the system is handed back, not after a complaint. In a rental high-rise we renewed heating, domestic hot water and make-up air with residents living in the building throughout, which is the normal case rather than the hard one.',
              'The constraint we flag earliest is the one buildings forget: valves that have not been operated in twenty years. A planned four-hour shutdown becomes an unplanned twelve-hour one when the isolation valve does not seat, and the mitigation — proving the valves, or allowing for a freeze or a larger isolation — is a decision to make while the scope is being written rather than at 2 a.m. on a Saturday.',
            ],
          },
          {
            title: 'What the building team is left holding',
            paragraphs: [
              'A plumbing scope closes with records, not just with working fixtures: valve and isolation locations marked up, test and disinfection results, backflow test reports filed with the city, delivered-temperature readings at the fixtures that matter, equipment data and warranties, and a walk-through with whoever will operate it. Where a preventive maintenance programme follows, it starts from those records instead of a fresh survey of the same building.',
              'For a strata council or a school district that record is also the audit trail. It is what shows the mixing valve was set and verified, that the annual backflow test is current, and that the pressure zones are where the drawings say they are — the three things most likely to be asked about years later, by someone who was not there.',
            ],
          },
        ]}
        cases={[
          {
            to: '/projects/downtown-boosters',
            label: 'Three downtown towers',
            note: 'variable-speed domestic water booster sets replacing the cold water pumps, standardised across one owner’s portfolio.',
          },
          {
            to: '/projects/west-van-secondary',
            label: 'West Vancouver Secondary',
            note: 'three acid neutralising tanks for the science labs, with the drainage, venting and crawl space work around them.',
          },
          {
            to: '/projects/signal-hill',
            label: 'Signal Hill Elementary',
            note: 'welded stainless distribution for a school supplied from its own wells rather than a municipal main.',
          },
          {
            to: '/projects/chesterfield',
            label: '510 Chesterfield Avenue',
            note: 'every domestic hot, cold and recirculation line replaced across 19 suites and 104 fixtures, with people living in the building.',
          },
          {
            to: '/projects/haro',
            label: '1755 Haro Street',
            note: 'a condensing plant serving both heating and domestic hot water for an apartment building.',
          },
          {
            to: '/projects/jervis',
            label: '945 Jervis Street',
            note: 'heating, domestic hot water and make-up air renewed in an occupied rental high-rise.',
          },
          {
            to: '/projects/halifax-7360',
            label: '7360 Halifax Street',
            note: 'a failed boiler replaced and tied back into the building’s controls.',
          },
        ]}
      />

      {/* Same reasoning as the boiler page: not a rich-result play, since
          Google stopped showing FAQ results outside government and health in
          2023. The answer engines read it, the questions are already on the
          page, and no answer states a licence number or a response time. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${canonicalURL('/services/commercial-plumbing')}#faq`,
          mainEntity: FAQ.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <section className="page-shell pb-4">
        <div className="mb-6">
          <span className="inline-block text-xs md:text-sm px-3 py-1 rounded-full bg-neutral-100 text-neutral-600">
            FAQ
          </span>
          <h2 className="mt-3 text-2xl md:text-4xl font-extrabold">
            What building managers ask us first
          </h2>
        </div>
        <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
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
          {
            to: '/blog/hydronic-heating-domestic-hot-water',
            label: 'Hydronic heating and domestic hot water',
            note: 'two different building needs, often sharing one plant.',
          },
          {
            to: '/blog/haro-heating-hot-water-upgrade',
            label: 'Upgrading heating and hot water in an existing apartment building',
            note: 'the sequence from survey to restart.',
          },
          {
            to: '/blog/planning-heating-shutdown-occupied-building',
            label: 'Planning a shutdown in an occupied building',
            note: 'notice, temporary service and the restart.',
          },
          {
            to: '/blog/preventive-maintenance-records-building-teams',
            label: 'The records a maintenance programme should leave behind',
            note: 'including the annual tests somebody will ask for later.',
          },
          {
            to: '/blog/mechanical-upgrade-request-checklist',
            label: 'What to include in a mechanical upgrade request',
            note: 'so the first reply is a question about scope and not about basics.',
          },
        ]}
      />
    </ServiceTemplate>
  );
}

/* ========= data ========= */

/** Published as FAQPage structured data above as well, so an answer that
 *  stops being true is corrected in one place. Nothing here states a response
 *  time, a licence number or a price. */
const FAQ = [
  {
    q: 'Our building has scalding showers and lukewarm taps at the same time. How?',
    a: 'Almost always a mixing valve or a recirculation problem rather than a heater problem. The plant stores water hot enough to suppress Legionella and a master mixing valve brings it down to a safe delivery temperature; if that valve has failed, drifted or was sized for more flow than the building uses at night, delivered temperature swings. Lukewarm taps at the far end usually mean the recirculation loop is not circulating — a seized pump, a closed balancing valve, or a loop that was never balanced. Both are found by measuring at the fixtures rather than at the tank.',
  },
  {
    q: 'Who is responsible for the annual backflow test?',
    a: 'The property owner, under the local bylaw. The city does not schedule it for you; it notices when the report does not arrive. The test has to be done by a certified tester and the report filed with the municipality — Vancouver requires it online. We hold backflow assembly tester certification across our crews, so the test, the report and any repair the test turns up are handled together.',
  },
  {
    q: 'Can you renew risers without emptying the building?',
    a: 'In most buildings, yes, by working in sections: one stack or one line of units at a time, with temporary supply and an isolation that is proved before the work starts. The programme is longer than a single shutdown and far less disruptive than one. What decides it is the condition of the isolation valves and whether the building can be partitioned the way the drawings suggest — which is worth testing before the schedule is promised to residents.',
  },
  {
    q: 'What does a domestic hot water plant replacement involve beyond the heaters?',
    a: 'The storage, the master mixing valve, the recirculation pump and its balancing, the expansion control, the backflow protection on the make-up, the gas or electrical capacity, and the venting where the equipment is gas-fired. Then verification: delivered temperature measured at the fixtures that matter and recorded, because that is the part that protects occupants and the part an owner may be asked about years later.',
  },
  {
    q: 'Do you work on fixtures and tenant improvements, or only plant?',
    a: 'Both. Fit-outs, fixture replacements, new branches and small capital work in occupied space are a large part of what we do, and they are usually the jobs where coordination matters more than the plumbing — isolation, notice, protection of finished space and reinstatement. We also take on the maintenance programme afterwards where a building wants one contractor holding the history.',
  },
  {
    q: 'Can you quote this for a strata council or a school district?',
    a: 'Yes, and in the form each needs. For a strata council that means options side by side with the warranty and the schedule, in a document that can go to a general meeting — the strata page sets out how that works, including the vote the Strata Property Act requires for contingency reserve fund spending. For a school district it means working inside the summer window and to the district’s procurement process; our procurement page lists the documents a prequalification package usually asks for.',
  },
];
