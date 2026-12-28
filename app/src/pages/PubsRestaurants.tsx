import { useEffect } from "react";
import { Check } from "lucide-react";
import Cta from "@/components/Cta";
import CheckContact from "@/components/CheckContact";
import ExampleVenue from "@/components/ExampleVenue";
import Faq from "@/components/Faq";
import MobileCheckBar from "@/components/MobileCheckBar";
import { HeroShop, TextUs, useExampleShop } from "@/components/shop/TextUs";
import { pub } from "@/content/shops";
import {
  bookingTools,
  calendar,
  comparison,
  contact,
  customTier,
  websiteCheck,
  faqs,
  packageTerms,
  packages,
  problems,
  steps,
} from "@/content/site";

// Month each calendar entry starts in (0 = Jan), so the next busy date can be lit.
const calendarStart = [0, 2, 4, 5, 9, 11];
const thisMonth = new Date().getMonth();
const nextUp = Math.max(0, calendarStart.findIndex((m) => m >= thisMonth));

const fromPrice = Math.min(...packages.map((p) => p.price));

const PubsRestaurants = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = "Websites for pubs, bars and restaurants | Savv8";
    return () => {
      document.title = prev;
    };
  }, []);
  const example = useExampleShop(pub);

  return (
    <div className="text-ink">
      <section id="hero" aria-labelledby="hero-title">
        <div className="sky on-dark" data-time="evening">
          <div className="wrap sky-in">
            <div className="sky-copy">
              <h1 id="hero-title" className="display-1 pub-title">
                Your website, kept as current as your specials board.
              </h1>
              <p className="lede mt-6 max-w-[33rem] font-medium">
                Savv8 builds, hosts and updates websites for independent pubs, bars and restaurants in{" "}
                {contact.area}. One fixed monthly fee, from £{fromPrice} a month.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Cta to="#contact">{websiteCheck.cta}</Cta>
                <Cta to="#packages" variant="outline">See packages</Cta>
              </div>
            </div>
            <div className="sky-shop">
              <HeroShop example={example} paint="pub" />
            </div>
          </div>
          <div className="pavement" />
        </div>
        <TextUs example={example} />
      </section>

      <section id="problems" className="scroll-mt-16 bg-marigold py-20 md:py-28" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display-2 max-w-[24ch]">
            When the website is old or broken, they book somewhere else.
          </h2>
          <p className="lede mt-5 font-medium">Customers check you online before they visit. Sound familiar?</p>
          <ul className="notes">
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="how-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="how-title" className="display-2 max-w-[12ch]">From signed to live in about a week.</h2>
            <p className="lede mt-5 max-w-md text-stone">
              No briefs, no jargon, no logins to remember. You tell us about your venue, we do the rest.
            </p>
          </div>
          <ol className="border-t-[3px] border-ink">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[4rem_1fr] items-center gap-x-4 border-b-[3px] border-ink py-6 sm:grid-cols-[8rem_1fr] md:py-8">
                <span className="font-display text-[4.5rem] leading-[0.8] sm:text-[7rem]" style={{ fontWeight: 900, fontStretch: "110%" }} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="display-3">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[17px] text-stone">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="calendar" className="scroll-mt-16 bg-malachite pt-20 md:pt-28" aria-labelledby="calendar-title">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h2 id="calendar-title" className="display-2 max-w-[16ch]">We plan your year before the busy dates arrive.</h2>
            <p className="lede max-w-md font-medium">
              Your site is ready for every big weekend because we remind you before it, not after.
            </p>
          </div>
          <ol className="boards">
            {calendar.map((c, i) => (
              <li key={c.month} aria-current={i === nextUp ? "date" : undefined}>
                <span className="boards-month">{c.month}</span>
                <span className="boards-note">{c.note}</span>
                {i === nextUp && <span className="boards-next">Next up</span>}
              </li>
            ))}
          </ol>
        </div>
        <div className="pavement" />
      </section>

      <section id="packages" className="on-dark scroll-mt-16 bg-ink py-20 text-white md:py-28" aria-labelledby="packages-title">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h2 id="packages-title" className="display-2 max-w-[15ch]">One fixed monthly fee. No surprise invoices.</h2>
            <p className="lede max-w-md">
              Three packages with written limits, so you always know what you pay and what’s included.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
            {packages.map((p) => {
              const hi = p.highlight;
              return (
                <article
                  key={p.name}
                  aria-labelledby={`pkg-${p.name}`}
                  className={`flex flex-col rounded-[14px] p-7 md:p-8 ${hi ? "bg-malachite text-ink [--focus:#040405]" : "border-[3px] border-white"}`}
                >
                  <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h3 id={`pkg-${p.name}`} className="display-3">{p.name}</h3>
                    {hi && <span className="rounded-[6px] bg-ink px-2.5 py-1 text-sm font-semibold text-white">Best for most venues</span>}
                  </div>
                  <p className="mt-6 flex flex-wrap items-end gap-3">
                    <span className="font-display text-[5.25rem] leading-[0.78]" style={{ fontWeight: 900, fontStretch: "88%" }}>£{p.price}</span>
                    <span className="whitespace-nowrap font-semibold">a month</span>
                  </p>
                  <p className="mt-6 text-[17px]">{p.summary}</p>
                  <ul className={`mt-6 flex-1 space-y-3 border-t-2 pt-6 ${hi ? "border-ink" : "border-white"}`}>
                    {[p.changes, ...p.features].map((f, i) => (
                      <li key={f} className={`flex gap-3 ${i === 0 ? "font-semibold" : ""}`}>
                        <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Cta to="#contact" variant={hi ? "ink" : "light"} className="mt-8 w-full">Start with {p.name}</Cta>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <h3 className="display-3">Terms for every monthly package</h3>
            <ul className="grid list-disc gap-x-12 gap-y-3 pl-5 sm:grid-cols-2">
              {packageTerms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          {/* Quoted tier: kept below the three packages, which stay the main offer */}
          <article aria-labelledby="pkg-custom" className="mt-14 grid gap-8 border-t-[3px] border-white pt-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <h3 id="pkg-custom" className="display-2">
                {customTier.name}: <span className="lowercase">{customTier.price}</span>
              </h3>
              <p className="mt-4 max-w-md text-[17px]">{customTier.summary}</p>
              <p className="mt-2 max-w-md text-[17px]">{customTier.pricing}</p>
              <Cta to="#contact" variant="outline" className="mt-7">{customTier.cta}</Cta>
            </div>
            <ul className="grid content-start gap-3.5 text-[17px]">
              {customTier.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="compare" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="compare-title">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="compare-title" className="display-2 max-w-[13ch]">Not a <span className="whitespace-nowrap">one-off</span> build that goes out of date.</h2>
          {/* Phones: one row per comparison, Savv8 answer highlighted */}
          <dl className="grid gap-3 sm:hidden">
            {comparison.map((r) => (
              <div key={r.label} className="rounded-[10px] bg-paper p-5">
                <dt className="text-lg font-semibold">{r.label}</dt>
                <dd className="mt-3 text-sm text-stone">
                  <span className="font-medium text-ink/70">Typical agency: </span>
                  {r.agency}
                </dd>
                <dd className="mt-2 rounded-[6px] bg-malachite px-3 py-2 font-semibold">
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
                    className="rounded-t-[10px] bg-malachite px-5 pb-4 pt-5 text-xl font-semibold"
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
                      <th scope="row" className="border-t border-ink py-5 pr-4 align-top font-medium">
                        {r.label}
                      </th>
                      <td className="border-t border-ink py-5 pr-4 align-top text-stone">{r.agency}</td>
                      <td
                        className={`border-t border-ink bg-malachite px-5 py-5 align-top font-semibold ${
                          last ? "rounded-b-[10px]" : ""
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

      {/* What a site includes, with an honest note where case studies will go */}
      <section className="bg-blush py-20 md:py-28" aria-labelledby="work-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <ExampleVenue />
          <div>
            <h2 id="work-title" className="display-2 max-w-[15ch]">Built for the questions customers actually ask.</h2>
            <p className="lede mt-5 max-w-lg">
              Are you open? What’s on the menu? Can I book? Every Savv8 site answers those first, and works
              properly on a phone.
            </p>
            <h3 className="mt-8 font-semibold">Works with the booking tools venues already use</h3>
            <p className="mt-1 text-[17px]">{bookingTools.slice(0, -1).join(", ")}, or a simple enquiry form.</p>
            <div className="mt-8 border-t-[3px] border-ink pt-5">
              <h3 className="font-semibold">Case studies coming soon</h3>
              <p className="mt-1 max-w-lg text-[17px]">
                Savv8 is new. We’ll show real venues here, with their permission, once their sites are live. Until
                then, the free website check is the best way to see how we work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Faq
        title="Before you sign"
        items={faqs}
        intro={
          <>
            Anything else? Email{" "}
            <a className="font-semibold text-ink underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </>
        }
      />

      <CheckContact businessType="Pubs, bars and restaurants" />
      <MobileCheckBar after="hero" until="contact" />
    </div>
  );
};

export default PubsRestaurants;
