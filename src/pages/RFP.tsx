import { Link } from '../lib/navigation';
import Credentials from '../components/Credentials';
import { associations, bondingNote, boilerPlantsReplaced, corCertified, documentsCurrentFor, insuranceCGL, municipalLicences, tickets, workSafeBCClearance, workSafeBCCoveredSince } from '../lib/evidence';
import { licensedSummary } from '../lib/credentials';
import { ADDRESS, EMAIL_QUOTE, ESTIMATING, LEGAL_NAME, PHONE, PHONE_HREF, yearsInBusiness } from '../config';

/** The page an institutional buyer lands on when they already know the name.
 *
 *  Nothing linked here until the footer did, and at 92 words it could not do
 *  the job it exists for. The case-study links are the evidence, so they are
 *  the point of the page rather than decoration at the bottom of it.
 *
 *  Section 7b of the November 2026 page-copy plan turns it into the
 *  prequalification page: someone building a bidders list wants the company
 *  facts, the licences and the references policy in one place, and if they
 *  are not here that person emails for them or picks somebody else. The
 *  licences arrived in November from Technical Safety BC's register, so
 *  `<Credentials />` carries them here and on /about from one source.
 *
 *  Most of the plan's "company facts" table is still bracketed and therefore
 *  absent: employee and trade-staff counts, typical project value range,
 *  on-site response time (Q6), standard warranty term, WorkSafeBC clearance,
 *  COR, the insurance limit (Q3 — the certificate on file expired in
 *  December 2025), and the prequalification pack PDF, which does not exist
 *  yet. What is here is what can be checked today. */
export default function RFP() {
  return <div className="page-shell prequal-pack py-12 md:py-16">
    {/* Two pages on the site used a narrower container than the other
        sixty-two, which is the inconsistency a wide display shows up. This
        one takes the shell, keeps the prose at a reading measure, and puts
        the two things a procurement reader wants within reach beside it. */}
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] lg:gap-16">
    <section className="min-w-0">
    <h1 className="text-4xl md:text-5xl font-extrabold">For procurement teams and consultants</h1>
    <p className="mt-6 text-lg leading-relaxed text-slate-700">If you are prequalifying mechanical contractors, building a bidders list or checking a bid, this page holds what that normally takes an email to get. Send us the scope, the drawings, the site constraints and the closing date, and our estimating team will review the project. We work on school, institutional, strata and commercial mechanical work across Metro Vancouver and the Sea to Sky corridor.</p>
    <p className="mt-4 text-slate-700 leading-relaxed">Anything not published here — insurance certificate, WorkSafeBC clearance letter, safety programme, municipal business licences, organisation chart, references — is sent with a submission or on request. Ask <a href={`mailto:${EMAIL_QUOTE}`} className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">{EMAIL_QUOTE}</a> or call {PHONE}.</p>
    <p className="mt-4 text-slate-700 leading-relaxed">This page prints as a prequalification pack. There is no separate PDF on purpose: a PDF is a copy of these facts that starts going out of date the day it is made, and this page is generated from the licence register and our own figures on every build — a licence that lapses disappears from the printed pack too. Print it, attach it, and ask us for the certificates to go with it.</p>

    <h2 className="mt-12 text-2xl font-bold">Company facts</h2>
    <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
      {[
        ['Legal name', LEGAL_NAME],
        ['Head office', `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`],
        ['Years in business', `More than ${yearsInBusiness()}`],
        ['Work we self-perform', 'Plumbing, heating, gas fitting and hydronic piping. Sheet metal, electrical, controls, insulation, roofing and testing-and-balancing are subcontracted and coordinated against one mechanical schedule.'],
        ['Sectors', 'Public school districts, post-secondary campuses, independent schools, public-safety facilities, strata and rental housing, commercial buildings.'],
        ['Area served', 'Metro Vancouver, the North Shore and the Sea to Sky corridor.'],
        ['Trade certificates', `${tickets().map(ticket => `${ticket.name} × ${ticket.count}`).join('; ')}. These are tickets held across the crews rather than a head count — one technician may hold several. Apprentices are registered with SkilledTradesBC.`],
        ['Insurance', `Commercial general liability of $${(insuranceCGL() / 1000000).toFixed(0)},000,000 per occurrence, current for ${documentsCurrentFor()}. The certificate is sent with a submission or on request.`],
        ['Bonding', `${bondingNote()} A surety letter stating the limits is current for ${documentsCurrentFor()} and is sent with a submission or on request.`],
        ['Safety', `${corCertified() ? 'Certificate of Recognition (COR) certified. ' : ''}Prime contractor under the Workers Compensation Act on institutional sites, with a site-specific safety plan per project.${workSafeBCClearance() ? ` Registered with WorkSafeBC, with continuous coverage since ${new Date(workSafeBCCoveredSince()).toLocaleDateString('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' })}. A clearance letter names a prime contractor and a period, so we send a current one with a submission rather than publishing one here.` : ''} The safety programme, the exposure control plan and site safety records are sent with a submission or on request.`],
        ['Municipal licences', `${municipalLicences().join('; ')}. All current for ${documentsCurrentFor()}.`],
        ['Industry membership', `${associations().join('; ')}.`],
        ['Estimating contact', `${ESTIMATING.name}, ${ESTIMATING.role} — ${ESTIMATING.email}. A bidders list wants a person rather than a shared inbox; the general address below reaches the same desk.`],
        ['Plant replacement volume', `About ${boilerPlantsReplaced()} boiler plants in the last ten years, at a rate of one every two months.`],
      ].map(([label, value]) => <div key={label} className="grid sm:grid-cols-[200px_1fr] gap-x-6 gap-y-1 py-4">
        <dt className="font-semibold">{label}</dt>
        <dd className="text-slate-700 leading-relaxed">{value}</dd>
      </div>)}
    </dl>

    <div className="mt-12"><Credentials /></div>

    <h2 className="mt-12 text-2xl font-bold">References</h2>
    <p className="mt-4 text-slate-700 leading-relaxed">Reference contacts at school districts, campuses and property owners are provided with each submission, with their permission. We do not publish them here, and we do not give a facilities manager&rsquo;s phone number to anyone who asks for it on a web form — which is the same reason you can rely on us not publishing yours.</p>

    <h2 className="mt-12 text-2xl font-bold">What helps us price your tender accurately</h2>
    <p className="mt-4 text-slate-700 leading-relaxed">A complete package lets us price the work rather than the uncertainty around it. The items below are the ones that most often decide whether a mechanical bid can be firm.</p>
    <ul className="mt-4 list-disc pl-5 space-y-3 text-slate-700">
      <li>Drawings and specifications, including the mechanical, electrical and structural sheets that the mechanical scope depends on.</li>
      <li>The closing date, the site meeting date, and how addenda will be issued.</li>
      <li>Building access: the hours work may happen, which spaces may be taken out of service, and who confirms a shutdown.</li>
      <li>Existing equipment and services that stay in use, with any records or previous assessments you hold, even incomplete ones.</li>
      <li>Known constraints — occupied spaces, limited electrical service, street access for a crane, hazardous materials surveys.</li>
      <li>Documentation and turnover requirements, including commissioning, O&amp;M format and training expectations.</li>
    </ul>

    <h2 className="mt-12 text-2xl font-bold">What we deliver alongside the installation</h2>
    <ul className="mt-4 list-disc pl-5 space-y-3 text-slate-700">
      <li>Coordination of electrical, sheet metal, structural, roofing, insulation and controls subtrades against one mechanical schedule.</li>
      <li>Phased work in occupied schools and buildings, including night and weekend shutdowns planned with the building operator.</li>
      <li>Permits and inspections, including gas, boiler and refrigeration permits, and the street-use and crane permitting a rooftop lift needs.</li>
      <li>Shop drawings, RFIs and submittals in the format the design team asks for, assembled as complete packages.</li>
      <li>Testing, adjusting and balancing, commissioning support, O&amp;M manuals, as-built records and an owner demonstration at handover.</li>
    </ul>

    <h2 className="mt-12 text-2xl font-bold">Similar projects</h2>
    <p className="mt-4 text-slate-700 leading-relaxed">Each page below describes the scope, the coordination it needed and the problems that came up on the way.</p>
    <ul className="mt-4 list-disc pl-5 space-y-3 text-slate-700">
      <li><Link to="/projects/crosstown" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Crosstown Elementary</Link> — a rooftop chiller and new mechanical room in an occupied downtown school, with City permits for two Sunday crane lifts.</li>
      <li><Link to="/projects/herbert-spencer-ashp" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Herbert Spencer Elementary</Link> — a gas heating plant converted to air-source heat pumps, with the boilers kept as backup.</li>
      <li><Link to="/projects/capilano-birch" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Capilano University, Birch Building</Link> — two chillers replaced around the academic calendar, on 2–6 AM campus shutdowns.</li>
      <li><Link to="/projects/glenayre" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">École Glenayre Elementary</Link> — a boiler plant and building-wide controls designed around a single-phase supply.</li>
      <li><Link to="/projects/myrtle-philip" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">Myrtle Philip Community School</Link> — a Whistler upgrade planned around travel, deliveries and a short season.</li>
      <li><Link to="/projects/jervis" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">945 Jervis Street</Link> — heating, domestic hot water and make-up air renewed with residents at home.</li>
    </ul>
    <p className="mt-6 text-slate-700 leading-relaxed">The <Link to="/clients" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">clients page</Link> lists the organisations whose buildings we work in, and <Link to="/projects" className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">all project pages</Link> are open to read. Submission deadlines, warranty terms, maintenance visits and response requirements are confirmed against the project contract and scope rather than stated here.</p>

    <h2 className="mt-12 text-2xl font-bold">Where we watch for bids</h2>
    <p className="mt-4 text-slate-700 leading-relaxed">BC Bid, bidsandtenders, Bonfire and CanadaBuys. If your organisation posts somewhere else, or keeps an invited bidders list, tell us and we will register — email <a href={`mailto:${EMAIL_QUOTE}`} className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">{EMAIL_QUOTE}</a> or call {PHONE} and ask for estimating. An invitation that arrives after the site meeting is an invitation we usually cannot price properly, so earlier is better for both of us.</p>

    <Link to="/quote?type=tender" className="inline-flex min-h-11 items-center mt-10 rounded-lg bg-[var(--brand)] px-5 py-3 font-semibold text-white hover:bg-[var(--brand-hover)]">Send a tender or project enquiry</Link>
    <a href="tel:+16047311000" className="inline-block mt-8 ml-5 font-semibold text-[var(--brand-ink)] underline underline-offset-4">604-731-1000</a>
  </section>

    <aside className="lg:sticky lg:top-28">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">Send us a package</h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">Drawings, the specification, the closing date and the site constraints. We confirm receipt and tell you whether we are bidding.</p>
        <a href={`mailto:${EMAIL_QUOTE}`} className="btn-brand mt-5 w-full justify-center">Email the estimating team</a>
        <p className="mt-3 text-center text-sm text-slate-600">
          or call <a href={PHONE_HREF} className="font-semibold text-slate-900 underline underline-offset-4">{PHONE}</a>
        </p>
        <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
          <div><dt className="text-slate-600">Legal name</dt><dd className="mt-0.5 font-semibold text-slate-900">{LEGAL_NAME}</dd></div>
          <div><dt className="text-slate-600">Head office</dt><dd className="mt-0.5 font-semibold text-slate-900">{ADDRESS.street}, {ADDRESS.locality}, {ADDRESS.region} {ADDRESS.postalCode}</dd></div>
          <div><dt className="text-slate-600">Technical Safety BC</dt><dd className="mt-0.5 font-semibold text-slate-900">Licensed: {licensedSummary() || 'see the register'}</dd></div>
        </dl>
      </div>
    </aside>
    </div>
  </div>;
}
