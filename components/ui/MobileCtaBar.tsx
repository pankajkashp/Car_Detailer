"use client";

import { useEffect, useState } from "react";
import { cta } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/contact";

export default function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 pb-[env(safe-area-inset-bottom)] transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="grid grid-cols-3">
        <a href={telLink()} tabIndex={show ? 0 : -1} className="text-label flex h-14 items-center justify-center text-bone">
          {cta.call}
        </a>
        <a
          href={whatsappLink()}
          tabIndex={show ? 0 : -1}
          target="_blank"
          rel="noopener noreferrer"
          className="text-label flex h-14 items-center justify-center border-x border-line text-bone"
        >
          {cta.whatsapp}
        </a>
        <a href="#book" tabIndex={show ? 0 : -1} className="text-label flex h-14 items-center justify-center bg-signal text-ink">
          Book
        </a>
      </div>
    </div>
  );
}
