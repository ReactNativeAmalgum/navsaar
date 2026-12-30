"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { telLink, site } from "@/data/site";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services", also: "/service/" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = ({ href, also }) =>
    pathname.startsWith(href) || (also && pathname.startsWith(also));

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          Navsaar Studio
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav-links" className={open ? "nav-links open" : "nav-links"}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a className="nav-call" href={telLink}>{site.phoneDisplay}</a>
        </nav>
      </div>
    </header>
  );
}
