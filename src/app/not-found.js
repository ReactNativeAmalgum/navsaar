import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap page-head tall">
      <h1>This page is not here</h1>
      <p>It may have moved. The projects are a good place to start again.</p>
      <p><Link className="btn" href="/projects">See projects</Link></p>
    </section>
  );
}
