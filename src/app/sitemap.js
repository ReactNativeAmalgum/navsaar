import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export default function sitemap() {
  return [
    "",
    "/projects",
    "/services",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    ...projects.map((p) => `/projects/${p.slug}`),
    ...services.map((s) => `/service/${s.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
