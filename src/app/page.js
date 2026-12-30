import Link from "next/link";
import Image from "next/image";
import Compare from "@/components/Compare";
import ContactBand from "@/components/ContactBand";
import ProjectCard from "@/components/ProjectCard";
import { projects, getProject } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function Home() {
  const [lead, ...rest] = projects;
  const cafe = getProject("corner-cafe");
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Interiors for Mumbai homes and shops, drawn and built by one studio.</h1>
          <p>
            {site.name} has worked from Powai since {site.since}. We plan the
            space, show it to you in 3D and see it through on site.
          </p>
          <div className="actions">
            <Link className="btn" href="/contact">Discuss your project</Link>
            <Link className="link" href="/projects">See our work</Link>
          </div>
        </div>
        <Link href={`/projects/${lead.slug}`} className="hero-img">
          <Image src={lead.images[0].src} alt={lead.images[0].alt} fill priority sizes="(max-width: 900px) 100vw, 55vw" />
          <span>{lead.title}</span>
        </Link>
      </section>

      <section className="wrap section">
        <div className="head">
          <h2>Recent designs</h2>
          <Link className="link" href="/projects">All projects</Link>
        </div>
        <div className="grid-2">
          {rest.map((p) => <ProjectCard key={p.slug} project={p} as="h3" />)}
        </div>
      </section>

      <section className="sand">
        <div className="wrap section">
          <div className="head head-stack">
            <h2>See it before it is built</h2>
            <p>
              We model a space before work starts. Drag the handle to
              move from the model to the finished picture of this café.
            </p>
          </div>
          <Compare {...cafe.compare} />
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>What we do</h2>
          <p>Take one service on its own, or hand us the whole job.</p>
        </div>
        <ul className="rows">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/service/${s.slug}`}>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}
