import { Link } from '../lib/navigation';
import TeamSection from '../components/TeamSection';
import Credentials from '../components/Credentials';
import TrustStrip from '../components/TrustStrip';
import TicketGrid from '../components/TicketGrid';
import { associations, corCertified, redSealTickets, workSafeBCClearance, workSafeBCCoveredSince } from '../lib/evidence';
import { projectSummaries as projects } from '../lib/projects-index';
import { LABEL, PHONE, PHONE_HREF, RESPONSE_PROMISE, SERVICE_AREA_SENTENCE, yearsInBusiness } from '../config';
import { licensedSummary } from '../lib/credentials';

/** The page someone reads when they are deciding whether to trust Allied with
 *  a building. At 189 words it could not do that, and it was the thinnest page
 *  on the site after /rfp.
 *
 *  Everything stated here is carried elsewhere: the service lines by
 *  `/services`, the districts and campuses by `projects.json`, the handover
 *  list by the project pages that describe it happening.
 *
 *  The licences are the exception added in November 2026, and they are not
 *  typed here either: `<Credentials />` reads Technical Safety BC's public
 *  register through `lib/credentials.ts`, and drops a licence whose term has
 *  ended. The Red Seal count and the Certificate of Recognition arrived on
 *  30 November 2026 and are stated here through `lib/evidence.ts`, so both
 *  can be withdrawn in one place. The COR paragraph was pulled and restored
 *  on 7 December 2026 — pulled because WorkSafeBC's register did not return
 *  Allied, restored on Allied's instruction. `lib/evidence.ts` carries what
 *  that claim still needs behind it. WorkSafeBC registration and a founding
 *  year are still not claimed, and the meta description used to claim
 *  "since the late 1990s" with nothing behind it.
 *
 *  Years in business is the exception, and it was already on the homepage
 *  counter while this page said nothing: the January 2025 RFPQ states 25+
 *  years, so `yearsInBusiness()` carries that lower bound forward. A
 *  founding year is still not documented and is still not claimed.
 *
 *  The two counts are derived rather than typed, so adding a project or
 *  finishing one cannot leave a stale number on the page. */
export default function About() {
  const inProgress = projects.filter(project => project.status).length;
  return <div className="page-shell py-8 md:py-10">
    <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-start"><div>
    <h1 className="text-4xl md:text-5xl font-extrabold">A Burnaby mechanical contractor built on licensed trades</h1>
    <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-700">Allied Plumbing, Heating &amp; Air Conditioning has worked in Metro Vancouver buildings for more than {yearsInBusiness()} years, from 4085 2nd Avenue in Burnaby. We install, replace and maintain heating, ventilation, air conditioning, refrigeration and plumbing systems, and most of that work is in buildings that stay occupied while we are in them: schools, campuses, rental towers, strata buildings, offices and public facilities.</p>
    <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">We do two kinds of work, and each makes us better at the other. Our service and maintenance crews look after buildings on scheduled contracts, so they see how older plants actually fail. Our projects division replaces those plants, often as prime contractor, coordinating every trade on site.</p>
    <Link to="/quote" className="btn-brand mt-6">Discuss your project</Link></div><img src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_1000/v1760068156/Allied/14_urnogx.png" alt="" width={1000} height={800} className="clip-tilt rounded-2xl h-72 md:h-96 w-full object-cover" /></div>

    <TrustStrip className="mt-12" />

    {/* A reading measure is 50 to 75 characters, so the prose stays at
        max-w-3xl however wide the page is. What was wrong on a large
        display was not the measure but what sat beside it: nothing. The
        right-hand column now carries the four facts a reader of this page
        is checking for and the two ways to act on them, and it follows
        them down the page. */}
    <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] lg:gap-16">
      <div className="min-w-0">
    <section className="max-w-3xl">
      <h2 className="text-3xl font-bold">The work itself</h2>
      <p className="mt-4 leading-relaxed text-slate-700">On site the work is mechanical: boiler plant replacements, air-source heat pump conversions, rooftop chillers, classroom and gymnasium ventilation, domestic hot water plants, make-up air units, and the gas fitting, piping and controls that tie them together. We also carry out the plumbing and the preventive maintenance that keep those systems running after the project closes, so the handover records stay with the people who hold them.</p>
      <ul className="mt-6 space-y-3 text-slate-700">
        <li><Link to="/services/hvac" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Commercial HVAC</Link> — ventilation, cooling, heat pumps and rooftop equipment.</li>
        <li><Link to="/services/boilers" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Boiler plants</Link> — replacements, conversions and hydronic distribution.</li>
        <li><Link to="/services/heat-pump-conversions" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Heat pump conversions</Link> — air-source and hybrid plants in buildings that already exist.</li>
        <li><Link to="/services/commercial-plumbing" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Commercial plumbing</Link> — domestic water, drainage and hot water systems.</li>
        <li><Link to="/services/maintenance" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Preventive maintenance</Link> — scheduled programs for the plant we and others installed.</li>
        <li><Link to="/services/emergency" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Emergency service</Link> — no heat, leaks and gas problems, around the clock.</li>
        <li><Link to="/services/residential-plumbing" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Residential plumbing</Link> — houses and small multi-family buildings.</li>
      </ul>
    </section>

    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl font-bold">Where we work, and for whom</h2>
      <p className="mt-4 leading-relaxed text-slate-700">The {projects.length} project pages on this site describe work in Vancouver, Burnaby, New Westminster, Coquitlam, North and West Vancouver, Squamish and Whistler, and {inProgress} of those projects are running now.</p>
      <p className="mt-4 leading-relaxed text-slate-700">Most of it is institutional. We work in the buildings of school districts No. 39 (Vancouver), No. 40 (New Westminster), No. 43 (Coquitlam), No. 45 (West Vancouver) and No. 48 (Sea to Sky), at Capilano University and at Collingwood School. The rest is residential and rental: heating plants, domestic hot water and make-up air renewed in buildings where people are living through the work.</p>
      <p className="mt-4 leading-relaxed text-slate-700">Distance is part of the scope rather than an afterthought. A Whistler school upgrade is planned around the season, the delivery window and crew travel; a downtown Vancouver roof is planned around a street closure and a crane permit. Both of those are written up on their own pages.</p>
      <p className="mt-6"><Link to="/clients" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">See the organisations we work for</Link> or <Link to="/projects" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">read the project scopes</Link>.</p>
    </section>

    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl font-bold">Buildings that stay open while we work</h2>
      <p className="mt-4 leading-relaxed text-slate-700">Most of our projects happen in a building that cannot close for them. A school keeps teaching, a residential building keeps its tenants, a campus keeps its timetable. That decides the shape of the work: phasing agreed with the building operator, shutdowns taken at night, on weekends or inside a 2–6 AM window, temporary heat or water where a system has to come offline, and hoarding, dust control and access routes that keep a live site separate from the people using it.</p>
      <p className="mt-4 leading-relaxed text-slate-700">It also decides who has to be in the room early. Mechanical work of this kind pulls in electrical, sheet metal, structural, roofing, insulation, controls and testing-and-balancing trades, and the permits — gas, boiler, refrigeration, and the street-use and crane permits a rooftop lift needs. We coordinate those against one mechanical schedule rather than leaving the owner to reconcile several.</p>
      <p className="mt-4 leading-relaxed text-slate-700">On most institutional projects we act as prime contractor under the Workers Compensation Act. In practice that means one site-specific safety plan rather than several, daily coordination with every subtrade, and access routes kept separate from the students, residents or staff using the building. Shutdowns are booked in writing, occupants get notice before every interruption, and temporary heat or water covers any changeover that runs longer than a shift.</p>
      <p className="mt-6"><Link to="/blog/working-in-occupied-schools-and-buildings" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">How we plan work in occupied schools and buildings</Link></p>
    </section>

    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl font-bold">What the owner has at the end</h2>
      <p className="mt-4 leading-relaxed text-slate-700">A mechanical project is not finished when the equipment runs. Shop drawings, RFIs and submittals go out in the format the design team asks for; testing, adjusting and balancing and commissioning are carried out and recorded; O&amp;M manuals and as-built drawings are handed over; and the people who will operate the system are shown how it works before we leave. Where a maintenance program follows, it starts from those records rather than from a fresh survey.</p>
      <p className="mt-6"><Link to="/blog/commissioning-and-handover" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">What commissioning and handover should include</Link></p>
    </section>

    <div className="mt-12 max-w-3xl"><Credentials /></div>

    {corCertified() && <p className="mt-6 max-w-3xl leading-relaxed text-slate-700">Allied also holds a Certificate of Recognition, the safety certification British Columbia owners and public tenders ask about by name. It sits alongside the written safety programme the crews work to on site: a site-specific plan per project, an exposure control plan, and the site safety records that go with them. Those documents are sent with a submission or on request.</p>}
    {workSafeBCClearance() && <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">Allied has had continuous WorkSafeBC coverage since {new Date(workSafeBCCoveredSince()).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}, which is what the clearance letter on file states. A clearance letter itself names one prime contractor and one period and then runs out, so there is no useful version of it to publish — we send a current one with a submission or whenever you ask.</p>}
    <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">We belong to {associations().join(', ').replace(/, ([^,]*)$/, ' and $1')}. Those three are not decoration: MCABC is the trade&rsquo;s own association, BOMA is where commercial property managers organise, and CCI is the strata world. A contractor who is in the room when those groups set expectations is a contractor who already knows what your building&rsquo;s owners are being told.</p>

    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl font-bold">The people who do the work</h2>
      <p className="mt-4 leading-relaxed text-slate-700">Every Allied field technician is a journeyperson or an apprentice registered with SkilledTradesBC. Between them the crews hold {redSealTickets()} Red Seal tickets and the Technical Safety BC certificates that decide who may legally do which work — and it is those individual certificates, not the company licence, that set what a given job may be carried out by whom.</p>
      <TicketGrid />
      <p className="mt-4 text-sm leading-relaxed text-slate-600">Tickets, not people: a technician may hold three of these, and in this trade many do. Gasfitter is a Technical Safety BC certificate rather than a Red Seal trade, so the two are counted apart.</p>
      <p className="mt-4 leading-relaxed text-slate-700">We train our own trades, and most of our site supervisors started with Allied as apprentices. The qualifications held by the people who run the work are listed against each name below.</p>
      <p className="mt-6"><Link to="/careers" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Working at Allied</Link></p>
    </section>

      </div>

      <aside className="lg:sticky lg:top-28">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">At a glance</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-slate-600">In business</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">More than {yearsInBusiness()} years, from Burnaby</dd>
            </div>
            <div>
              <dt className="text-slate-600">Licensed by Technical Safety BC</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{licensedSummary() || 'See the register'}</dd>
            </div>
            <div>
              <dt className="text-slate-600">On the crews</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{redSealTickets()} Red Seal tickets, plus Gasfitter A and B</dd>
            </div>
            <div>
              <dt className="text-slate-600">Where we work</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{SERVICE_AREA_SENTENCE.replace('Serving ', '')}</dd>
            </div>
          </dl>
          <Link to="/quote" className="btn-brand mt-6 w-full justify-center">{LABEL.quote}</Link>
          <p className="mt-3 text-center text-sm text-slate-600">
            or call <a href={PHONE_HREF} className="font-semibold text-slate-900 underline underline-offset-4">{PHONE}</a>
          </p>
          <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600">
            Prequalifying us? The <Link to="/rfp" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">procurement page</Link> has the company facts, the licences and the insurance in one place.
          </p>
        </div>
      </aside>
    </div>

    <div className="mt-12"><TeamSection /></div>

    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl font-bold">Equipment we install and service</h2>
      <p className="mt-4 leading-relaxed text-slate-700">Viessmann, IBC, Lochinvar, Triangle Tube, De Dietrich, Weil-McLain, A.O. Smith, Rheem, Rinnai, Navien, Daikin, Mitsubishi, Trane and Carrier. We are not tied to one manufacturer: equipment is chosen for the building, and in practice that means service support in BC, turndown ratio, and whether the unit fits the venting the building already has.</p>
    </section>

    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-bold">Discuss your building or project</h2>
      <p className="mt-3 text-slate-700">Send the scope and the drawings, or call and describe the problem. {RESPONSE_PROMISE}</p>
      <p className="mt-3 text-slate-700">For a tender or RFP, the <Link to="/rfp" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">tender page</Link> lists what to include in the package.</p>
      <Link to="/quote" className="inline-flex min-h-11 items-center mt-5 rounded-lg bg-[var(--brand)] px-5 py-3 font-semibold text-white hover:bg-[var(--brand-hover)]">{LABEL.quote}</Link>
    </section>
  </div>;
}
