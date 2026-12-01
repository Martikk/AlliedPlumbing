import { Link } from '../lib/navigation';
import { openCookieSettings } from './AnalyticsConsent';
import { EMAIL_INFO, SERVICE_AREA_SENTENCE } from '../config';

export default function Footer() {
  return <footer className="site-footer bg-[#f3f7fb] text-slate-700 mt-12">
    <div className="page-shell py-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <Link to="/" className="font-extrabold text-xl text-slate-900">Allied Plumbing, Heating &amp; Air Conditioning</Link>
          <p className="mt-3">4085 2nd Avenue, Burnaby, BC V5C 3X1</p><p className="mt-2">{SERVICE_AREA_SENTENCE}</p><a href={`mailto:${EMAIL_INFO}`} className="inline-flex min-h-11 items-center mt-2 underline underline-offset-4">{EMAIL_INFO}</a><br />
          <a href="tel:+16047311000" className="inline-flex min-h-11 items-center mt-2 font-semibold underline underline-offset-4">604-731-1000</a>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <Link to="/about" className="inline-flex min-h-11 items-center hover:underline">About</Link>
          <Link to="/services" className="inline-flex min-h-11 items-center hover:underline">Services</Link>
          <Link to="/projects" className="inline-flex min-h-11 items-center hover:underline">Projects</Link>
          {/* Clients had one inbound link and /rfp had none — not even from a
              menu — so the tender page was reachable only from the sitemap. */}
          <Link to="/clients" className="inline-flex min-h-11 items-center hover:underline">Clients</Link>
          <Link to="/strata" className="inline-flex min-h-11 items-center hover:underline">Strata</Link>
          <Link to="/incentives" className="inline-flex min-h-11 items-center hover:underline">Incentives</Link>
          <Link to="/rfp" className="inline-flex min-h-11 items-center hover:underline">Procurement</Link>
          <Link to="/blog" className="inline-flex min-h-11 items-center hover:underline">Articles</Link><Link to="/careers" className="inline-flex min-h-11 items-center hover:underline">Careers</Link><Link to="/team" className="inline-flex min-h-11 items-center hover:underline">Team</Link><Link to="/contact" className="inline-flex min-h-11 items-center hover:underline">Contact</Link>
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:underline">Privacy</Link>
          {/* The only entry point to the analytics choice now that the
              floating pill is gone, so it shows at every width. */}
          <button type="button" onClick={openCookieSettings} className="inline-flex min-h-11 items-center hover:underline">Cookie settings</button>
        </nav>
      </div>
      <p className="mt-8 border-t border-slate-200 pt-4 text-sm">© {new Date().getFullYear()} Allied Plumbing. All rights reserved.</p>
    </div>
  </footer>;
}
