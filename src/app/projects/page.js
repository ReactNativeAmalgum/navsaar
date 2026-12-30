import ContactBand from "@/components/ContactBand";
import ProjectCard from "@/components/ProjectCard";
import { projects, walkthroughs } from "@/data/projects";

export const metadata = {
  title: "Interior design projects",
  description:
    "Kitchens, apartments, an optical store, a salon and a café designed by Navsaar Studio, Mumbai.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Projects</h1>
        <p>
          Homes and businesses we have designed, shown as 3D views from our own
          project files.
        </p>
      </section>
      <section className="wrap grid-2 grid-projects">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </section>
      <section className="sand">
        <div className="wrap section split">
          <div>
            <h2>Walkthroughs</h2>
            <p>Short films through two bedrooms.</p>
          </div>
          <div className="films">
            {walkthroughs.map((v) => (
              <figure key={v.src}>
                <video src={v.src} poster={v.poster} controls playsInline muted preload="none" />
                <figcaption>{v.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
