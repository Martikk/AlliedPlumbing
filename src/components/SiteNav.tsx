import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from '../lib/navigation';
import { licensedSummary } from '../lib/credentials';
import { LABEL } from '../config';
/** Section 1 of the November 2026 page-copy plan wanted the sector,
 *  incentives and procurement pages in the main navigation. They existed
 *  only in the footer, which is where a visitor looks last and a strata
 *  council or a procurement officer never looks at all.
 *
 *  The plan drew two dropdowns, Services and Sectors. Neither is built.
 *  A Services menu would duplicate `/services`, which already lists all
 *  seven with a line of description each, and a Sectors menu would have one
 *  real destination — `/strata` — beside two pages nobody has written.
 *  A menu that opens onto a single item is worse than the item.
 *
 *  Home and Careers came out to make room, as the plan has them: the brand
 *  name in the strip above already links home, and Careers is in the footer,
 *  where a job seeker looks anyway. The order is the order a buyer reads in
 *  — what we do, proof we did it, their building, what pays for it, how to
 *  put us on a bidders list — and the same list serves the mobile menu, so
 *  the site has one structure rather than one per breakpoint. */
export const NAV_LINKS = [['/services', 'Services'], ['/projects', 'Projects'], ['/strata', 'Strata'], ['/incentives', 'Incentives'], ['/rfp', 'Procurement'], ['/about', 'About'], ['/contact', 'Contact us']] as const;

export default function SiteNav() {
  const { pathname: rawPath } = useLocation();
  const pathname = rawPath.replace(/\/+$/, '') || '/';
  return <Navigation key={pathname} overlay={pathname === '/' || pathname === '/projects' || ['/services', '/quote', '/contact', '/careers'].some(route => pathname === route || pathname.startsWith(route + '/'))} />;
}
function Navigation({overlay}:{overlay:boolean}) {
  const licensed = licensedSummary();
  const [open,setOpen]=useState(false);
  const [motion,setMotion]=useState<'pointer'|'instant'>('instant');
  const toggle=useRef<HTMLButtonElement>(null);
  return <header className={`site-header ${overlay?'site-header-home':''}`} onKeyDown={event=>{if(event.key==='Escape' && open){setMotion('instant');setOpen(false);toggle.current?.focus();}}}>
    <div className="emergency-strip"><div className="page-shell py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
      <Link to="/" className="inline-flex min-h-11 items-center font-extrabold">Allied Plumbing, Heating &amp; Air Conditioning</Link>
      {/* The page-copy plan wants a credential line in this strip. It says
          only what Technical Safety BC's register says today, and renders
          nothing at all once no licence is current — see lib/credentials.ts.
          COR is confirmed as of 30 November 2026 and is stated on /about and
          /rfp, where a buyer reads credentials; it is not here because this
          strip is one line on a phone and the regulated licence is the one
          that belongs in it. WorkSafeBC registration is still unevidenced
          (Q3), and the one strip on every page is the worst place to guess. */}
      {licensed && <Link to="/about#credentials" className="hidden lg:inline hover:underline">Technical Safety BC licensed: {licensed}</Link>}
      {/* The label used to be `hidden md:inline`, so a phone showed the bare
          number and the 24/7 promise was suppressed on the one device an
          emergency caller is actually holding. A desktop visitor, who is
          mostly browsing, got the full sentence. Short form on a phone,
          full sentence from md up — the promise survives either way. */}
      <a href="tel:+16047311000" className="emergency-phone"><span className="md:hidden">24/7</span><span className="hidden md:inline">24/7 Emergency Line:</span><strong>604-731-1000</strong></a>
    </div></div>
    <div className="navigation-shell"><div className="page-shell flex items-center justify-between gap-4">
      <nav aria-label="Main navigation" className="desktop-pill hidden lg:flex">{NAV_LINKS.map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>`nav-pill-link ${isActive?'nav-pill-active':''}`}>{label}</NavLink>)}</nav>
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" className="lg:hidden min-h-11 rounded-full bg-white px-4 py-2 font-semibold shadow-sm" onClick={event=>{setMotion(event.detail>0?'pointer':'instant');setOpen(value=>!value);}}>{open?'Close':'Menu'}</button>
      <Link to="/quote" className="quote-nav">{LABEL.quote}</Link>
    </div>
    <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} inert={!open} aria-hidden={!open} data-motion={motion} className="mobile-dropdown lg:hidden">{NAV_LINKS.map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>`block rounded-lg px-4 py-3 ${isActive?'bg-slate-100 font-bold':'hover:bg-slate-50'}`}>{label}</NavLink>)}<a href="tel:+16047311000" className="block px-4 py-3 font-semibold text-[var(--brand-ink)]">Call 604-731-1000</a></nav>
    </div>
  </header>;
}
