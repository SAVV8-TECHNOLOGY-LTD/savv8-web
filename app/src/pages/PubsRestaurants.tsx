import { useEffect } from "react";
import { Check, Minus, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Cta from "@/components/Cta";
import HeroCollage from "@/components/HeroCollage";
import ExampleVenue from "@/components/ExampleVenue";
import LeadForm from "@/components/LeadForm";
import menuOrder from "@/assets/photos/menu-order.webp";
import chefPlating from "@/assets/photos/chef-plating.webp";
import {
  bookingTools,
  calendar,
  comparison,
  contact,
  customTier,
  websiteCheck,
  faqs,
  keptCurrent,
  packageTerms,
  packages,
  problems,
  steps,
} from "@/content/site";

// Month each calendar entry starts in (0 = Jan), so the next busy date can be lit.
const calendarStart = [0, 2, 4, 5, 9, 11];
const thisMonth = new Date().getMonth();
const nextUp = Math.max(0, calendarStart.findIndex((m) => m >= thisMonth));

const PubsRestaurants = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = "Websites for pubs, bars and restaurants | Savv8";
    return () => {
      document.title = prev;
    };
  }, []);


  return (
    <div className="text-ink">
      {/* Hero */}
      <section className="overflow-hidden pt-[104px] md:pt-32" aria-labelledby="hero-title">
        <div className="wrap grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
          <div>
            <h1 id="hero-title" className="display-1 rise max-w-[11ch]">
              Your website, kept as current as your specials board.
            </h1>
            <p className="lede rise mt-7 max-w-[34rem] text-stone" style={{ ["--d" as string]: "120ms" }}>
              Savv8 builds, hosts and updates websites for independent pubs, bars and restaurants in{" "}
              {contact.area}. One fixed monthly fee. You run the venue; send us the changes.
            </p>
            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ ["--d" as string]: "220ms" }}
            >
              <Cta to="#contact">Book a free website check</Cta>
              <Cta to="#packages" variant="outline">
                See packages
              </Cta>
            </div>
            <p className="rise mt-4 text-[15px] text-stone" style={{ ["--d" as string]: "280ms" }}>
              {websiteCheck.pitch}
            </p>
            <div className="mt-12 border-t border-border pt-5">
              <p className="text-sm font-medium text-stone">What we keep up to date for you</p>
              <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-2 font-display text-lg font-medium tracking-[-0.01em]">
                {keptCurrent.map((k, i) => (
                  <li key={k} className="flex items-center gap-1">
                    {k}
                    {i < keptCurrent.length - 1 && (
                      <span className="px-1.5 text-malachite-deep" aria-hidden="true">/</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <HeroCollage />
        </div>

        {/* Tools strip: what we connect to, not who we work for */}
        <div className="border-y border-border bg-paper">
          <div className="wrap flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
            <p className="max-w-[15rem] shrink-0 text-sm font-medium text-stone">
              Works with the booking tools venues already use
            </p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 font-display text-xl font-medium tracking-[-0.01em] text-ink/80 md:text-2xl">
              {bookingTools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The problem, said plainly */}
      <section id="problems" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="problems-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <img
            src={menuOrder}
            alt="A server holding a notepad and a menu"
            width={700}
            height={1050}
            loading="lazy"
            className="hidden aspect-[3/4] w-full rounded-[28px] object-cover lg:block"
          />
          <div>
            <h2 id="problems-title" className="display-2 max-w-[22ch]">
              Customers check you online before they visit.{" "}
              <span className="text-stone/70">
                When the website is old or broken, they book somewhere else.
              </span>
            </h2>
            <p className="mt-10 font-display text-xl font-medium">Sound familiar?</p>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {problems.map((p) => (
                <li key={p} className="flex gap-4 border-t border-border py-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FBE4E1] text-[#A3261A]">
                    <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[17px] font-medium leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so the numbers carry meaning */}
      <section
        id="how-it-works"
        className="on-dark scroll-mt-20 bg-pine py-24 text-white md:py-32"
        aria-labelledby="how-title"
      >
        <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="how-title" className="display-2 max-w-[14ch]">
              From signed to live in about a week.
            </h2>
            <p className="lede mt-6 max-w-md text-pine-soft">
              No briefs, no jargon, no logins to remember. You tell us about your venue, we do the rest.
            </p>
            <img
              src={chefPlating}
              alt="A cook plating burgers and salads at the pass"
              width={900}
              height={600}
              loading="lazy"
              className="mt-10 hidden aspect-[3/2] w-full rounded-[28px] object-cover lg:block"
            />
          </div>
          <ol className="border-t border-pine-line">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-pine-line py-8 sm:grid-cols-[5rem_1fr] md:py-10"
              >
                <span
                  className="font-display text-3xl font-medium leading-none tracking-[-0.03em] text-lime sm:text-4xl"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display-3">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-pine-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hospitality calendar */}
      <section id="calendar" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="calendar-title">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="calendar-title" className="display-2 max-w-[18ch]">
              We plan your year before the busy dates arrive.
            </h2>
            <p className="lede max-w-md text-stone lg:justify-self-end">
              Your site is ready for every big weekend because we remind you before it, not after.
            </p>
          </div>
          <ol className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {calendar.map((c, i) => {
              const lit = i === nextUp;
              return (
                <li
                  key={c.month}
                  aria-current={lit ? "date" : undefined}
                  className={`flex min-h-[130px] flex-col justify-between rounded-[24px] p-5 sm:min-h-[200px] sm:p-7 ${
                    lit ? "bg-lime" : "bg-paper"
                  }`}
                >
                  <span className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between">
                    <span className="font-display text-4xl font-medium leading-none tracking-[-0.04em] sm:text-5xl md:text-6xl">
                      {c.month}
                    </span>
                    {lit && (
                      <span className="whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-lime">Next up</span>
                    )}
                  </span>
                  <p className="mt-5 max-w-[24ch] text-[15px] font-medium leading-snug sm:mt-8 sm:text-[17px]">{c.note}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="on-dark scroll-mt-20 bg-ink py-24 text-white md:py-32"
        aria-labelledby="packages-title"
      >
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="packages-title" className="display-2 max-w-[16ch]">
              One fixed monthly fee. No surprise invoices.
            </h2>
            <p className="lede max-w-md text-white/70 lg:justify-self-end">
              Three packages with written limits, so you always know what you pay and what's included.
            </p>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {packages.map((p) => {
              const hi = p.highlight;
              return (
                <article
                  key={p.name}
                  aria-labelledby={`pkg-${p.name}`}
                  className={`flex flex-col rounded-[28px] p-8 md:p-9 ${
                    hi ? "bg-malachite text-ink" : "bg-[#121314] text-white ring-1 ring-inset ring-white/10"
                  }`}
                >
                  <div className="flex min-h-8 items-center justify-between gap-3">
                    <h3 id={`pkg-${p.name}`} className="font-display text-2xl font-medium tracking-[-0.02em]">
                      {p.name}
                    </h3>
                    {hi && (
                      <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-malachite">
                        Best for most venues
                      </span>
                    )}
                  </div>
                  <p className={`mt-2 ${hi ? "text-ink/75" : "text-white/65"}`}>{p.summary}</p>
                  <p className="mt-8 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-medium leading-none tracking-[-0.045em] tabular-nums">
                      £{p.price}
                    </span>
                    <span className={hi ? "text-ink/75" : "text-white/65"}>a month</span>
                  </p>
                  <ul
                    className={`mt-8 flex-1 space-y-3.5 border-t pt-7 ${
                      hi ? "border-ink/15" : "border-white/10"
                    }`}
                  >
                    <li className="flex gap-3 font-semibold">
                      <Check
                        className={`mt-0.5 h-5 w-5 shrink-0 ${hi ? "text-ink" : "text-malachite"}`}
                        aria-hidden="true"
                      />
                      {p.changes}
                    </li>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check
                          className={`mt-0.5 h-5 w-5 shrink-0 ${hi ? "text-ink" : "text-malachite"}`}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Cta to="#contact" variant={hi ? "ink" : "light"} className="mt-9 w-full">
                    Start with {p.name}
                  </Cta>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_2fr]">
            <h3 className="font-display text-xl font-medium">Every monthly package includes</h3>
            <ul className="grid gap-x-10 gap-y-4 text-white/75 sm:grid-cols-2">
              {packageTerms.map((t) => (
                <li key={t} className="flex gap-3">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Quoted tier: kept below the three packages, which stay the main offer */}
          <article
            aria-labelledby="pkg-custom"
            className="mt-12 grid gap-8 rounded-[28px] p-8 ring-1 ring-inset ring-white/15 md:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14"
          >
            <div>
              <p className="font-display text-xl font-medium text-white/70">Need more?</p>
              <h3 id="pkg-custom" className="mt-2 flex items-baseline gap-3 font-display text-3xl font-medium tracking-[-0.02em]">
                {customTier.name}
                <span className="text-lg text-white/60">{customTier.price}</span>
              </h3>
              <p className="mt-3 max-w-md text-white/75">{customTier.summary}</p>
              <p className="mt-2 max-w-md text-sm text-white/60">{customTier.pricing}</p>
              <Cta to="#contact" variant="outline-dark" className="mt-7">
                {customTier.cta}
              </Cta>
            </div>
            <ul className="grid content-start gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {customTier.features.map((f) => (
                <li key={f} className="flex gap-3 text-white/85">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-malachite" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="compare-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="compare-title" className="display-2 max-w-[14ch]">
            Not a one-off build that goes out of date.
          </h2>
          {/* Phones: one row per comparison, Savv8 answer highlighted */}
          <dl className="grid gap-3 sm:hidden">
            {comparison.map((r) => (
              <div key={r.label} className="rounded-[20px] bg-paper p-5">
                <dt className="font-display text-lg font-medium">{r.label}</dt>
                <dd className="mt-3 text-sm text-stone">
                  <span className="font-medium text-ink/70">Typical agency: </span>
                  {r.agency}
                </dd>
                <dd className="mt-2 rounded-xl bg-malachite-tint px-3 py-2 font-semibold ring-1 ring-inset ring-malachite-deep/40">
                  <span className="sr-only">Savv8: </span>
                  {r.savv8}
                </dd>
              </div>
            ))}
          </dl>
          <div className="hidden sm:block">
            <table className="w-full border-separate border-spacing-0 text-left">
              <caption className="sr-only">How Savv8 compares with a typical web agency</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[28%] pb-4">
                    <span className="sr-only">Compared</span>
                  </th>
                  <th scope="col" className="pb-4 pr-4 font-medium text-stone">A typical web agency</th>
                  <th
                    scope="col"
                    className="rounded-t-[20px] bg-malachite-tint px-5 pb-4 pt-5 font-display text-xl font-medium"
                  >
                    Savv8
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r, i) => {
                  const last = i === comparison.length - 1;
                  return (
                    <tr key={r.label}>
                      <th scope="row" className="border-t border-border py-5 pr-4 align-top font-medium">
                        {r.label}
                      </th>
                      <td className="border-t border-border py-5 pr-4 align-top text-stone">{r.agency}</td>
                      <td
                        className={`border-t border-malachite-deep/15 bg-malachite-tint px-5 py-5 align-top font-semibold ${
                          last ? "rounded-b-[20px]" : ""
                        }`}
                      >
                        {r.savv8}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What a site includes + honest case-study slot */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="work-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <ExampleVenue />
          <div>
            <h2 id="work-title" className="display-2 max-w-[16ch]">
              Built for the questions customers actually ask.
            </h2>
            <p className="lede mt-6 max-w-lg text-stone">
              Are you open? What's on the menu? Can I book? Every Savv8 site answers those first, and
              works properly on a phone.
            </p>
            <div className="mt-10 rounded-[24px] border border-dashed border-ink/25 p-7">
              <p className="font-display text-xl font-medium">Case studies coming soon</p>
              <p className="mt-2 text-stone">
                Savv8 is new. We'll show real venues here, with their permission, once their sites are
                live. Until then, the free website check is the best way to see how we work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="display-2">Before you sign</h2>
            <p className="mt-5 max-w-sm text-stone">
              Anything else? Email{" "}
              <a className="font-semibold text-malachite-deep underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-border">
                <AccordionTrigger className="gap-6 py-6 text-left font-display text-xl font-medium tracking-[-0.01em] hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-stone">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 pb-24 md:pb-32" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="on-dark grid gap-10 rounded-[32px] bg-pine p-5 text-white sm:gap-12 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-14">
            <div>
              <h2 id="contact-title" className="display-2 max-w-[12ch]">
                See what your customers see.
              </h2>
              <p className="lede mt-6 max-w-md text-pine-soft">
                {websiteCheck.detail}
              </p>
              <p className="mt-8 text-pine-soft">
                Prefer email?{" "}
                <a className="font-semibold text-lime underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </p>
            </div>
            <div className="min-w-0 rounded-[24px] bg-white p-5 text-ink [--focus:#040405] sm:p-8">
              <LeadForm businessType="Pubs, bars and restaurants" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PubsRestaurants;
