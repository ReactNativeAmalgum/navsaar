import { site, telLink } from "@/data/site";

export const metadata = { title: "Privacy", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <article className="wrap legal">
      <h1>Privacy</h1>
      <h2>What we collect</h2>
      <p>When you use the contact form we receive the name, phone number, email address and message you type in. We do not run advertising or analytics trackers on this site.</p>
      <h2>How we use it</h2>
      <p>We use these details to reply to you and to discuss your project. We do not sell them.</p>
      <h2>Other services</h2>
      <p>The contact page shows a Google map, and WhatsApp links open WhatsApp. Those companies handle your data under their own policies. Our hosting, email and database providers process form messages for us.</p>
      <h2>Removing your details</h2>
      <p>Call <a className="link" href={telLink}>{site.phoneDisplay}</a> and we will delete the enquiry you sent.</p>
    </article>
  );
}
