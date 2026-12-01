import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  analyticsConfigured,
  readAnalyticsConsent,
  setAnalyticsConsent,
  trackAnalyticsPage,
} from '../lib/analytics-consent';

/** The consent banner shows until a choice is stored. After that, nothing:
 *  the way back in is the footer's "Cookie settings" link, which dispatches
 *  OPEN_EVENT, at every width.
 *
 *  There used to be a floating "Analytics preferences" pill, hidden on phones
 *  because it covered the quote form's radio buttons and swallowed taps meant
 *  for them. On desktop it stayed, and it was the only element on the entire
 *  site pinned to the viewport — it overlapped body copy and footer links, and
 *  it followed the reader down a 19,000px page while the emergency phone
 *  number, which this business actually wants tapped, scrolled away at 160px.
 *  A cookie control is not the thing that deserves to be permanently on
 *  screen, so now nothing is. */

export const OPEN_EVENT = 'allied:cookie-settings';

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export default function AnalyticsConsent() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<'granted' | 'denied' | null>(null);
  const [settings, setSettings] = useState(false);

  useEffect(() => {
    const saved = readAnalyticsConsent();
    setConsent(saved);
    if (saved) setAnalyticsConsent(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    const open = () => setSettings(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (ready && consent === 'granted') trackAnalyticsPage(pathname);
  }, [pathname, consent, ready]);

  if (!ready || !analyticsConfigured()) return null;

  function choose(value: 'granted' | 'denied') {
    setAnalyticsConsent(value);
    setConsent(value);
    setSettings(false);
  }

  // Once a choice is stored there is nothing to show. The floating pill that
  // used to live here was the only element on the whole site pinned to the
  // viewport — it followed the reader down 19,000px of homepage while the
  // phone number did not, and it sat on top of body text and footer links.
  // The footer link is the control now, at every width.
  if (consent && !settings) return null;

  return (
    <aside
      aria-label="Analytics preferences"
      className="analytics-notice fixed inset-x-3 z-50 mx-auto max-w-3xl rounded-xl border border-slate-300 bg-white p-5 shadow-lg"
    >
      <h2 className="font-bold">Optional website analytics</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        Allow Google Analytics to help us understand page visits and completed enquiries? Form
        contents and resume links are not included. You can change your choice later.{' '}
        <a href="/privacy/" className="underline">
          Privacy notice
        </a>
      </p>
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="min-h-11 rounded-lg border border-slate-400 px-4 py-2 font-semibold"
        >
          Keep analytics off
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="min-h-11 rounded-lg bg-slate-900 text-white px-4 py-2 font-semibold"
        >
          Allow analytics
        </button>
      </div>
    </aside>
  );
}
