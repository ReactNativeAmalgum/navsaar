import Link from "next/link";
import Image from "next/image";
import ContactBand from "@/components/ContactBand";
import { services } from "@/data/services";

export const metadata = {
  title: "Interior design services in Mumbai",
  description:
    "Design consultation, home and commercial interiors, 3D visualisation, custom furniture, renovation and turnkey work from Navsaar Studio, Powai.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Services</h1>
        <p>From a single consultation to a finished space, handled by one studio.</p>
      </section>
      <section className="wrap grid-3">
        {services.map((s) => (
          <Link key={s.slug} href={`/service/${s.slug}`} className="card">
            <span className="card-img">
              <Image src={s.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
            </span>
            <h2>{s.title}</h2>
            <p>{s.summary}</p>
          </Link>
        ))}
      </section>
      <ContactBand />
    </>
  );
}
