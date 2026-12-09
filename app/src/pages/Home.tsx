import { Link } from "react-router-dom";
import { ArrowUpRight, Check, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Cta from "@/components/Cta";
import ChangeRequestCard from "@/components/ChangeRequestCard";
import LeadForm from "@/components/LeadForm";
import pubBar from "@/assets/photos/pub-bar.webp";
import cafeOwner from "@/assets/photos/cafe-owner.webp";
import salonStylist from "@/assets/photos/salon-stylist.webp";
import tradesDrill from "@/assets/photos/trades-drill.webp";
import shopOwner from "@/assets/photos/shop-owner.webp";
import {
  contact,
  faqs,
  generalProblems,
  homeHero,
  included,
  sectors,
  websiteCheck,
} from "@/content/site";

const photos: Record<string, { src: string; alt: string; w: number; h: number }> = {
  "pubs-bars-restaurants": { src: pubBar, alt: "Regulars at the wooden bar of a traditional pub", w: 1100, h: 1650 },
  "cafes-takeaways": { src: cafeOwner, alt: "A café owner smiling behind her counter", w: 1000, h: 563 },
  "salons-beauty": { src: salonStylist, alt: "A stylist putting a cape on a client in a salon", w: 900, h: 600 },
  "trades-home-services": { src: tradesDrill, alt: "A tradesman using a drill on a timber wall", w: 900, h: 600 },
  "shops-retail": { src: shopOwner, alt: "A shop owner sitting among the clothes in her shop", w: 900, h: 601 },
};

const steps = [
  { title: "Book a free website check", body: "We show you what's out of date or broken on your current website and Google listing." },
  { title: "Send us what you've got", body: "Logo, photos, prices, opening hours, and how customers get in touch or book." },
  { title: "We build and launch", body: "Your new site goes live on your own domain, and we tidy up your Google listing." },
  { title: "Message us changes", body: "New prices, new hours, a new offer: send it over and we update it for you." },
];


// General questions only; hospitality-specific ones live on the pub page.
const generalFaqs = faqs.filter((f) => /domain|email|Where do you work/i.test(f.q));

const Home = () => {
  const [featured, ...rest] = sectors;
  const other = rest.find((s) => s.slug === "other")!;
  const others = rest.filter((s) => s.slug !== "other");

  return (
    <div className="text-ink">
      {/* Hero */}
      <section className="overflow-hidden pt-[104px] md:pt-32" aria-labelledby="hero-title">
        <div className="wrap grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
          <div>
            <h1 id="hero-title" className="display-1 rise">
              {homeHero.title.map((line, i) => (
                <span key={line} className={i === 0 ? "block" : "sm:block"}>
                  {line}
                  {i < homeHero.title.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="lede rise mt-7 max-w-[34rem] text-stone" style={{ ["--d" as string]: "120ms" }}>
              {homeHero.lede}
            </p>
            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ ["--d" as string]: "220ms" }}
            >
              <Cta to="#contact">{websiteCheck.cta}</Cta>
              <Cta to="#sectors" variant="outline">
                Find your type of business
              </Cta>
            </div>
            <p className="rise mt-4 text-[15px] text-stone" style={{ ["--d" as string]: "280ms" }}>
              {websiteCheck.pitch}
            </p>
          </div>

          {/* Photo collage with example change requests floating over it */}
          <div className="relative mx-auto w-full max-w-[560px] pb-28 pt-24 sm:pb-16 sm:pt-0 lg:max-w-none lg:pb-10">
            <div className="relative ml-auto w-[86%] sm:w-[78%]">
              <img
                src={cafeOwner}
                alt="A café owner smiling behind her counter"
                width={1000}
                height={563}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[28px] object-cover object-[45%_center]"
              />
            </div>
            <ChangeRequestCard
              business="Electrician"
              request="Please add Chelmsford and Braintree to the areas we cover."
              flipAt={1700}
              delay={450}
              className="absolute left-0 top-0 w-[82%] max-w-[320px] sm:top-10 lg:-left-6 lg:max-w-[280px] xl:max-w-[320px]"
            />
            <ChangeRequestCard
              business="Café"
              request="New winter menu is attached. Can it go up this week?"
              flipAt={2500}
              delay={650}
              className="absolute bottom-0 right-0 w-[82%] max-w-[320px] sm:bottom-2 lg:right-0 lg:max-w-[280px] xl:max-w-[320px]"
            />
          </div>
        </div>
      </section>

      {/* Sector chooser: the green band docks straight under the hero */}
      <section
        id="sectors"
        className="on-dark scroll-mt-20 bg-pine py-24 text-white md:py-28"
        aria-labelledby="sectors-title"
      >
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="sectors-title" className="display-2 max-w-[16ch]">
              What kind of business are you?
            </h2>
            <p className="lede max-w-md text-pine-soft lg:justify-self-end">
              Pick yours to see how we'd help. Not listed? Choose "Something else" and tell us about it.
            </p>
          </div>

          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
            <li className="md:col-span-2 lg:col-span-1 lg:row-span-2">
              <Link
                to={featured.href!}
                className="group relative flex h-full min-h-[360px] flex-col sm:min-h-[420px] justify-end overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-8"
              >
                <img
                  src={photos[featured.slug].src}
                  alt=""
                  width={photos[featured.slug].w}
                  height={photos[featured.slug].h}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" aria-hidden="true" />
                <span className="relative">
                  <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                    Full details and prices
                  </span>
                  <span className="display-3 mt-4 block">{featured.name}</span>
                  <span className="mt-2 block max-w-sm text-white/80">{featured.blurb}</span>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-malachite">
                    See how it works for you
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
            {others.map((s) => {
              const photo = photos[s.slug];
              return (
                <li key={s.slug}>
                  <Link
                    to={`/contact?type=${s.slug}`}
                    className="group flex h-full flex-row overflow-hidden rounded-[24px] bg-pine-raised sm:flex-col ring-1 ring-inset ring-pine-line transition-colors hover:bg-[#174634]"
                  >
                    {photo && (
                      <img
                        src={photo.src}
                        alt=""
                        width={photo.w}
                        height={photo.h}
                        loading="lazy"
                        className="w-28 shrink-0 object-cover sm:aspect-[16/9] sm:w-full"
                      />
                    )}
                    <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
                      <span className="font-display text-xl font-medium tracking-[-0.01em]">{s.name}</span>
                      <span className="mt-1.5 flex-1 text-[15px] text-pine-soft sm:mt-2 sm:text-base">{s.blurb}</span>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white sm:mt-5">
                        <span>
                          Talk to us<span className="hidden sm:inline"> about your business</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            to={`/contact?type=${other.slug}`}
            className="group mt-4 flex flex-col gap-4 rounded-[24px] p-6 ring-1 ring-inset ring-pine-line transition-colors hover:bg-pine-raised sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <span>
              <span className="font-display text-xl font-medium tracking-[-0.01em]">{other.name}?</span>
              <span className="mt-1 block text-pine-soft">{other.blurb}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-malachite">
              Talk to us about your business
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* The problem first (old or broken website), then what we do about it */}
      <section className="py-24 md:py-32" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display-2 max-w-[24ch]">
            Customers check you online before they visit.{" "}
            <span className="text-stone/70">
              When your website is old or broken, they go somewhere else.
            </span>
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="font-display text-xl font-medium">Sound familiar?</h3>
              <ul className="mt-4 border-t border-border">
                {generalProblems.map((p) => (
                  <li key={p.title} className="flex gap-4 border-b border-border py-5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FBE4E1] text-[#A3261A]">
                      <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[17px] font-medium leading-snug">{p.title}</span>
                      {p.examples && (
                        <span className="mt-3 flex flex-wrap gap-2">
                          {p.examples.map((e) => (
                            <span key={e} className="rounded-full bg-paper px-3 py-1 text-sm text-ink/80">
                              {e}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-medium">What we do about it</h3>
              <ul className="mt-4 border-t border-border">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-4 border-b border-border py-4 text-[17px] font-medium">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-malachite-tint text-malachite-deep">
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Cta to="#contact">{websiteCheck.cta}</Cta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so numbered */}
      <section id="how-it-works" className="scroll-mt-20 bg-paper py-24 md:py-32" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="display-2 max-w-[18ch]">
            No briefs, no jargon, no logins to remember.
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col bg-white p-7 md:p-8">
                <span
                  className="font-display text-4xl font-medium leading-none tracking-[-0.03em] text-malachite-deep"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-10 font-display text-xl font-medium tracking-[-0.01em]">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-stone">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="display-2">Good to know</h2>
            <p className="mt-5 max-w-sm text-stone">
              Prices and details for pubs, bars and restaurants are on{" "}
              <Link to={featured.href!} className="font-semibold text-malachite-deep underline">
                their own page
              </Link>
              . Anything else? Email{" "}
              <a className="font-semibold text-malachite-deep underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible className="border-t border-border">
            {generalFaqs.map((f) => (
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
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
