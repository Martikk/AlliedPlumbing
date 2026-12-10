import { useEffect, useState } from 'react';
import { Link, useSearchParams } from '../lib/navigation';
import { responsiveImage, imageCandidates } from '../lib/images';
import { projectSummaries as projects } from '../lib/projects-index';
import { LABEL } from '../config';

export default function Projects() {
  const [hydrated,setHydrated]=useState(false);
  useEffect(()=>setHydrated(true),[]);
  const [params, setParams] = useSearchParams();
  const query = hydrated ? params.get('q') ?? '' : '';
  const category = hydrated ? params.get('category') ?? 'All' : 'All';
  const filtered = projects.filter(project => (category === 'All' || project.category === category) && `${project.title} ${project.location} ${project.summary}`.toLowerCase().includes(query.toLowerCase()));
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key); else next.set(key, value);
    setParams(next, {replace:true});
  }
  return <div>
    <section className="page-photo-hero relative overflow-hidden bg-slate-900 text-white"><img src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_1600/v1760072887/Allied/Allied_1_n00b0m.png" alt="" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-black/60" /><div className="relative page-shell pb-12">
      <h1 className="text-4xl md:text-5xl font-extrabold">Mechanical projects across BC</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">School ventilation upgrades, boiler plant replacements and residential heating systems. Explore the scope and coordination behind our work.</p>
    </div></section>
    <section className="page-shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <label className="block w-full sm:w-80"><span className="block mb-2 font-semibold">Search projects</span><input type="search" className="input" value={query} onChange={event=>filter('q',event.target.value)} placeholder="School, location or system…" /></label>
        <div className="flex flex-wrap gap-2" aria-label="Project category">{['All','Institutional','Commercial','Residential'].map(value=><button type="button" key={value} aria-pressed={category===value} onClick={()=>filter('category',value)} className={`rounded-lg border px-4 py-3 font-semibold ${category===value?'bg-slate-900 text-white border-slate-900':'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'}`}>{value}</button>)}</div>
      </div>
      <p role="status" className="mt-6 text-slate-600">{filtered.length} {filtered.length===1?'project':'projects'}</p>
      <div className="mt-5 grid md:grid-cols-2 gap-6">{filtered.map(project=><article key={project.id} className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        {/* The cards used to render `project.cover` untransformed — full-size
            originals into a 240px-tall card, nine of them on one page.

            Three links per card to one URL made ~105 tab stops on this page.
            The heading link is the one that stays in the tab order; the other
            two are the same destination. */}
        <Link to={`/projects/${project.id}`} tabIndex={-1} aria-hidden className="block clip-tilt rounded-2xl overflow-hidden"><img src={responsiveImage(project.cover, 640)} srcSet={imageCandidates(project.cover, [320, 480, 640, 960])} sizes="(min-width: 768px) 46vw, 92vw" alt="" width={900} height={600} loading="lazy" className="h-60 w-full object-cover" /></Link>
        <div className="p-6">
        <p className="text-sm text-slate-600">{project.location}{project.year ? ` · ${project.year}` : ''}</p>
        <h2 className="mt-2 text-2xl font-bold"><Link to={`/projects/${project.id}`} className="hover:underline">{project.title}</Link></h2>
        <p className="mt-2 text-sm font-semibold text-slate-700">{project.client}</p>
        <p className="mt-4 text-slate-700 leading-relaxed">{project.summary}</p>{project.status && <p className="mt-3 text-sm text-slate-600">{project.status}</p>}
        <Link to={`/projects/${project.id}`} tabIndex={-1} aria-hidden className="inline-flex min-h-11 items-center mt-5 font-semibold text-[var(--brand-ink)] underline underline-offset-4">View project scope</Link>
        </div>
      </article>)}</div>
      {!filtered.length && <p className="py-8">No projects match your search. Try another school, location or system.</p>}
      <div className="mt-10 border-t border-slate-200 pt-8"><h2 className="text-2xl font-bold">Planning a mechanical upgrade?</h2><Link to="/quote" className="inline-flex min-h-11 items-center mt-4 rounded-lg bg-[var(--brand)] px-5 py-3 font-semibold text-white hover:bg-[var(--brand-hover)]">{LABEL.quote}</Link></div>
    </section>
  </div>;
}
