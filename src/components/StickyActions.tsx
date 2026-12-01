import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from '../lib/navigation';
import { PhoneIcon } from './ui/Button';
import { NAV_LINKS } from './SiteNav';
import { BRAND_NAME, LABEL, PHONE, PHONE_HREF } from '../config';
import { trackEvent } from '../lib/analytics';

/** Critique finding 1 (P0) — the only element on this site pinned to the
 *  viewport used to be the cookie button.
 *
 *  `.site-header` is `position: relative` and the navigation pill inside it is
 *  absolutely positioned over the hero, which is the look Allied asked to keep
 *  (see the revert in 518a1ee). So this does not make that header sticky — it
 *  adds a second, condensed bar that appears only once the real header has
 *  scrolled out of view. At scroll 0 the page is exactly as it was.
 *
 *  Why it matters here more than on most sites: `/services` addresses "a
 *  no-heat call at two in the morning", `/quote` says "For an emergency, call
 *  604-731-1000 rather than filling this in", and the homepage is 18,954 px
 *  tall on a phone. A reader 14,000 px down had no way to act on either
 *  instruction without scrolling back to the top.
 *
 *  Desktop gets a condensed top bar, because that is where the pill was.
 *  Phones get a bottom bar instead: the thumb is at the bottom of the screen,
 *  and a top bar costs 56 px of a viewport that is already short.
 *
 *  The bottom bar inverts Button's default — the call is the filled action and
 *  the quote is the outline — because this bar exists for the person standing
 *  in a flooding mechanical room, not for the person comparing contractors. */
export default function StickyActions() {
  const { pathname } = useLocation();
  const [past, setPast] = useState(false);
  const [editing, setEditing] = useState(false);

  /* SiteNav remounts on every route change (`key={pathname}`), so the element
     observed here is a different one on each page and the observer has to be
     rebuilt. An IntersectionObserver rather than a scroll listener: no work on
     the main thread between the two states. */
  useEffect(() => {
    setPast(false);
    const header = document.querySelector('.site-header');
    if (!header) return;
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, [pathname]);

  /* A bar pinned to the bottom of a phone screen lands exactly where the
     on-screen keyboard pushes the field being typed into — which is how the
     cookie pill came to sit on the quote form's radio buttons. Retract while
     any field has focus; the enquiry form is the one place on the site where
     covering 68 px of the bottom edge would do real damage. */
  useEffect(() => {
    const inField = (node: EventTarget | null) =>
      node instanceof Element && Boolean(node.closest('input, textarea, select'));
    const focusIn = (event: FocusEvent) => inField(event.target) && setEditing(true);
    const focusOut = (event: FocusEvent) => inField(event.target) && setEditing(false);
    document.addEventListener('focusin', focusIn);
    document.addEventListener('focusout', focusOut);
    return () => {
      document.removeEventListener('focusin', focusIn);
      document.removeEventListener('focusout', focusOut);
    };
  }, []);

  const bottom = past && !editing;

  return (
    <>
      <div className="sticky-top" data-visible={past} inert={!past} aria-hidden={!past}>
        <div className="page-shell sticky-top-row">
          {/* "Allied" is the name the site's own prose uses throughout
              ("Allied did the layout in-house"), and the full legal name does
              not fit a 56 px bar beside seven links. The accessible name
              carries it in full, and contains the visible word (WCAG 2.5.3). */}
          <Link to="/" className="sticky-home" aria-label={BRAND_NAME}>
            Allied
          </Link>
          <nav aria-label="Site navigation, condensed" className="sticky-nav">
            {NAV_LINKS.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `sticky-nav-link ${isActive ? 'sticky-nav-active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <a href={PHONE_HREF} data-cta-location="sticky_header" className="sticky-phone">
            <PhoneIcon />
            {PHONE}
          </a>
          <Link
            to="/quote"
            className="sticky-quote"
            onClick={() => trackEvent('click_quote', { location: 'sticky_header' })}
          >
            {LABEL.quote}
          </Link>
        </div>
      </div>

      <div
        className="sticky-bottom"
        data-visible={bottom}
        inert={!bottom}
        aria-hidden={!bottom}
        role="group"
        aria-label="Contact Allied"
      >
        <a href={PHONE_HREF} data-cta-location="mobile_bar" className="sticky-call">
          <PhoneIcon />
          {LABEL.callShort}
        </a>
        <Link
          to="/quote"
          className="sticky-price"
          onClick={() => trackEvent('click_quote', { location: 'mobile_bar' })}
        >
          {LABEL.quote}
        </Link>
      </div>
    </>
  );
}
