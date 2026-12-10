import { Link } from '../lib/navigation';
import { cld } from '../lib/images';
import { projectSummaries as projects } from '../lib/projects-index';
/** The three client thumbnails used to render `project.cover` untransformed:
 *  three w_1200 originals — 134 KB, 123 KB and 110 KB — into a 72px circle.
 *  367 KB, 8% of the homepage's weight, for three thumbnails, and the only
 *  images on the page with neither `sizes` nor `srcSet`. Square crops off the
 *  width ladder instead, sized to the circle they land in. */
const AVATAR = { ar: '1:1' } as const;
export default function ClientTestimonials() {
  return <section className="rounded-3xl bg-blue-50 p-6 md:p-10 lg:p-12"><div className="grid lg:grid-cols-[.65fr_1.35fr] gap-9">
    <div><span className="section-kicker">Our clients</span><h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight">Real projects.<br /> Lasting relationships.</h2><p className="mt-5 leading-relaxed text-slate-700">A closer look at the work behind our school district and residential building relationships.</p><Link to="/clients" className="btn-brand mt-6">View our clients</Link></div>
    <div className="space-y-5">{['ridgeview','leigh','haro'].map(id=>{const project=projects.find(item=>item.id===id)!;return <article key={id} className="client-project-card"><img src={cld(project.cover, 160, AVATAR)} srcSet={`${cld(project.cover, 96, AVATAR)} 96w, ${cld(project.cover, 160, AVATAR)} 160w, ${cld(project.cover, 224, AVATAR)} 224w`} sizes="(max-width: 767px) 48px, 72px" alt="" width={160} height={160} loading="lazy" /><div><h3 className="text-xl font-bold">{project.client}</h3><p className="mt-1 text-sm font-semibold text-slate-600">{project.title}</p><p className="mt-3 leading-relaxed text-slate-700">{project.summary} {project.delivery}</p><Link to={`/projects/${id}`} className="inline-flex min-h-11 items-center mt-4 font-semibold text-[var(--brand-ink)] underline underline-offset-4">Read the project story</Link></div></article>;})}</div>
  </div></section>;
}
