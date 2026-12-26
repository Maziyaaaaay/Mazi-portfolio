import { FAQ } from "@/lib/constants";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * Plain server-rendered FAQ — answers sit in the HTML (native
 * <details>) so search engines and AI assistants can read them, and
 * the matching FAQPage schema is emitted alongside.
 */
export default function FaqSection() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" aria-label="Frequently asked questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-cine section-pad">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="mt-6 font-display text-[clamp(48px,7vw,96px)] leading-none text-cream">
          AI BRAND FILM QUESTIONS
        </h2>

        <div className="mt-12 max-w-3xl border-t border-line">
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-body text-lg font-medium text-cream transition-colors duration-300 hover:text-gold [&::-webkit-details-marker]:hidden">
                <h3>{item.q}</h3>
                <span
                  aria-hidden
                  className="font-mono text-xl text-gold transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 font-body text-base leading-relaxed text-muted">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
