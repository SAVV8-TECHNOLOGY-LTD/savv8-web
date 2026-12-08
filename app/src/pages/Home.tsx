import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SpecialsBoard from "@/components/SpecialsBoard";
import LeadForm from "@/components/LeadForm";
import {
  calendar,
  comparison,
  contact,
  faqs,
  packageTerms,
  packages,
  problems,
  steps,
} from "@/content/site";

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-malachite-deep">{children}</p>
);

const Home = () => {
  return (
    <div className="bg-white text-[#040405]">
      {/* Hero: the site stays as current as the chalkboard */}
      <section className="overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="container grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Websites for pubs, bars and restaurants in {contact.area}</Eyebrow>
            <h1 className="mt-5 font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
              Your website, kept as current as your{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">specials board.</span>
                <span
                  className="absolute inset-x-0 bottom-1 z-0 h-4 bg-malachite/70 sm:h-5"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700">
              Savv8 builds your site, hosts it and keeps your menus, hours and events up to date,
              for one fixed monthly fee. You run the venue; send us the changes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-full bg-[#040405] px-7 text-base font-semibold text-white hover:bg-board"
              >
                <a href="#contact">Book a free website check</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-[#040405]/20 px-7 text-base font-semibold"
              >
                <a href="#packages">See packages from £49 a month</a>
              </Button>
            </div>
          </div>
          <SpecialsBoard />
        </div>
      </section>

      {/* Problems */}
      <section id="problems" className="scroll-mt-24 bg-mist py-20">
        <div className="container max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Sound familiar?</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em]">
                Customers check online before they visit.
              </h2>
              <p className="mt-4 text-gray-700">
                When the website or Google listing is wrong, they book somewhere else.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {problems.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl bg-white p-6">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <span className="font-medium leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so numbered */}
      <section id="how-it-works" className="scroll-mt-24 py-24">
        <div className="container max-w-6xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-[-0.02em]">
            From signed to live in about a week.
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-white p-7">
                <span className="font-display text-sm font-bold text-malachite-deep">Step {i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-gray-700">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-24 bg-mist py-24">
        <div className="container max-w-6xl">
          <Eyebrow>Packages</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-[-0.02em]">
            One fixed monthly fee. No surprise invoices.
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`flex flex-col rounded-2xl bg-white p-8 ${
                  p.highlight ? "ring-2 ring-[#040405]" : "ring-1 ring-gray-200"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                  {p.highlight && (
                    <span className="rounded-full bg-malachite px-3 py-1 text-xs font-semibold">
                      Most venues choose
                    </span>
                  )}
                </div>
                <p className="mt-2 text-gray-700">{p.summary}</p>
                <p className="mt-6 font-display">
                  <span className="text-5xl font-bold tracking-tight">£{p.price}</span>
                  <span className="text-gray-600"> a month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-gray-200 pt-6">
                  <li className="flex gap-3 font-semibold">
                    <Check className="h-5 w-5 shrink-0 text-malachite-deep" aria-hidden="true" />
                    {p.changes}
                  </li>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="h-5 w-5 shrink-0 text-malachite-deep" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`mt-8 h-12 rounded-full text-base font-semibold ${
                    p.highlight
                      ? "bg-[#040405] text-white hover:bg-board"
                      : "bg-white text-[#040405] ring-1 ring-[#040405]/20 hover:bg-mist"
                  }`}
                >
                  <a href="#contact">Start with {p.name}</a>
                </Button>
              </article>
            ))}
          </div>
          <ul className="mt-8 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
            {packageTerms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hospitality calendar */}
      <section id="calendar" className="scroll-mt-24 bg-board py-24 text-white">
        <div className="container max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-malachite">
            The hospitality calendar
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-[-0.02em]">
            We remind you before the busy dates, not after.
          </h2>
          <p className="mt-4 max-w-xl text-white/75">
            Your site is ready for every big weekend because we plan the year with you.
          </p>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {calendar.map((c) => (
              <li key={c.month} className="border-t border-dashed border-board-line pt-5">
                <span className="font-chalk text-3xl text-malachite">{c.month}</span>
                <p className="mt-2 text-white/85">{c.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="scroll-mt-24 py-24">
        <div className="container max-w-4xl">
          <Eyebrow>Why Savv8</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em]">
            Not a one-off build that goes out of date.
          </h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b-2 border-[#040405]">
                  <th scope="col" className="py-3 pr-4">
                    <span className="sr-only">Compared</span>
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-gray-600">A typical web agency</th>
                  <th scope="col" className="py-3 font-display font-bold">Savv8</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.label} className="border-b border-gray-200">
                    <th scope="row" className="py-4 pr-4 font-medium">{r.label}</th>
                    <td className="py-4 pr-4 text-gray-600">{r.agency}</td>
                    <td className="py-4 font-semibold">{r.savv8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-24">
        <div className="container max-w-3xl">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em]">Before you sign</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-gray-300">
                <AccordionTrigger className="text-left font-display text-lg font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-gray-700">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-24">
        <div className="container grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Free website check</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em]">
              See what your customers see.
            </h2>
            <p className="mt-4 text-gray-700">
              We'll go through your website and Google listing with you on your phone and show you
              what's costing you bookings. It's free and there's no hard sell.
            </p>
            <p className="mt-6 text-gray-700">
              Prefer email?{" "}
              <a
                className="font-semibold text-malachite-deep underline underline-offset-4"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Read more <Link to="/about" className="underline underline-offset-4">about Savv8</Link>.
            </p>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
};

export default Home;
