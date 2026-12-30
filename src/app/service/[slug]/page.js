import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "@/components/ContactBand";
import ProjectCard from "@/components/ProjectCard";
import { services, getService } from "@/data/services";
import { getProject } from "@/data/projects";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: `${service.title} in Mumbai`,
    description: `${service.summary} Navsaar Studio, Powai, Mumbai.`,
    alternates: { canonical: `/service/${service.slug}` },
    openGraph: { images: [service.image] },
  };
}

export default async function Service({ params }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const project = getProject(service.project);
  const others = services.filter((s) => s !== service);
  return (
    <>
      <section className="wrap page-head">
        <h1>{service.title}</h1>
        <p>{service.summary}</p>
      </section>
      <div className="wrap">
        <Image className="lead-img" src={service.image} alt={`${service.title} by Navsaar Studio`} width={1600} height={1000} priority sizes="(max-width: 1240px) 100vw, 1200px" />
      </div>
      <section className="wrap section split">
        <div className="prose"><p>{service.intro}</p></div>
        <div>
          <h2 className="h3">What is included</h2>
          <ul className="ticks">
            {service.includes.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>
      <section className="sand">
        <div className="wrap section split">
          <div>
            <h2>See it in a project</h2>
            <p>{project.summary}</p>
          </div>
          <ProjectCard project={project} as="h3" />
        </div>
      </section>
      <section className="wrap section">
        <h2 className="h3">Other services</h2>
        <ul className="chips">
          {others.map((s) => (
            <li key={s.slug}><Link href={`/service/${s.slug}`}>{s.title}</Link></li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  );
}
