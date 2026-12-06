import AskAiButton from "@/components/chat/AskAiButton";
import SectionHead from "@/components/ui/SectionHead";
import { faq, faqSection } from "@/content/site";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="faq-title" title={faqSection.title} line={faqSection.line} />
        <div className="mt-16 border-b border-line lg:ml-[calc(100%/12*4)]">
          {faq.slice(0, faqSection.top).map((f) => (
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
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:ml-[calc(100%/12*4)]">
          <p className="text-lg text-bone">{faqSection.more}</p>
          <AskAiButton
            label={faqSection.ask}
            className="text-label inline-flex h-12 items-center justify-center gap-3 self-start rounded-sm border border-bone px-5 text-bone transition-colors duration-300 hover:bg-bone hover:text-ink sm:self-auto"
          />
        </div>
      </div>
    </section>
  );
}
