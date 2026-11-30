import { useEffect, useRef, useState } from 'react';
import { tickets, type Ticket } from '../lib/evidence';

/** The certificates held across the crews, as a grid rather than a list.
 *
 *  A procurement officer scanning this page is counting, so the number is
 *  what the eye should land on first and the trade name is the caption. A
 *  bulleted list made the names the headline and buried the counts at the
 *  end of each line.
 *
 *  The two kinds are separated under their own headings, because they are
 *  genuinely different documents: Red Seal is an interprovincial trade
 *  qualification, while a Technical Safety BC certificate of qualification
 *  is what legally decides who may work on a gas appliance of a given input.
 *  Keeping them apart is the same reason the page never adds them up.
 *
 *  The tiles fade up once, when the section first comes into view, staggered
 *  35ms apart. It animates because the reader arrives here once in a visit
 *  and the movement says "these are a set, read them together"; it animates
 *  once because a credential list that re-animates on every scroll past is
 *  an irritation. Under `prefers-reduced-motion` the tiles are simply there,
 *  and they are also simply there before the observer fires, so the content
 *  never depends on JavaScript having run. */
export default function TicketGrid() {
  const all = tickets();
  const redSeal = all.filter(ticket => ticket.redSeal);
  const regulated = all.filter(ticket => !ticket.redSeal);
  const section = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    node.dataset.enter = 'pending';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: '-80px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={section} data-enter={shown ? 'in' : undefined} className="ticket-grid mt-6">
      <Group title="Red Seal trade qualifications" items={redSeal} offset={0} accent />
      <Group
        title="Technical Safety BC and other certificates"
        items={regulated}
        offset={redSeal.length}
      />
    </div>
  );
}

function Group({
  title,
  items,
  offset,
  accent = false,
}: {
  title: string;
  items: Ticket[];
  offset: number;
  accent?: boolean;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">{title}</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((ticket, index) => (
          <li
            key={ticket.name}
            className={`ticket-tile flex items-center gap-4 rounded-xl border p-4 ${
              accent ? 'border-red-200 bg-red-50/40' : 'border-neutral-200 bg-white'
            }`}
            style={{ '--ticket-step': `${(offset + index) * 35}ms` } as React.CSSProperties}
          >
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg text-xl font-extrabold tabular-nums ${
                accent ? 'bg-red-700 text-white' : 'bg-neutral-900 text-white'
              }`}
            >
              {ticket.count}
            </span>
            <span className="text-sm font-semibold leading-snug text-neutral-900">
              {ticket.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
