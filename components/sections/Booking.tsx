import AskAiButton from "@/components/chat/AskAiButton";
import BookingForm from "@/components/ui/BookingForm";
import SectionHead from "@/components/ui/SectionHead";
import { booking, contact, cta } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/contact";

export default function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="book-title" title={booking.title} line={booking.line} />
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingForm />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <AskAiButton
              label={booking.ai.label}
              hint={booking.ai.hint}
              className="text-label flex h-14 items-center justify-between rounded-sm border border-bone px-5 text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
            />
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
              <span className="text-spec text-steel">{booking.whatsappLabel}</span>
            </a>
            <address className="mt-6 border-t border-line pt-6 not-italic">
              <p className="text-label text-steel">{booking.visit}</p>
              <p className="text-spec mt-3 text-bone">{contact.address}</p>
              <p className="text-spec mt-1 text-bone">{contact.city}</p>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label mt-4 inline-block text-bone underline decoration-line underline-offset-8 transition-colors duration-300 hover:decoration-bone"
              >
                {booking.mapsLabel}
              </a>
            </address>
            <dl className="mt-4">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between border-t border-line py-3">
                  <dt className="text-label text-steel">{h.days}</dt>
                  <dd className="text-spec text-bone">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
