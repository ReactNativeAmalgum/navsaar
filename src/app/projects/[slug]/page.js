import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Compare from "@/components/Compare";
import ContactBand from "@/components/ContactBand";
import { projects, getProject } from "@/data/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { images: [project.images[0].src] },
  };
}

export default async function Project({ params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const [first, ...others] = project.images;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <section className="wrap page-head">
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </section>
      <div className="wrap">
        <Image className="lead-img" src={first.src} alt={first.alt} width={1600} height={1000} priority sizes="(max-width: 1240px) 100vw, 1200px" />
      </div>
      <section className="wrap section split">
        <dl className="facts">
          <div><dt>Type</dt><dd>{project.type}</dd></div>
          <div><dt>Scope</dt><dd>{project.scope}</dd></div>
          <div><dt>Shown as</dt><dd>3D design views</dd></div>
        </dl>
        <div className="prose">
          {project.body.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>
      {project.compare && (
        <section className="wrap section-tight"><Compare {...project.compare} /></section>
      )}
      <section className="wrap gallery">
        {others.map((img) => (
          <Image key={img.src} src={img.src} alt={img.alt} width={1280} height={800} sizes="(max-width: 760px) 100vw, 50vw" />
        ))}
      </section>
      <p className="wrap next">
        Next project <Link className="link" href={`/projects/${next.slug}`}>{next.title}</Link>
      </p>
      <ContactBand />
    </>
  );
}
