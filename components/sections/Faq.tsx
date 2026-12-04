import SectionHead from "@/components/ui/SectionHead";
import { faq, faqSection } from "@/content/site";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="faq-title" title={faqSection.title} line={faqSection.line} />
        <div className="mt-16 border-b border-line lg:ml-[calc(100%/12*4)]">
          {faq.map((f) => (
            <details key={f.q} className="group border-t border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-bone transition-colors duration-300 hover:text-bone/80 [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-medium">{f.q}</span>
                <span aria-hidden className="text-spec text-steel transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[65ch] pb-6 text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
