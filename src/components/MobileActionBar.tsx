import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from '../lib/navigation';
import { LABEL, PHONE_HREF } from '../config';
import { trackEvent } from '../lib/analytics';

/** Sticky call / quote bar, phones only (hidden from md up).
 *
 * The 24/7 number lives in the red strip at the top of the page and scrolls
 * away after ~160 px. On a phone that left no way to call without scrolling
 * back up. This bar keeps both actions in the thumb zone.
 *
 * It hides while a `[data-cta-anchor]` element (hero buttons, enquiry form)
 * is on screen so it never duplicates a visible button or covers the form.
 * Styled to match the hero buttons rather than the rolled-back redesign. */

const ANCHOR = '[data-cta-anchor]';

export default function MobileActionBar() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const anchors = Array.from(document.querySelectorAll(ANCHOR));
    if (!anchors.length) {
      setHidden(false);
      return;
    }
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setHidden(onScreen.size > 0);
      },
      { threshold: 0.1 },
    );
    anchors.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      role="group"
      aria-label="Contact Allied"
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={`mobile-action-bar md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-neutral-200 bg-white/95 px-3 pt-2 backdrop-blur transition-transform duration-200 motion-reduce:transition-none ${hidden ? 'translate-y-full' : 'translate-y-0'}`}
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
    >
      <a
        href={PHONE_HREF}
        data-cta-location="mobile_bar"
        className="inline-flex min-h-12 items-center justify-center rounded-lg border border-neutral-300 bg-white px-3 font-semibold text-neutral-900"
      >
        {LABEL.callShort}
      </a>
      <Link
        to="/quote"
        onClick={() => trackEvent('click_quote', { location: 'mobile_bar' })}
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-red-700 px-3 font-semibold text-white"
      >
        {LABEL.quote}
      </Link>
    </div>
  );
}
