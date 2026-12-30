import Link from "next/link";
import Image from "next/image";

export default function ProjectCard({ project, sizes = "(max-width: 760px) 100vw, 50vw", as: Heading = "h2" }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card">
      <span className="card-img">
        <Image src={project.images[0].src} alt={project.images[0].alt} fill sizes={sizes} />
      </span>
      <Heading>{project.title}</Heading>
      <p>{project.scope}</p>
    </Link>
  );
}
