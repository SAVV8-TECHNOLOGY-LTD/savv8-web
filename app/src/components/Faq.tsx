import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/** Questions and answers beside a heading. */
const Faq = ({ title, intro, items }: { title: string; intro: React.ReactNode; items: { q: string; a: string }[] }) => (
  <section id="faq" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="faq-title">
    <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <h2 id="faq-title" className="display-2">{title}</h2>
        <p className="mt-5 max-w-sm text-[17px] text-stone">{intro}</p>
      </div>
      <Accordion type="single" collapsible className="border-t-2 border-ink">
        {items.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-b-2 border-ink">
            <AccordionTrigger className="gap-6 py-5 text-left text-xl font-semibold hover:no-underline [&>svg]:h-6 [&>svg]:w-6 [&>svg]:shrink-0">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl pb-6 text-[17px] leading-relaxed text-stone">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default Faq;
