import { Link, useParams } from '../lib/navigation';
import { readProject } from '../lib/projects';
import { relatedProjects } from '../lib/projects-index';
import { projectCover } from '../lib/images';
import posts from '../data/posts-index.json';
import NotFound from './NotFound';
import servicesSEO from '../data/seo.json';
import servicesContent from '../data/services-content.json';
import JsonLd from '../components/JsonLd';
import { breadcrumbSchema, ORG_ID } from '../lib/schema';
import { canonicalURL } from '../lib/site-url';
export default function ProjectDetail() {
  const {slug}=useParams();
  // Loads this project's own record and suspends while it arrives; an
  // unknown slug comes back undefined without suspending. The route's
  // <Suspense> boundary and the prerender's two passes are what make that
  // safe — see the note at the top of lib/projects.
  const project=readProject(slug);
  if(!project)return <NotFound />;
  // Each project names its own service in the data, so adding a project no
  // longer means remembering to extend a list of ids here.
  const service = project.relatedService;
  const servicePath = `/services/${service}` as keyof typeof servicesSEO;
  // The link label used to be the service page's *search* title with one
  // suffix stripped — ' — Allied Plumbing', which matched exactly one of the
  // seven. The other six rendered in the sidebar complete with their city
  // name and '| Allied', because a title written for a search result is not a
  // label. `serviceType` in services-content.json is the human name of the
  // service and the one place it is written down, so the label reads from
  // there and a renamed service follows automatically.
  const serviceEntry = (servicesContent as Record<string, { serviceType?: string } | undefined>)[
    service as string
  ];
  const serviceLabel = serviceEntry?.serviceType ?? servicesSEO[servicePath].title;
  // Seven projects are written about more than once; the page used to link
  // only the first article and strand the rest.
  const related=posts.filter(post=>post.project===project.id).slice(0,3);
  const projectPath = `/projects/${project.id}`;
  return <article className="page-shell py-7 md:py-10">
    {/* Audit A-05 — structured data per template. Invisible to the page. */}
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Project',
      '@id': `${canonicalURL(projectPath)}#project`,
      name: project.title, description: project.summary,
      url: canonicalURL(projectPath),
      ...(project.year ? { startDate: String(project.year) } : {}),
      participant: { '@id': ORG_ID },
    }} />
    <JsonLd data={breadcrumbSchema([
      { name: 'Projects', path: '/projects' },
      { name: project.title, path: projectPath },
    ])} />
    <nav aria-label="Breadcrumb"><Link to="/projects" className="text-sm font-semibold text-[var(--brand-ink)] underline underline-offset-4">All projects</Link></nav>
    <div className="mt-6 grid lg:grid-cols-[1fr_.9fr] gap-9 items-center">
      <div><span className="section-kicker">{project.category}</span><h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">{project.title}</h1><p className="mt-5 text-lg text-slate-700 leading-relaxed">{project.summary}</p><dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4"><div><dt className="text-sm text-slate-600">Client</dt><dd className="mt-1 font-semibold">{project.client}</dd></div><div><dt className="text-sm text-slate-600">Location</dt><dd className="mt-1 font-semibold">{project.location}</dd></div>{project.status && <div><dt className="text-sm text-slate-600">Status</dt><dd className="mt-1 font-semibold">{project.status}</dd></div>}{project.year && <div><dt className="text-sm text-slate-600">Completed</dt><dd className="mt-1 font-semibold">{project.year}</dd></div>}{project.projectManager && <div><dt className="text-sm text-slate-600">Project manager</dt><dd className="mt-1 font-semibold">{project.projectManager}</dd></div>}{project.contractType && <div><dt className="text-sm text-slate-600">Role</dt><dd className="mt-1 font-semibold">{project.contractType}</dd></div>}{project.crew && <div><dt className="text-sm text-slate-600">Crew on site</dt><dd className="mt-1 font-semibold">{project.crew}</dd></div>}</dl></div>
      {/* The cover is this page's LCP element, and `lib/images.projectCover`
          is the one place its candidate set is built — `lib/lcp-preload` emits
          the preload from the same function, so the two cannot drift. It used
          to render `project.cover` raw, which carries `c_limit,w_1200` from
          projects.json: 1200x800 of a 1536x1024 photograph for a 380x288 box.
          width/height said 1000x800 (5:4), which was neither the box nor the
          source.

          `alt` is empty on purpose, and `project.imageAlt` is empty in all
          thirty-five records for the same reason: these covers are not
          photographs of the work. Eight distinct files cover thirty-five
          projects, one of them on seven unrelated ones, and the figcaption
          says so in as many words. An alt naming this project's plant would
          describe a picture that is not of it, and an alt describing the
          picture itself would repeat the caption to a screen reader. So the
          image is marked decorative while it is illustrative. When a real
          photograph of a project lands, fill that project's `imageAlt` with
          what the photograph shows and render it here in place of the empty
          string — the field is carried into each project's own record for
          exactly that, and docs/image-sources-and-prompts-2026-12-07.md maps
          which archive folder each cover should come from. */}
      <figure><img {...projectCover(project.cover)} alt="" width={1200} height={900} fetchPriority="high" className="clip-tilt rounded-2xl w-full h-72 md:h-96 object-cover" /><figcaption className="mt-3 px-3 text-xs text-slate-600">{project.imageCaption}</figcaption></figure>
    </div>
    <div className="mt-12 grid lg:grid-cols-[1fr_300px] gap-10">
      <div className="article-copy"><section><h2 className="!mt-0">{project.heading}</h2><Prose text={project.overview} /></section><section><h2>Scope of work</h2><ul className="mt-5 space-y-3 list-disc pl-5 text-slate-700 leading-relaxed">{project.scope.map(item=><li key={item}>{item}</li>)}</ul></section><section><h2>Allied’s role and coordination</h2><Prose text={project.approach} />{project.delivery && <p>{project.delivery}</p>}{project.engineer && <p className="!mt-4 text-sm text-slate-600">Mechanical design and specification by {project.engineer}.</p>}</section>{(project.challenges?.length ?? 0)>0 && <section><h2>Challenges and solutions</h2><dl className="mt-5 space-y-5">{project.challenges!.map(item=><div key={item.title}><dt className="font-bold text-slate-900">{item.title}</dt><dd className="mt-2 text-slate-700 leading-relaxed">{item.text}</dd></div>)}</dl></section>}<section><h2>{project.status ? 'Project status' : 'Completed work'}</h2>{/* Five projects carry a quantified one-liner that no page has ever shown. */}{project.outcomeLine && <p className="!mt-0 font-semibold text-slate-900">{project.outcomeLine}</p>}<Prose text={project.outcome} /></section>{related.length>0 && <section><h2>Related articles</h2><ul className="mt-5 space-y-3 list-disc pl-5 text-slate-700">{related.map(item=><li key={item.slug}><Link to={`/blog/${item.slug}`} className="font-semibold text-[var(--brand-ink)] underline underline-offset-4">{item.title}</Link></li>)}</ul></section>}</div>
      <aside className="self-start rounded-2xl bg-[#eff6fb] p-6"><h2 className="text-xl font-bold">Planning a similar upgrade?</h2><p className="mt-3 text-sm text-slate-700 leading-relaxed">Bring these points into the scope discussion for your building.</p><ul className="mt-5 space-y-4 list-disc pl-4 text-sm text-slate-700 leading-relaxed">{project.planning.map(item=><li key={item}>{item}</li>)}</ul><h3 className="mt-6 font-bold">Related service</h3><Link to={servicePath} className="block mt-3 text-sm font-semibold underline underline-offset-4">{serviceLabel}</Link><Link to="/quote" className="btn-brand mt-6 w-full">Discuss your project</Link><a href="tel:+16047311000" className="block text-center mt-4 font-semibold underline underline-offset-4">604-731-1000</a></aside>
    </div>
    <section className="mt-14 border-t border-slate-200 pt-8"><h2 className="text-2xl font-bold">More from our projects</h2><div className="mt-6 grid sm:grid-cols-2 gap-5">{relatedProjects(project).map(item=><Link key={item.id} to={`/projects/${item.id}`} className="rounded-xl bg-slate-50 p-5 hover:bg-slate-100"><h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.summary}</p></Link>)}</div></section>
  </article>;
}

/** A project's overview, role and outcome are single strings in the data, and
 *  a long one wants paragraphs. A blank line in the data is a paragraph break
 *  here; a string without one renders exactly as it did before, so every
 *  existing project is untouched.
 *
 *  This exists because three pages were deepened from the mechanical
 *  specifications and their longer prose ran together into one block of
 *  twelve lines. Splitting in the component rather than restructuring the data
 *  keeps `projects.json` a flat record of facts. */
function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  return <>{paragraphs.map(part => <p key={part}>{part}</p>)}</>;
}
