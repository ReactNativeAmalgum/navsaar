import Link from "next/link";
import { whatsappLink } from "@/data/site";

export default function ContactBand() {
  return (
    <section className="band">
      <div className="wrap band-in">
        <h2>Have a room, a shop or a whole home in mind?</h2>
        <div className="actions">
          <Link className="btn btn-light" href="/contact">Tell us about it</Link>
          <a className="btn btn-line" href={whatsappLink()}>Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
