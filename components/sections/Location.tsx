import SectionHead from "@/components/ui/SectionHead";
import { contact, location } from "@/content/site";

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="location-title" title={location.title} line={location.line} />
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <address className="not-italic md:col-span-5">
            <p className="text-spec text-steel">{contact.address}</p>
            <p className="text-spec mt-1 text-steel">{contact.city}</p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label mt-8 inline-block text-bone underline decoration-line underline-offset-8 transition-colors duration-300 hover:decoration-bone"
            >
              {location.mapsLabel}
            </a>
          </address>
          <dl className="md:col-span-4 md:col-start-8">
            {contact.hours.map((h) => (
              <div key={h.days} className="flex justify-between border-t border-line py-4">
                <dt className="text-label text-steel">{h.days}</dt>
                <dd className="text-spec text-bone">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
