// src/pages/ServiceHVAC.tsx
import ServiceTemplate from './ServiceTemplate';
import ServiceSections from '../components/ServiceSections';
import FaqItem from '../components/FaqItem';
import JsonLd from '../components/JsonLd';
import { canonicalURL } from '../lib/site-url';

/** Ten project pages sit behind this scope. The page carried 182 words when
 *  it shipped, then 870, and now full depth — the same treatment the boiler
 *  and commercial plumbing pages got, and for the same reason: a school
 *  district or a campus facilities office arrives here from a search.
 *
 *  The three technical sections added below were each checked against a
 *  primary or named source on 30 November 2026, and what could not be
 *  confirmed is not here.
 *
 *  - Economizer failure: four field studies summarised in an ACEEE paper.
 *    The PIER field study (Jacobs) found 64% of economizer-equipped rooftop
 *    units not operating correctly, split 46% sensor or control failure,
 *    38% stuck or inoperable dampers, 16% poor operation, and estimated the
 *    energy cost at about 37% of annual cooling energy. PG&E found 80%, a
 *    New England Electric System study 66% in units two years old or newer,
 *    and an NEEA/PECI project 65% in small commercial units. These are old
 *    and in places small samples, so the page says so rather than quoting
 *    one number as the state of the art.
 *  - CO2: ASHRAE 62.1 has carried no indoor CO2 limit for nearly thirty
 *    years, and the 1,000 ppm rule of thumb is an inference that assumes a
 *    typical generation rate and roughly 400 ppm outdoors. This is the most
 *    useful thing on the page for a district that has just bought monitors.
 *  - ASHRAE 241-2023: equivalent clean airflow, an Infection Risk Management
 *    Mode, and a classroom target of about 20 L/s — roughly 40 cfm — of
 *    clean air per person. In January 2025 ASHRAE recommended that only
 *    MERV-A values be used to credit filtration, which is the part most
 *    quotations still get wrong. The page does not claim 241 mandates
 *    MERV 13; no source confirmed that, and CDC's MERV 13 guidance is a
 *    recommendation rather than part of the standard.
 *
 *  The pressure-drop consequence of raising filter grade on existing
 *  equipment is stated as engineering, not as a cited figure, because it
 *  depends entirely on the unit. */
export default function ServiceHVAC() {
  return (
    <ServiceTemplate
      title="Commercial HVAC for schools and commercial buildings"
      subtitle="04 / Air Systems"
      description="RTU, MUA, AHU, unit ventilators, heat pumps and VRF across Metro Vancouver — designed, installed and serviced around the people still using the building, with DDC integration to Delta, Reliable and Trane."
      heroImg="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760065876/Allied/3_gk4dl8.png"
      highlights={[]}
      bullets={[
        'RTU / MUA / AHU installs & retrofits',
        'Heat pumps & VRF multi-zone systems',
        'DDC integration with Delta / Reliable / Trane',
        'Outdoor-air, economizer and damper verification, not just equipment replacement',
        'Air balance, performance verification and trend data at handover',
      ]}
    >
      <ServiceSections
        sections={[
          {
            title: 'What the work covers',
            paragraphs: [
              'Rooftop units, make-up air and air-handling units, classroom unit ventilators, exhaust systems, air-source heat pumps, VRF and chilled water — installed new, replaced at end of life, or converted from one kind of system to another. Air-side work almost always arrives with water-side and electrical work attached, and with controls that have to recognise the new equipment.',
              'Cooling added to a building that never had it is the request we see most often in schools. It is rarely a matter of hanging equipment: a chiller needs structure to stand on, power that exists, a path for piping, and a plan for the heat it rejects.',
            ],
            list: [
              'Rooftop units, make-up air units and air handlers, including curb adaptation and structural review.',
              'Unit ventilator replacement in occupied classrooms, with the hydronic and electrical work that follows.',
              'Air-source heat pumps and VRF, including conversions from gas heating.',
              'Chillers, cooling towers and chilled-water distribution.',
              'Ductwork, exhaust, controls integration, and testing, adjusting and balancing on completion.',
            ],
          },
          {
            title: 'Most of the outdoor air you are paying for may not be arriving',
            paragraphs: [
              'This is the first thing we check on an existing air system, and it is the finding that most often changes a scope. Outdoor-air dampers and economizers fail quietly: nothing alarms, the fan still runs, the space is still roughly the right temperature, and the building has no idea it is recirculating.',
              'The field evidence on this is consistent and uncomfortable. A California PIER field study found 64% of rooftop units equipped with economizers were not operating correctly, with sensor or control failures accounting for 46% of that, stuck or inoperable dampers 38%, and poor operation the rest. A Pacific Gas and Electric study put the failure rate at 80%; one for the New England Electric System found 66% in units two years old or newer; a Northwest Energy Efficiency Alliance project found 65% in small commercial units. These studies are old and some of their samples were small, so treat them as a reason to measure your own building rather than as a statistic about it. The same PIER work estimated the energy cost of inoperable economizers at about 37% of annual cooling energy.',
              'What follows from that is a sequence, not an opinion. Before we quote replacement equipment on an existing system, we would rather spend a day proving what the current system does, because the answer sometimes turns a capital project into a repair — and when it does not, it at least stops the new unit inheriting the same broken damper linkage and the same failed sensor.',
            ],
            list: [
              'Damper position commanded against damper position observed, at the damper, with the actuator linkage checked by hand.',
              'Mixed-air, return-air and outdoor-air temperatures compared, which is how a stuck damper gives itself away in a trend log.',
              'Economizer changeover setpoint and the sensor it reads, since a drifted or failed outdoor-air sensor disables free cooling without any other symptom.',
              'Measured outdoor airflow at minimum position, against what the design or the balance report says it should be.',
              'Simultaneous heating and cooling in the trends, which usually means a damper, a valve or a sequence is fighting the building.',
              'Exhaust and make-up air balance, because a building held negative pulls its outdoor air through doors and lift shafts instead of through the filters.',
            ],
          },
          {
            title: 'What a CO₂ reading actually tells you',
            paragraphs: [
              'Nearly every school district in the province now owns CO₂ monitors, and a great deal of HVAC money is being spent on the strength of readings that are being misread. Two things are worth knowing before a number from a handheld meter turns into a scope of work.',
              'First, there is no CO₂ limit in the ventilation standard. ASHRAE 62.1 has not contained an indoor CO₂ limit for nearly thirty years, and ASHRAE itself has said CO₂ on its own is not a good indicator of ventilation or air quality. A reading above 1,000 ppm is not a code failure, and a reading below it is not compliance.',
              'Second, the familiar rule of thumb — that peaks above roughly 1,000 ppm suggest less than about 15 cfm of outdoor air per person — is an inference, and it only holds under its assumptions: a typical occupant generation rate, and outdoor air near 400 ppm. Change the occupancy, the room volume or the measurement time and the same reading means something else.',
              'Which makes CO₂ a good screening tool and a poor specification. We use it the way it works: to rank rooms worth investigating, then to measure the outdoor airflow actually delivered to the rooms that come up. The outdoor-air rate is the thing a design is held to, and it is measurable. Where a district wants a defensible position rather than a number, that measurement is what gives it one.',
            ],
          },
          {
            title: 'Filtration, and what ASHRAE 241 changed',
            paragraphs: [
              'ASHRAE Standard 241, published in 2023, reframed the question. Instead of asking only how much outdoor air a space gets, it sets a target for equivalent clean airflow — ventilation, filtration and air cleaning counted together — and defines an Infection Risk Management Mode a building enters during a period of elevated risk. For classrooms the target is in the region of 20 L/s, roughly 40 cfm, of clean air per person in that mode.',
              'Two practical consequences, and both of them get missed in quotations. In January 2025 ASHRAE recommended that only MERV-A values be used when crediting a filter for aerosol removal, so a filter sold on its nominal MERV rating may not earn the credit a proposal assumes. And raising filter grade on existing equipment adds pressure drop the fan was never selected for: the honest answer is sometimes that the unit cannot deliver design airflow through a higher-grade filter, and that is a fan, drive and sometimes duct conversation rather than a filter purchase.',
              'So we measure before specifying — static pressure across the existing filter bank, fan capacity in hand, and airflow at the terminals — and say plainly where filtration is the cheap half of the answer and where it is not. Where a building cannot get there on filtration, ventilation and local air cleaning are the other two terms in the same equation.',
            ],
          },
          {
            title: 'Rooftop equipment decides the schedule more often than the equipment does',
            paragraphs: [
              'Landing a chiller on a downtown roof is a logistics scope wearing a mechanical hat. It needs a structural review of what the roof can carry, a crane position that exists on a real street, a street-use closure from the City, a roofing trade to open and close the membrane, and a day when the building below can be kept clear. On one downtown school that meant two Sunday lifts, permitted separately.',
              'None of that is visible in an equipment schedule, which is why we raise it during the scope discussion rather than after award. The items that move a rooftop date are rarely mechanical: the crane window, the road closure, the roofing trade’s availability and the structural review are each held by somebody else, and any one of them can be the long pole.',
            ],
          },
          {
            title: 'Classrooms and campuses that stay in use',
            paragraphs: [
              'School HVAC work is shaped by the calendar before anything else: a summer window with a fixed end, or term-time work that has to leave every classroom usable the next morning. Campus work can be tighter still — the two chillers at Capilano University were changed over inside 2–6 AM shutdowns so the academic timetable was never interrupted.',
              'Distance adds its own constraint. A Whistler school upgrade is planned around the delivery window, crew travel and a short season, and those decisions are made when the programme is written, not when the trucks are loaded.',
              'Whatever the window, the system has to be proved before we leave it: startup, air balance, controls verification and the trend data that shows the building is running the way the sequence says it should. On air systems that last item matters more than it sounds, because an air system that was never trended is an air system whose dampers will fail quietly again.',
            ],
          },
        ]}
        cases={[
          { to: '/projects/crosstown', label: 'Crosstown Elementary, Phase 1', note: 'a rooftop chiller and new cooling plant for an occupied downtown school.' },
          { to: '/projects/crosstown-phase-2', label: 'Crosstown Elementary, Phase 2', note: 'air-handling and terminal work completing the cooling conversion.' },
          { to: '/projects/capilano-birch', label: 'Capilano University, Birch Building', note: 'two end-of-life chillers replaced on overnight campus shutdowns.' },
          { to: '/projects/collingwood', label: 'Collingwood School', note: 'a new chiller and air-handling cooling delivered across two phases.' },
          { to: '/projects/hillcrest', label: 'Hillcrest Middle School', note: 'rooftop units and exhaust fans replaced at a busy middle school.' },
          { to: '/projects/myrtle-philip', label: 'Myrtle Philip Community School', note: 'heating and ventilation upgraded for a mountain-community school in Whistler.' },
          { to: '/projects/leigh', label: 'Leigh Elementary', note: 'unit ventilator replacement with rooftop air handling and hydronic work.' },
        ]}
      />

      {/* Same reasoning as the boiler and plumbing pages: not a rich-result
          play, since Google stopped showing FAQ results outside government and
          health in 2023. The answer engines read it, the questions are already
          on the page, and no answer states a response time or a price. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${canonicalURL('/services/hvac')}#faq`,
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
            What districts and facilities teams ask first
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
          { to: '/blog/planning-school-hvac-upgrades', label: 'Planning a school HVAC upgrade around the school day', note: 'how the calendar shapes the programme.' },
          { to: '/blog/rooftop-chiller-downtown-vancouver', label: 'Landing a rooftop chiller in downtown Vancouver', note: 'crane, permits and the Sunday lift.' },
          { to: '/blog/preparing-chiller-replacement', label: 'Preparing a building for a chiller replacement', note: 'what to confirm before the equipment is ordered.' },
          { to: '/blog/school-air-source-heat-pump-conversion', label: 'Converting school heating to air-source heat pumps', note: 'what changes when the gas plant stops being the primary source.' },
          { to: '/blog/testing-balancing-programme', label: 'Why testing and balancing belongs in the programme', note: 'and what it cannot fix afterwards.' },
        ]}
      />
    </ServiceTemplate>
  );
}

/* ========= data ========= */

/** Published as FAQPage structured data above as well, so an answer that
 *  stops being true is corrected in one place. Nothing here states a
 *  response time, a licence number, an incentive amount or a price. */
const FAQ = [
  {
    q: 'Our CO₂ readings are over 1,000 ppm. Are we out of compliance?',
    a: 'No — there is no CO₂ limit in ASHRAE 62.1, and there has not been one for nearly thirty years. A high reading is a signal worth following, not a finding. The number that a design is actually held to is the outdoor airflow delivered to the space, and that can be measured. We use CO₂ readings to decide which rooms to measure, then measure them, which is what turns a complaint into a defensible position.',
  },
  {
    q: 'Will upgrading our filters to a higher MERV rating fix our air quality?',
    a: 'Sometimes, and sometimes it makes things worse. A higher-grade filter adds pressure drop the existing fan was never selected for, so airflow to the rooms can fall — better filtration of less air. There is also a crediting subtlety: ASHRAE has recommended that only MERV-A values be used when counting a filter towards clean airflow, so a filter sold on its nominal rating may not earn what a proposal claims. We measure static pressure across the existing bank and the fan capacity in hand before recommending a change.',
  },
  {
    q: 'Can you add cooling to a school that has never had it?',
    a: 'Yes, and the mechanical selection is usually the easy part. What decides the project is structure for the equipment to stand on, electrical capacity that actually exists, a route for piping through an occupied building, somewhere to reject the heat, and a crane and street window if it is going on a roof. We would rather confirm those five before anyone orders equipment, because each of them is held by somebody other than the mechanical contractor.',
  },
  {
    q: 'Why check the economizer before quoting new equipment?',
    a: 'Because field studies have repeatedly found most economizers in existing rooftop units not working — stuck dampers, failed sensors, or a changeover setpoint nobody has looked at. A day spent proving what the current system does occasionally turns a capital project into a repair, and when it does not, it stops the new unit inheriting the same failed linkage and the same broken sensor.',
  },
  {
    q: 'Can you work in classrooms during the school year?',
    a: 'Yes. Term-time work is planned so every room is usable the next morning — unit ventilator and fan changeovers are done overnight, with protection, cleaning and reinstatement inside the same shift. The alternative is the summer window, which is a fixed end date rather than a flexible one, and that is the single thing most worth settling before the programme is written.',
  },
  {
    q: 'Who holds the controls work on an air-side project?',
    a: 'It has to be named before the equipment is ordered, not after. New rooftop units, air handlers and heat pumps have to land in whatever building system the site already runs, with the damper, economizer and staging sequences written and tested rather than assumed. We integrate with Delta Controls, Reliable Controls and Trane among others; nearly all of them speak BACnet, which makes the handoff a question of point lists and sequences instead of brand.',
  },
];
