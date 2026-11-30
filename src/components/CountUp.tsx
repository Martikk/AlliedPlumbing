import { useEffect, useRef, useState } from 'react';

/** A figure that counts up to itself once, the first time it is scrolled to.
 *
 *  Why this is allowed to animate at all: the trust strip is seen once a
 *  visit, not a hundred times a day, and the numbers are the one thing on it
 *  a reader should leave with. Counting draws the eye to them. That is the
 *  whole justification, and it is why the movement is short and stops.
 *
 *  Five decisions worth keeping:
 *
 *  1. **The final value is in the HTML.** The component renders the real
 *     figure on the server and on the first client render, and only replaces
 *     it once the observer has fired. These are credential figures — licences,
 *     districts, tickets — and a reader with JavaScript off, or a crawler,
 *     must see the number rather than a zero that never fills in.
 *  2. **Once.** The observer disconnects on the first intersection. A
 *     credentials band that re-counts every time it scrolls past is a toy.
 *  3. **Ease-out, 900ms.** Long enough to read as counting, short enough not
 *     to be watched. The curve is the same `cubic-bezier(0.23, 1, 0.32, 1)`
 *     the stylesheet uses everywhere else, evaluated here because this tween
 *     is in JavaScript — a number cannot be interpolated in CSS.
 *  4. **Tabular numerals**, so the digits do not change width as they climb
 *     and shove the label about underneath.
 *  5. **`prefers-reduced-motion` means no count**, not a faster one. The
 *     figure is simply there.
 *
 *  The suffix is kept out of the tween: "26+" counts to 26 and the plus sign
 *  never moves.
 *
 *  There is no stagger, and that is deliberate rather than an omission. A
 *  stagger suits a list the eye reads down; this is one band of six figures
 *  read as a single statement, and starting them together says "these belong
 *  to each other" where a staircase would say "read me in this order". It is
 *  also the version with no failure mode: a per-figure offset, whether held
 *  in a timer or inside the frame loop, is one more thing that can leave five
 *  of the six numbers sitting still. */
const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);
const DURATION = 900;

export default function CountUp({ value }: { value: string }) {
  const match = /^(\d[\d,]*)(.*)$/.exec(value);
  const target = match ? Number(match[1].replace(/,/g, '')) : NaN;
  const suffix = match ? match[2] : '';
  const node = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (!Number.isFinite(target)) return;
    const element = node.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const run = () => {
      const started = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - started) / DURATION);
        setShown(Math.round(EASE_OUT(progress) * target));
        if (progress < 1) frame = requestAnimationFrame(step);
        else setShown(null);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { rootMargin: '-60px' },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  // `shown` is null before the count starts and again once it lands, so the
  // real figure is what sits in the DOM at rest.
  return (
    <span ref={node} className="tabular-nums">
      {shown === null ? value : `${shown.toLocaleString('en-CA')}${suffix}`}
    </span>
  );
}
