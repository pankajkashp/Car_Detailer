"use client";

import { useEffect, useState } from "react";
import { brand, cta, nav } from "@/content/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-(--nav-h) border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-full items-center justify-between gap-8">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-bone uppercase">
          {brand.name}
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-label text-steel transition-colors duration-300 hover:text-bone"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#book"
          className="text-label hidden h-11 items-center rounded-sm border border-line px-5 text-bone md:inline-flex transition-colors duration-300 hover:border-bone"
        >
          {cta.book}
        </a>
      </div>
    </header>
  );
}
