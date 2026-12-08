import { brand, contact, footer, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-20 md:pb-0">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-extrabold uppercase">{brand.name}</p>
          <p className="mt-3 max-w-sm text-steel">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-label text-steel transition-colors duration-300 hover:text-bone">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <ul className="space-y-3">
            {footer.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-label text-steel transition-colors duration-300 hover:text-bone"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="text-label text-steel">{contact.phoneDisplay}</li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-line py-6 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8">
        <p className="text-label text-steel">
          © {brand.year} {brand.full}
        </p>
        <p className="text-label text-steel">
          {footer.credit.prefix} <span className="text-bone">{footer.credit.name}</span>
        </p>
        <p className="text-label text-steel">{footer.legal}</p>
      </div>
    </footer>
  );
}
