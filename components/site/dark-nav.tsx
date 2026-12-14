"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/sketchbook", label: "Sketchbook" },
  { href: "/about", label: "About" },
];

export function DarkNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <nav className="dark-nav" aria-label="Main navigation" data-open={open}>
      <Link href="/" className="dark-nav-brand" onClick={() => setOpen(false)}>
        <span className="dark-monogram" aria-hidden="true">zm</span>
        <span>Mandy ZhangMan</span>
      </Link>
      <div id="dark-nav-links" className="dark-nav-links">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={(href === "/" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </div>
      <Link className="dark-nav-cta" href="/about#contact" onClick={() => setOpen(false)}>Let&apos;s talk</Link>
      <button type="button" className="dark-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="dark-nav-links" onClick={() => setOpen(!open)}><span /><span /></button>
    </nav>
  );
}
