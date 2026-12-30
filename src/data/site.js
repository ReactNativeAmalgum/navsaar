// Business details live here. Change them once and every page follows.
export const site = {
  name: "Navsaar Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://navsaar.vercel.app",
  since: 1996,
  phone: "9967314412",
  phoneDisplay: "+91 99673 14412",
  area: "IIT Market, Powai",
  city: "Mumbai",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=19.13337,72.919624",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d235.58834151806167!2d72.91962387191766!3d19.13337043722305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1766639639042!5m2!1sen!2sin",
  // Left empty until confirmed. The site hides anything that is empty.
  email: "",
  instagram: "",
};

export const telLink = `tel:+91${site.phone}`;

export function whatsappLink(
  text = "Hello Navsaar Studio, I would like to discuss a project."
) {
  return `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;
}
