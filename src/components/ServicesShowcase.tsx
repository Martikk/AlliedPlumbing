import { AR_MAX_WIDTH, cld, srcSet } from '../lib/images';

/** The showcase slot is `h-64 md:h-72 lg:h-60 w-full` under `object-cover` —
 *  380x256 on the viewport Lighthouse emulates, which is 3:2 to within one per
 *  cent, and 3:2 is also the native ratio of most of these photographs. It was
 *  `c_limit`, so the two 1024x1024 squares among them arrived whole and CSS
 *  cropped a third of every byte away. `w_768` was being asked of `cld()`
 *  directly, off the width ladder; 768 is a rung now.
 *
 *  `sizes` said a flat `560px` from 1024px up, for a slot that is half the
 *  shell less a 40px gap — 468px at 1024 and 676px at 1536. */
const SHOWCASE = { ar: '3:2' } as const;
import { Link } from '../lib/navigation';
import { SERVICE_LINKS, type ServiceKey } from '../lib/site-links';

/* The title and the destination come from SERVICE_LINKS, which lib/site-links
   calls the one place the service lines live. This grid used to spell them
   itself, in Title Case, so the homepage said "Air Conditioning & HVAC" while
   /services, the navigation and the enquiry form's Service select all said
   "HVAC and ventilation" — four names for one service line, and the one a
   visitor saw first was the one no other page used. The blurb and the
   photograph stay here: they are this grid's own copy. */
type Item = {
  key: ServiceKey;
  blurb: string;
  img: string;
};

const LINK = Object.fromEntries(SERVICE_LINKS.map(service => [service.key, service])) as Record<
  ServiceKey,
  (typeof SERVICE_LINKS)[number]
>;

const ITEMS: Item[] = [
  {
    key: 'maintenance',
    blurb:
      'Monthly, quarterly, annual programs with trend reviews, DDC checks and reporting.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760069670/Allied/maintance_grwetv.png',
  },
  {
    key: 'residential-plumbing',
    blurb:
      'Repairs, fixture replacements, rough-ins, repipes, tank & tankless water heaters.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760068156/Allied/14_urnogx.png',
  },
  {
    key: 'commercial-plumbing',
    blurb:
      'Backflows, PRVs, booster pumps, DHW plants, tenant improvements, strata & schools.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760065875/Allied/1_tc9jiy.png',
  },
  {
    key: 'hvac',
    blurb:
      'RTU, MUA, AHU, unit ventilators, heat pumps, VRF — with DDC integration.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760065875/Allied/5_jovqeo.png',
  },
  {
    key: 'boilers',
    blurb:
      'Condensing boilers, burners, VFD pumps, HX, tanks, safety and controls.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760068155/Allied/10_kubptf.png', // поменяй на подходящее фото, если нужно
  },
  {
    key: 'heat-pump-conversions',
    blurb:
      'Air-source heat pump and hybrid plants that cut gas use in buildings that already exist.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760065876/Allied/3_gk4dl8.png',
  },
  {
    key: 'emergency',
    blurb:
      'On-call for leaks, no-heat and DHW outages, gas issues and RTU/MUA failures.',
    img: 'https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,c_limit,w_1200/v1760077645/Allied/Screenshot_2025-10-09_at_11.27.02_PM_nnu7cg.png',
  },
];

export default function ServicesShowcase() {
  return (
    <section className="relative py-10 md:py-14 rounded-3xl">
      {/* заголовок + explore */}
      <div className="section-head-split page-shell mb-6 md:mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">
            Our services
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            What We Provide<br className="hidden md:block" />{' '}
            In Our Services
          </h2>
        </div>
        <Link
          to="/services"
          className="shrink-0 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--ink)] text-white px-4 py-2 text-sm font-semibold hover:bg-slate-700 transition"
        >
          Explore all
        </Link>
      </div>

      {/* список рядов */}
      <div className="page-shell space-y-10">
        {ITEMS.map((it, i) => {
          const imgLeft = i % 2 === 0; // чередуем
          return (
            <article
              key={it.key}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch"
            >
              {/* изображение */}
              <Link
                to={LINK[it.key].to}
                  aria-label={`View ${LINK[it.key].label} services`}
                className={`group block rounded-2xl overflow-hidden bg-slate-200 shadow-sm ring-1 ring-black/5 hover:shadow-lg transition ${
                  imgLeft ? '' : 'lg:order-2'
                }`}
              >
                <img
                  src={cld(it.img, 768, SHOWCASE)} srcSet={srcSet(it.img, AR_MAX_WIDTH, SHOWCASE)} sizes="(min-width: 1536px) 676px, (min-width: 1280px) 596px, (min-width: 1024px) calc((100vw - 88px) / 2), (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)" width={1200} height={800}
                  alt=""
                  className="h-64 md:h-72 lg:h-60 w-full object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-105"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              {/* контентный столбец */}
              <div className={`flex ${imgLeft ? 'lg:pl-6' : 'lg:pr-6 lg:order-1'}`}>
                {/* номер + вертикальная линия */}
                <div className="hidden md:flex flex-col items-center pr-5">
                  <span className="text-slate-600 font-semibold tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-2 h-full w-px bg-slate-200" />
                </div>

                {/* текст + кнопка + горизонтальная линия */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-xl md:text-2xl font-semibold">
                    {LINK[it.key].label}
                  </h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    {it.blurb}
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <Link
                      to={LINK[it.key].to}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium hover:bg-slate-100 transition"
                    >
                      View details
                    </Link>
                    {/* тонкая линия справа, как в рефе */}
                    <div className="hidden md:block h-px flex-1 bg-slate-200" />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}