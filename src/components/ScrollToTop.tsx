import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** A route change scrolls to the top — unless the URL carries a fragment, in
 *  which case it scrolls to that element instead.
 *
 *  Without this the router ignored the hash, and the one link on the site that
 *  promises proof — "Technical Safety BC licensed: …" in the strip above every
 *  page, pointing at /about#credentials — dropped the reader at the top of a
 *  long page to go looking for it. A procurement officer following that link
 *  is the visitor this site can least afford to lose.
 *
 *  The target only exists once the new route has rendered, so the lookup waits
 *  a frame, and falls back to the top if the id is not on the page. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const top = () => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (!hash) { top(); return; }
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
      else top();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}