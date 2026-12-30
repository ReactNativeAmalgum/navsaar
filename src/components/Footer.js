import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { site, telLink, whatsappLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <Image src="/logo.png" alt="Navsaar Studio logo" width={150} height={150} />
        <div>
          <h2>Studio</h2>
          <ul>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-services">
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/service/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Get in touch</h2>
          <ul>
            <li><a href={telLink}>{site.phoneDisplay}</a></li>
            <li><a href={whatsappLink()}>WhatsApp</a></li>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.instagram && <li><a href={site.instagram}>Instagram</a></li>}
            <li><a href={site.mapUrl}>{site.area}, {site.city}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}. Website by Mukund Sharma.</p>
        <p>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-conditions">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
