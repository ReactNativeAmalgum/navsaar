import Image from "next/image";
import ContactBand from "@/components/ContactBand";
import { site } from "@/data/site";

export const metadata = {
  title: "About the studio",
  description:
    "Navsaar Studio is an interior design and execution studio in Powai, Mumbai, working since 1996.",
  alternates: { canonical: "/about" },
};

const steps = [
  ["Meet and measure", "We visit, listen and take the site measurements every later drawing depends on."],
  ["Plan and model", "You get a layout and a 3D model, often in more than one scheme, and we adjust it with you."],
  ["Quote", "The work is priced item by item, so you can see what each part costs."],
  ["Build", "Carpentry, glass, panelling, electrical and painting work follow the approved drawings."],
  ["Hand over", "We walk through the finished space with you and close the remaining small jobs."],
];

export default function About() {
  return (
    <>
      <section className="wrap page-head">
        <h1>A Powai studio that draws it, then builds it.</h1>
        <p>Working on homes and shops since {site.since}.</p>
      </section>
      <div className="wrap">
        <Image className="lead-img" src="/work/home-living-2.webp" alt="Living and dining room designed by Navsaar Studio" width={1600} height={1000} priority sizes="(max-width: 1240px) 100vw, 1200px" />
      </div>
      <section className="wrap section split">
        <h2>Design and site work under one roof</h2>
        <div className="prose">
          <p>
            Many interiors go wrong between the drawing and the site. We keep
            both in the same studio, so the people who drew your kitchen also
            answer for how it is made.
          </p>
          <p>
            Our work covers complete apartments and single rooms, along with
            optical stores, salons, cafés and offices. The scale changes. The
            method does not.
          </p>
        </div>
      </section>
      <section className="sand">
        <div className="wrap section split">
          <h2>How a project runs</h2>
          <ol className="steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
