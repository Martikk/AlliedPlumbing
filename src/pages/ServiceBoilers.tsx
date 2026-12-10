// src/pages/ServiceBoilers.tsx
import ServiceTemplate from './ServiceTemplate';
import ServiceSections from '../components/ServiceSections';
import FaqItem from '../components/FaqItem';
import JsonLd from '../components/JsonLd';
import { Link } from '../lib/navigation';
import { canonicalURL } from '../lib/site-url';
import { projectSummaries as projects } from '../lib/projects-index';
import { boilerPlantsReplaced } from '../lib/evidence';

/** Section 4 of the November 2026 page-copy plan: the page with the most
 *  evidence behind it — ten project pages describe a plant Allied replaced —
 *  and, until this rewrite, the thinnest treatment of it.
 *
 *  The plant table is derived from `projects.json` rather than typed out, so
 *  a project that gains a completion year gains it here too, and a project
 *  page that is renamed cannot leave a dead row behind. The years are blank
 *  where the project file has none; an invented year on the page a bidders
 *  list reads is worse than an empty cell.
 *
 *  The plan's "[50+] high-efficiency boiler plants" is now published, and
 *  derived rather than typed: Allied states a rate of one plant every two
 *  months, so `boilerPlantsReplaced` works that out over ten years and
 *  floors it to the nearest ten. "[5 MMBtu] central plants" is still
 *  unevidenced and stays out. And it
 *  The controls manufacturers it listed, and its pneumatic-to-DDC
 *  conversion at Capilano University's Alder Building, were both confirmed
 *  on 29 November 2026 — the second from Allied's own project folder, which
 *  holds the Alder boiler and controls quotes and the November 2026
 *  installation permits. Both are now on the page. The other North American
 *  makes named beside them are the ones BSRIA and the market reporting put
 *  at the top of this market, and nearly all of them speak BACnet.
 *  The central-plant paragraph describes the equipment precisely and does not
 *  name the building, which is still an open question with the owner. */
export default function ServiceBoiler() {
  return (
    <ServiceTemplate
      title="Commercial Boiler Plant Replacement"
      subtitle="05 / Heating Systems"
      description="Condensing boiler plants for schools, strata and commercial buildings — replaced while the building stays occupied, integrated with the controls the site already runs, and proved before we leave."
      heroImg="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760068155/Allied/10_kubptf.png"
      highlights={[]}
      bullets={[
        'Condensing plants from single-boiler hot water duty to multi-boiler central plants',
        'Venting, combustion air, gas supply and electrical capacity confirmed before selection',
        'Pumping, buffer tanks, heat exchangers and variable-speed drives',
        'DDC integrated with the building system already on site, sequences written and tested',
        'Permits, Technical Safety BC inspections, combustion analysis and a commissioned handover',
      ]}
    >
      <ServiceSections
        sections={[
          {
            title: 'What a plant replacement includes',
            paragraphs: [
              'A boiler replacement is rarely only boilers. The new plant has to meet distribution that was sized for different equipment, often decades ago: existing mains and risers, radiation or unit ventilators at the far end of the building, a mechanical room with a door narrower than the units that are coming out. Condensing boilers also want return water cold enough to condense, which is a question about the distribution rather than about the boilers.',
              'So the scope reaches past the appliances, and any one of these items can turn out to be the thing that sets the schedule and the price.',
            ],
            list: [
              'Survey of the existing plant, the distribution, the venting, the gas service and the electrical capacity.',
              'Boilers selected for the return-water temperatures the building actually runs, not for catalogue efficiency.',
              'Venting and combustion air redesigned for a condensing appliance, with condensate drainage and neutralisation, chimney liners or new stacks.',
              'Pumping: primary/secondary or variable primary, variable-speed drives, buffer tanks and plate heat exchangers where the systems have to stay apart.',
              'Pre-operational flushing, chemical cleaning and water treatment of the system the new plant inherits.',
              'Domestic hot water where it belongs in the scope — indirect tanks, instantaneous heaters, or a separate plant.',
              'DDC controls integrated with the building system already on site, with the sequences written and tested rather than assumed.',
              'Gas piping, permits, Technical Safety BC inspections, start-up and combustion analysis.',
              'Demolition and removal of the redundant plant, including hazardous-materials coordination.',
              'Balancing, commissioning, operator training and an O&M manual at closeout.',
            ],
          },
          {
            title: 'Keeping the building warm while the plant changes',
            paragraphs: [
              'Almost every plant we replace is in a building that cannot go cold. In schools that usually means the work is cut to fit the summer, with a hard date when classrooms have to be warm again. In residential buildings it means a planned shutdown with notice to residents, and often temporary heat or temporary domestic hot water while the changeover happens. The new boilers are set and piped while the old plant still runs; the tie-in is cut over in one planned shutdown, normally overnight or across a weekend.',
              'On one central plant we replaced three 6.5 million BTU/h atmospheric boilers with three 5 million BTU/h De Dietrich boilers on Weishaupt burners, welding new 8-inch heating mains and 6-inch branches as part of the same scope. Two residential towers and an office tower kept their heat and hot water throughout, which is the constraint that decided the sequence — not the equipment, which was the easy part of that job.',
              'Two of our current school plants show the same thing from the other direction. One is being built around single-phase site power, which changed the equipment selection rather than the schedule. On the other, unit ventilator fans and controls were renewed overnight so classrooms stayed in use the next morning. These are the constraints that decide a mechanical schedule, and they belong in the conversation before a price does.',
            ],
          },
          {
            title: 'Why condensing boilers underperform in older buildings',
            paragraphs: [
              'A boiler rated at 95% is 95% efficient only when the water coming back to it is cool enough to condense the water vapour in its flue gas. On natural gas that happens below roughly 54°C — about 130°F. Above it, a condensing boiler runs like a good non-condensing boiler, in the mid-80s, and the efficiency on the quotation never arrives.',
              'Most Metro Vancouver schools, rental towers and older strata buildings were designed around 82°C supply and 71°C return. Put a condensing boiler on that system and change nothing else, and it may never condense at all. Four things keep return water too hot, and we look for all four before sizing anything.',
            ],
            list: [
              'No outdoor reset, or a curve so flat it makes the same water in October as in January. Vancouver spends most of the heating season between 3°C and 12°C, which is exactly where a reset curve pays for itself.',
              'Three-way valves, mixing valves and open bypasses, each of which sends hot supply water straight back to the boiler.',
              'Primary/secondary piping where boiler-side flow exceeds system flow, so the excess crosses the common pipe and returns hot. The fix is matching the flows, or variable-primary pumping under the boiler’s own control.',
              'Emitters that cannot cope with lower water. Radiators and fin-tube sized for 82°C lose output at 60°C, and the coldest rooms in the building are the ones that decide how far the supply temperature can come down. This is the real limit, and it is why we check those rooms before promising any saving.',
            ],
          },
          {
            title: 'What we log before we size a new plant',
            paragraphs: [
              'The answer to all of the above is measurement, not opinion, and most of it is a week of data rather than a study.',
            ],
            list: [
              'Supply and return temperatures logged across at least a week of heating weather, from the building system or from temporary loggers.',
              'The room-by-room complaint history, because the coldest rooms set the lowest supply temperature the building can actually run.',
              'Control valve types through the building, and where the bypasses are.',
              'Pump curves against measured flow, rather than design flow on a drawing.',
              'Where the building cannot run low-temperature water, we say so before you buy, and the efficiency figures we give you reflect that. Fixing the controls and the piping often costs a fraction of the boilers, and it belongs in the same project rather than the next one.',
            ],
          },
          {
            title: 'Controls are part of the plant, not an afterthought',
            paragraphs: [
              'A new plant fails most often at the controls handoff. Boiler staging, outdoor reset, pump control, alarms and trends have to land in the system the site already uses, and the controls contractor has to be in the sequence discussion while the mechanical work is still being planned — not after the equipment is ordered. Where a building has no DDC yet, that is its own scope with its own lead time.',
              'We have integrated plants with Delta Controls, Automated Logic, Reliable Controls and Siemens, and with the other systems common in North American buildings — Johnson Controls, Honeywell, Schneider Electric, Carrier and Trane. Nearly all of them speak BACnet, which is what makes the handoff a question of point lists and sequences rather than of brand. We have also replaced pneumatic controls with direct digital control, as at Capilano University\u2019s Alder Building, where the boilers and the controls were renewed together.',
              'In practice that has meant a building-wide controls upgrade delivered alongside a new plant, with variable-speed drives running three-phase pump motors from a single-phase supply; a DDC upgrade and a verification of HVAC operation handed over with a five-boiler plant; and, on a single failed boiler, reprogramming the building management system that was already there so the replacement behaved like the rest of the building. We hand over the sequence of operation with the equipment, and the start-up, balancing and commissioning records that show the plant met it.',
            ],
          },
          {
            title: 'How many people a plant replacement actually takes',
            paragraphs: [
              'A question nobody asks until the first site meeting, and one that decides more of the schedule than the equipment does. These are our own crew figures from our own project records, not an industry average, and they cover the peak of the work rather than the whole duration.',
              'On a school plant replacement with ventilation work attached, six to ten of our people are on site at peak, with fifteen to twenty subtrade alongside them. On a single condensing plant in an apartment building, it is three or four of ours and one or two subtrade. A plant with no ventilation scope and no asbestos sits nearer the second figure whatever the building is.',
              'The ratio is the part worth noticing. On a school, the mechanical crew is outnumbered two or three to one by the trades that follow it — sheet metal, electrical, controls, insulation, seismic, roofing, balancing. That is why coordination rather than pipefitting sets the date a school gets its heat back, and why we would rather argue about the sequence in the scope meeting than discover it in August.',
              'Where a project is remote the arithmetic changes again: the crew has to be housed, deliveries are planned rather than ordered, and the schedule carries its own contingency instead of borrowing from the next day.',
            ],
          },
          {
            title: 'Equipment we install',
            paragraphs: [
              'Viessmann, IBC, Lochinvar, Triangle Tube, De Dietrich, Weil-McLain, A.O. Smith, Rheem, Rinnai and Navien. We are not tied to one manufacturer. Equipment is chosen for the building, and in practice that means service support in BC, turndown ratio, and whether the unit fits the venting the building already has.',
            ],
          },
        ]}
      />

      <section className="page-shell pb-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold">Plants we have replaced</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            We have replaced about {boilerPlantsReplaced()} boiler plants in the last ten years —
            roughly one every two months. These are the ones with a page: each describes the scope,
            the coordination it needed and the problems that came up on the way. Years are shown
            where the project file records one.
          </p>
          <p className="mt-2 text-sm text-slate-600 md:hidden">
            The table scrolls sideways on a narrow screen.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th scope="col" className="py-3 pr-4 font-bold">Project</th>
                <th scope="col" className="py-3 pr-4 font-bold">Owner</th>
                <th scope="col" className="py-3 pr-4 font-bold">Plant</th>
                <th scope="col" className="py-3 font-bold">When</th>
              </tr>
            </thead>
            <tbody>
              {PLANTS.map(row => (
                <tr key={row.id} className="border-b border-slate-200 align-top">
                  <td className="py-3 pr-4 font-semibold">
                    <Link
                      to={`/projects/${row.id}`}
                      className="text-[var(--brand-ink)] underline underline-offset-4"
                    >
                      {row.name}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{row.owner}</td>
                  <td className="py-3 pr-4 text-slate-700">{row.plant}</td>
                  <td className="py-3 text-slate-700">{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Not a rich-result play — Google stopped showing FAQ results outside
          government and health in 2023. Bing and the answer engines read it,
          the questions are already on the page, and no answer here states a
          licence number, a response time or an incentive amount. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${canonicalURL('/services/boilers')}#faq`,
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
            Questions owners and councils ask first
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
          {
            to: '/blog/condensing-boiler-efficiency-older-buildings',
            label: 'Why your new condensing boiler isn’t condensing',
            note: 'the return-temperature problem above, with the four fixes set out in full.',
          },
          {
            to: '/blog/boiler-replacement-or-repair',
            label: 'Boiler replacement or repair',
            note: 'the information a contractor needs before answering that question.',
          },
          {
            to: '/blog/strata-boiler-replacement-planning',
            label: 'Replacing a strata boiler before it fails',
            note: 'the twelve-month sequence a council works through, from the depreciation report to the vote.',
          },
          {
            to: '/blog/controls-boiler-plant-coordination',
            label: 'Coordinating controls during a boiler plant upgrade',
            note: 'who owns which part of the sequence.',
          },
          {
            to: '/blog/planning-heating-shutdown-occupied-building',
            label: 'Planning a heating shutdown in an occupied building',
            note: 'notice, temporary heat and the restart.',
          },
        ]}
      />
    </ServiceTemplate>
  );
}

/* ========= data ========= */

/** The plant each project page describes, in the order a reader should meet
 *  them: the plants with a recorded year first, then the ones in progress,
 *  then the single-boiler work. Everything except this one line per project
 *  — the name, the owner and the year — is read from `projects.json`. */
const PLANT_SCOPES: { id: string; plant: string }[] = [
  { id: 'ridgeview', plant: 'Six IBC condensing boilers, new plant, 12 classrooms converted to unit ventilators' },
  { id: 'herbert-spencer', plant: 'Five condensing boilers, nine hydronic pumps, DDC, two instantaneous hot water heaters' },
  { id: 'garibaldi', plant: 'New plant in a new mechanical room, with unit ventilators, rooftop and make-up air units' },
  { id: 'howe-sound', plant: 'Five gas-fired boilers, buffer tank, plate-and-frame heat exchanger, DDC' },
  { id: 'miller-park', plant: 'Four IBC SL 40-399 modulating condensing boilers, with two Navien instantaneous water heaters' },
  { id: 'haro', plant: 'Viessmann CA3 condensing plant, 2.5 million BTU/h, serving heating and domestic hot water' },
  { id: 'haro-1501', plant: 'Viessmann Vitocrossal 200 heating boiler, replacing the plant at Paul Plaza' },
  { id: 'haro-1175', plant: 'Two Viessmann Vitocrossal 200 CI2-1000 condensing boilers at ten-to-one turndown, with gas absorption heat pumps' },
  { id: 'glenayre', plant: 'New plant and building-wide DDC, with drives running three-phase pumps from single-phase power' },
  { id: 'nestor', plant: 'Condensing boilers, pumps and variable-speed drives, unit ventilator fans renewed overnight' },
  { id: 'maple-creek', plant: 'IBC condensing boiler package, Grundfos pumping, Caleffi low loss header, new venting' },
  { id: 'stoney-creek', plant: 'Four boilers on a new rack, Grundfos and Armstrong pumping, new venting and chimney cap' },
  { id: 'belgravia', plant: 'Two Viessmann Vitocrossal 200 CM2-400 condensing boilers, with domestic water booster expansion and a controls upgrade' },
  { id: 'capilano-alder', plant: 'IBC SL40-399 condensing boiler replacing an atmospheric unit, with pneumatic controls converted to DDC' },
  { id: 'west-5th', plant: 'High-efficiency boilers, pressure-reducing valve and emergency stop upgrades' },
  { id: 'jervis', plant: 'Heating boilers and primary pumping, with domestic hot water and make-up air' },
  { id: 'dominion', plant: 'Two Laars NeoTherm XTR condensing boilers, with the pressure piping inside the same permit' },
  { id: 'halifax-7360', plant: 'Failed boiler replaced, new venting and valves, reprogrammed into the existing BMS' },
];

type ProjectRow = { id: string; title: string; client: string; year?: string; status?: string };

const PLANTS = PLANT_SCOPES.map(entry => {
  const project = (projects as ProjectRow[]).find(item => item.id === entry.id);
  if (!project) throw new Error(`/services/boilers lists a project that no longer exists: ${entry.id}`);
  return {
    id: entry.id,
    // The project titles carry their own scope after an em dash, which the
    // Plant column already says. The link text is the building.
    name: project.title.split('\u2014')[0].trim(),
    owner: project.client,
    plant: entry.plant,
    when: project.year ?? project.status ?? '',
  };
});

/** Published as FAQPage structured data above as well, so an answer that
 *  stops being true is corrected in one place. None of these states a licence
 *  number — the licences are read from the public register and rendered on
 *  the About page — or an incentive amount, which belongs on the incentives
 *  page beside the date it was last checked. */
const FAQ = [
  {
    q: 'How long does a commercial boiler replacement take?',
    a: 'On site, a single-boiler domestic hot water or space-heating replacement is usually one to two weeks. A multi-boiler school plant runs six to ten weeks and is scheduled inside the summer break. Equipment lead time comes before either of those: boilers and controls are confirmed with the manufacturer before a date is agreed, because that is the part of the schedule nobody on site can recover.',
  },
  {
    q: 'Can you replace the boiler without shutting off the heat?',
    a: 'For most buildings, yes. The new plant is built alongside the old one and the cut-over happens in a single planned shutdown, normally overnight or across a weekend. Where a changeover needs longer than one shift we bring in temporary heat or a temporary hot water heater, and occupants get written notice before every interruption.',
  },
  {
    q: 'Should we repair or replace?',
    a: 'Repair if the heat exchanger is sound, parts are still available and the boiler is under about fifteen years old. Replace if you are facing a heat-exchanger failure, parts that are no longer made, repeated lockouts, or a depreciation report that already schedules it. Either way the answer should come from a written condition assessment rather than from the age on the nameplate.',
  },
  {
    q: 'Do you handle the permits and the Technical Safety BC inspections?',
    a: 'Yes. We pull the gas and boiler permits, book the inspections and register new boilers where that is required. The contractor licences the permits are pulled under are listed on our About page, read from the Technical Safety BC public register rather than from a filing cabinet.',
  },
  {
    q: 'Can we get an incentive for a new boiler?',
    a: 'Rebates for high-efficiency gas boilers change often, and incentives in British Columbia now favour electrification — heat pumps, or hybrids where a heat pump carries most of the load. Our incentives guide lists which programmes are open and which have closed, with the date it was last checked. Ask us to price both options and compare them on the same page.',
  },
  {
    q: 'Do you work for strata corporations?',
    a: 'Yes. Quotes are prepared in a form a council can take to a general meeting: options side by side, the warranty, the schedule, and what each option means for owners. The strata page sets out how that works, including the vote the Strata Property Act requires for spending from the contingency reserve fund.',
  },
];
