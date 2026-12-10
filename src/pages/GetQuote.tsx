import { useEffect, useRef, useState } from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { LABEL, PHONE, PHONE_HREF } from '../config';
import { AR_MAX_WIDTH, cld, srcSet } from '../lib/images';

/** The four brand logos on this page.
 *
 *  Audit B-08 — `unsized-images` and `uses-responsive-images` both flagged
 *  them. All four were hand-written Cloudinary URLs at `w_1200` with no
 *  `width` or `height`, rendered into a 24 px row and a 40 px slot: 73 KB
 *  downloaded for 96 px of logo, and four boxes the browser could not reserve
 *  space for until the bytes arrived, which is a layout shift on the page a
 *  visitor is trying to type into.
 *
 *  Hand-written Cloudinary URLs in a component are banned by `lib/images`, so
 *  the width comes off its ladder through `cld()` — 320 is the smallest rung
 *  and still covers a 24 px logo at the highest device pixel ratio Lighthouse
 *  emulates. The intrinsic dimensions are the same ones `LogoMarquee` carries;
 *  with only the height set in CSS they give the browser the aspect ratio
 *  before the image loads, which is what reserves the space. */
const LOGOS = {
  rinnai: { src: 'https://res.cloudinary.com/dzytbkc5l/image/upload/v1760074745/Allied/Rinnai_Logo_Red_uqwftm.png', width: 360, height: 137, alt: 'Rinnai' },
  daikin: { src: 'https://res.cloudinary.com/dzytbkc5l/image/upload/v1760075323/Allied/download_y9tiqd.png', width: 360, height: 99, alt: 'Daikin' },
  ibc: { src: 'https://res.cloudinary.com/dzytbkc5l/image/upload/v1760074743/Allied/IBC-Logo-for-Gallery_hsklz0.webp', width: 360, height: 246, alt: 'IBC' },
} as const;

/** The hero: `h-64 md:h-80 w-full` under `object-cover` is 412x300 on the
 *  viewport Lighthouse emulates, and 4:3 is the nearest ratio the ladder
 *  offers — within three per cent, against the 1:1 the source actually is. */
const HERO =
  'https://res.cloudinary.com/dzytbkc5l/image/upload/v1760068155/Allied/10_kubptf.png';
const HERO_CROP = { ar: '4:3' } as const;

function BrandLogo({ logo, className }: { logo: (typeof LOGOS)[keyof typeof LOGOS]; className: string }) {
  return (
    <img
      src={cld(logo.src, 320)}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

/** The quote page in its original layout — photographic hero, the form card
 *  on the left, the sticky trust / contact / map column on the right.
 *
 *  What changed is inside the card: the cross-origin Apps Script iframe (and
 *  the duplicate Formspree form behind it) are replaced by the one native
 *  EnquiryForm (audit H-01). It branches by enquiry type, validates in the
 *  page, prefills from ?type= and ?service=, and fires `generate_lead`.
 *
 *  H-04: "Fast, transparent pricing from certified technicians" is gone —
 *  no certification is named on this page, so the claim could not be backed. */
export default function GetQuote() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="page-photo-hero relative overflow-hidden">
        <div className="absolute inset-0">
          {/* This page's LCP element, and it was the single worst image on the
              baseline URLs: a 1024x1024 square delivered whole by `c_limit`
              into a 412x300 box, 65 KB of the 102 KB cropped off by CSS. There
              is no preload tag to keep in step for /quote/ — `lib/lcp-preload`
              covers only the three data-driven heroes — so `fetchpriority`
              here is the whole of its head start. */}
          <img
            src={cld(HERO, 768, HERO_CROP)}
            srcSet={srcSet(HERO, AR_MAX_WIDTH, HERO_CROP)}
            sizes="100vw"
            alt=""
            width={1200}
            height={900}
            fetchPriority="high"
            className="h-64 md:h-80 w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
        <div className="relative page-shell h-64 md:h-80 flex items-end pb-6">
          <div>
            <h1 className="text-white text-4xl md:text-5xl font-extrabold drop-shadow">
              Tell us about your building
            </h1>
            <p className="text-white/90 mt-2 max-w-2xl">
              Send the scope, the drawings, or photographs of the mechanical room. We reply within
              one business day — and for no-heat, leaks or gas issues, call{' '}
              <a href={PHONE_HREF} data-cta-location="hero" className="underline underline-offset-2">
                {PHONE}
              </a>{' '}
              any hour.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="page-shell py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200/70 bg-white p-5 md:p-6 shadow-sm">
            <FormHeader />
            <EnquiryForm defaultType="quote" title="Your enquiry" titleHidden chrome={false} className="mt-4" />
          </div>

          {/* Sticky trust / contact column */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-8 space-y-6">
              <TrustCard />
              <ContactCard />
              <SmallMap />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

/* ---------- UI pieces ---------- */
function FormHeader() {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <span className="inline-block text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
          {LABEL.quote}
        </span>
        <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-slate-900">
          What to include
        </h2>
        <p className="text-slate-600 mt-1">
          The more specific the description, the faster we can price it: what is happening, where the equipment sits, and any access or scheduling restrictions. For an emergency, call 604-731-1000 rather than filling this in.
        </p>
      </div>
      <BrandLogo logo={LOGOS.ibc} className="h-10 w-auto opacity-80 hidden sm:block" />
    </div>
  );
}

function TrustCard() {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">Why Allied</h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-700">
        <li className="flex items-start gap-2">
          <Check /> Site-specific safety planning
        </li>
        <li className="flex items-start gap-2">
          <Check /> School mechanical project experience
        </li>
        <li className="flex items-start gap-2">
          <Check /> Project-specific warranty terms
        </li>
        <li className="flex items-start gap-2">
          <Check /> Boiler, plumbing and HVAC/R experience
        </li>
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <BrandLogo logo={LOGOS.rinnai} className="h-6 w-auto object-contain opacity-70" />
        <BrandLogo logo={LOGOS.daikin} className="h-6 w-auto object-contain opacity-70" />
        <BrandLogo logo={LOGOS.ibc} className="h-6 w-auto object-contain opacity-70" />
      </div>
    </div>
  );
}

function ContactCard() {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">Talk to a human</h3>
      <p className="text-sm text-slate-600 mt-1">
        Dispatch line operates 24/7 for emergencies.
      </p>
      <div className="mt-4 space-y-2">
        <a href="tel:+16047311000" data-cta-location="page" className="btn-secondary block text-center">
          Call 604-731-1000
        </a>
        <a href="mailto:quote@allied-plumbing.ca" className="btn-tertiary block text-center">
          quote@allied-plumbing.ca
        </a>
      </div>
      <div className="mt-4 text-xs text-slate-500">
        Address: 4085 2nd Ave, Burnaby, BC V5C 3X1
      </div>
    </div>
  );
}

/** Audit B-06 §3 — the map used to pull ~187 KB of Google Maps JavaScript on
 *  first paint, which made it the heaviest thing on the page after the hero.
 *  `loading="lazy"` alone did not stop it: Chrome's threshold is generous and
 *  this sits in a sticky column.
 *
 *  So the iframe mounts only once its container comes within 400 px of the
 *  viewport. Nothing about the look or the behaviour changes — scroll to it
 *  and the map is there — it simply stops competing with the LCP image. */
function SmallMap() {
  const container = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '400px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={container}
      className="rounded-2xl overflow-hidden border border-slate-200/70 shadow-sm bg-slate-100"
    >
      {near ? (
        <iframe
          title="Allied Plumbing map"
          src="https://www.google.com/maps?q=4085%202nd%20Ave%20Burnaby%20BC&output=embed"
          className="w-full h-56"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="h-56 grid place-items-center text-sm text-slate-600">
          4085 2nd Avenue, Burnaby
        </div>
      )}
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 text-slate-900" fill="currentColor" aria-hidden>
      <path d="M7.5 13.5 3.8 9.8l1.4-1.4 2.3 2.3 6.3-6.3 1.4 1.4-7.7 7.7Z" />
    </svg>
  );
}
