import { Link, useLocation } from "../lib/navigation";
import { LABEL } from '../config';
import JsonLd from "../components/JsonLd";
import TrustStrip from "../components/TrustStrip";
import { serviceSchema, breadcrumbSchema } from "../lib/schema";
import { AR_MAX_WIDTH, cld, srcSet } from '../lib/images';

/** The service hero, cropped to the orientation it is actually shown in:
 *  1:1 for the portrait mobile box (412x437, so a square crops a sliver of
 *  width and nothing of height) and 16:9 for the wide desktop one. Both beat
 *  the 3:2 source dropped into either. */
const HERO_TALL = { ar: '1:1' } as const;
const HERO_WIDE = { ar: '16:9' } as const;

type Highlight = { label: string; value: string };
type Props = {
  title: string;
  subtitle: string;
  description: string;
  heroImg: string;
  highlights: Highlight[];
  bullets: string[];
  children?: React.ReactNode;   // ← добавили
};

export default function ServiceTemplate({
  title,
  subtitle,
  description,
  heroImg,
  highlights,
  bullets,
  children,                      // ← добавили
}: Props) {
  const { pathname } = useLocation();
  const context: Record<string, { title: string; project: string; questions: string[] }> = {
    boilers: { title: 'Ridgeview Elementary', project: 'ridgeview', questions: ['Which plant and connected systems are involved?', 'What service records and equipment details are available?', 'Are there known heating shutdown restrictions?'] },
    'heat-pump-conversions': { title: 'Herbert Spencer Elementary', project: 'herbert-spencer-ashp', questions: ['What supply temperature does the existing heating system run?', 'What is the electrical service size, and is a photo of the nameplate available?', 'Is there an emissions target or an incentive programme driving the date?'] },
    hvac: { title: 'Leigh Elementary', project: 'leigh', questions: ['Which rooms and ventilation equipment are affected?', 'What access windows are available?', 'Who coordinates controls and supporting trades?'] },
    'commercial-plumbing': { title: '1755 Haro Street', project: 'haro', questions: ['Which building services and occupied areas are affected?', 'Are existing drawings available?', 'Who can coordinate access and occupant notices?'] },
    'residential-plumbing': { title: '1755 Haro Street', project: 'haro', questions: ['Is this an individual home or a shared building system?', 'Where is the issue occurring?', 'What equipment information can you safely provide?'] },
    maintenance: { title: 'Leigh Elementary', project: 'leigh', questions: ['What equipment is included in the enquiry?', 'Are previous maintenance records available?', 'Who manages access and follow-up recommendations?'] },
    emergency: { title: '1755 Haro Street', project: 'haro', questions: ['What is the building location?', 'Which service is affected?', 'Who is the on-site contact? For urgent assistance, call rather than wait for a form reply.'] },
  };
  const path = pathname.replace(/\/+$/, '');
  const key = path.split('/').pop() || '';
  const requestContext = context[key];
  return (
    <div className="bg-white text-slate-900">
      {/* Audit A-05 — structured data per template. Invisible to the page. */}
      <JsonLd
        data={serviceSchema({
          path,
          name: title,
          description,
          serviceType: subtitle.replace(/^\d+\s*\/\s*/, ''),
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Services', path: '/services' },
          { name: title, path },
        ])}
      />

      {/* ==== HERO ==== */}
      <section className="page-photo-hero relative overflow-hidden">
        {/* The one hero on the site whose box changes orientation: `h-[44vh]`
            is 412x437 on the emulated phone — taller than it is wide — while
            `md:h-[58vh]` across a desktop window is nearly 3:1. The sources
            are landscape 1536x1024 or square 1024x1024, so `c_limit` cropped
            most of their width away on mobile, and a width-based `sizes`
            cannot fix that: the
            mobile box is limited by HEIGHT, so asking for a 768px-wide 3:2
            image would arrive 512px tall for a slot needing 765 and look
            soft. Two crops behind one `<picture>` is what that asks for. The
            `> picture > img` arm of the height rule in index.css is here for
            the same reason. */}
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={srcSet(heroImg, AR_MAX_WIDTH, HERO_WIDE)}
            sizes="100vw"
          />
          <img
            src={cld(heroImg, 768, HERO_TALL)}
            srcSet={srcSet(heroImg, AR_MAX_WIDTH, HERO_TALL)}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-[44vh] md:h-[58vh] w-full object-cover"
          />
        </picture>
        <div className="hero-scrim absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="relative page-shell pt-28 md:pt-36 pb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 text-white px-3 py-1 text-xs ring-1 ring-white/25 backdrop-blur">
            {subtitle}
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-white/90">{description}</p>
        </div>
      </section>

      <TrustStrip className="page-shell mt-10 md:mt-12" />

      {/* ==== OVERVIEW ==== */}
      <section className="page-shell py-12 md:py-16">
        {/* Every service page passes an empty `highlights`, which left the right half
            of this grid blank and the bullets squeezed into the left. There is
            no verified number to put in those cards — years, crew size and
            response time are all open questions — so the row collapses
            instead of standing empty. */}
        <div className={highlights.length > 0 ? 'grid md:grid-cols-2 gap-10 md:gap-16 items-start' : 'max-w-3xl'}>
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3">
              What We Deliver
            </h2>
            <ul className="space-y-2 text-slate-700">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <svg
                    className="h-5 w-5 text-[var(--brand)] mt-[2px]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M7.5 13.5 3.8 9.8l1.4-1.4 2.3 2.3 6.3-6.3 1.4 1.4-7.7 7.7Z" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {highlights.length > 0 && <div className="grid grid-cols-2 gap-5">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-slate-200 p-5 text-center bg-slate-50 hover:bg-slate-100 transition"
              >
                <div className="text-2xl md:text-3xl font-extrabold text-[var(--ink)]">
                  {h.value}
                </div>
                <div className="text-sm md:text-base text-slate-700">
                  {h.label}
                </div>
              </div>
            ))}
          </div>}
        </div>
      </section>

      {children}

      <section className="page-shell pb-12"><div className="border-t border-slate-200 pt-8 max-w-3xl"><h2 className="text-2xl md:text-3xl font-bold">What helps us review your request?</h2><p className="mt-4 text-slate-700 leading-relaxed">Include your building address, the equipment or areas involved, a description of the issue or planned work, and any known access restrictions. If you have equipment details, drawings or photographs, tell us what is available. We can then discuss the information needed for a site review and the next steps for your scope.</p>{requestContext && <><ul className="mt-5 list-disc pl-5 space-y-2 text-slate-700">{requestContext.questions.map(question => <li key={question}>{question}</li>)}</ul><p className="mt-5 text-sm text-slate-600">Related project scope: <Link to={`/projects/${requestContext.project}`} className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">{requestContext.title}</Link>. Scope requirements vary by building.</p></>}</div></section>
      {/* ==== CTA ==== */}
      <section className="page-shell pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-6 md:p-10">
          <h3 className="text-2xl md:text-4xl font-extrabold">Need help today?</h3>
          <p className="mt-2 text-white/80 max-w-prose">
            Request a service visit or discuss a project with our team. For urgent assistance, call.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-lg bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:bg-slate-200"
            >
              {LABEL.quote}
            </Link>
            <a
              href="tel:+16047311000" data-cta-location="page"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 font-semibold backdrop-blur hover:bg-white/20"
            >
              Call 604-731-1000
            </a>
          </div>
        </div>
      </section>

    </div>
  );
  }