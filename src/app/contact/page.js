import ContactForm from "@/components/ContactForm";
import { site, telLink, whatsappLink } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: `Call Navsaar Studio on ${site.phoneDisplay} or send a message about your interior project in Mumbai.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Tell us about your space</h1>
        <p>A photo, a floor plan or a rough idea is enough to start.</p>
      </section>
      <section className="wrap contact">
        <div className="contact-info">
          <h2 className="h3">Call</h2>
          <p><a className="big" href={telLink}>{site.phoneDisplay}</a></p>
          <h2 className="h3">WhatsApp</h2>
          <p><a className="link" href={whatsappLink()}>Send photos or a floor plan</a></p>
          {site.email && (
            <>
              <h2 className="h3">Email</h2>
              <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
            </>
          )}
          <h2 className="h3">Studio</h2>
          <p>{site.area}<br />{site.city}</p>
          <p><a className="link" href={site.mapUrl}>Get directions</a></p>
        </div>
        <ContactForm />
      </section>
      <iframe
        className="map"
        src={site.mapEmbed}
        title="Map showing Navsaar Studio in Powai, Mumbai"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
