import SectionHead from "@/components/ui/SectionHead";
import { booking, contact, cta } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/contact";

export default function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="book-title" title={booking.title} line={booking.line} />
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <div className="flex min-h-80 items-center justify-center rounded-sm border border-dashed border-line md:col-span-8">
            <span className="text-label text-steel">Booking + estimate form arrives in Step 6</span>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4">
            <a
              href={telLink()}
              className="text-label flex h-14 items-center justify-between rounded-sm border border-line px-5 text-bone transition-colors duration-300 hover:border-bone"
            >
              {cta.call}
              <span className="text-spec text-steel">{contact.phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink("Hi, I would like to book an inspection.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label flex h-14 items-center justify-between rounded-sm border border-line px-5 text-bone transition-colors duration-300 hover:border-bone"
            >
              {cta.whatsapp}
              <span className="text-spec text-steel">Reply in minutes</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
