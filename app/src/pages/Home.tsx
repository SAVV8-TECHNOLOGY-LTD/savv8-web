import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Cta from "@/components/Cta";
import CheckReport from "@/components/CheckReport";
import CheckContact from "@/components/CheckContact";
import MobileCheckBar from "@/components/MobileCheckBar";
import pubBar from "@/assets/photos/pub-bar.webp";
import cafeOwner from "@/assets/photos/cafe-owner.webp";
import {
  checkCovers,
  contact,
  homeFaqs,
  homeHero,
  included,
  sectorBySlug,
  sectors,
  websiteCheck,
} from "@/content/site";

const steps = [
  { title: "We check your current site", body: "Free: we go through your website and Google listing with you, on your phone, and show you what's out of date or broken." },
  { title: "Send us what you've got", body: "Logo, photos, prices, opening hours, and how customers get in touch or book." },
  { title: "We build and launch", body: "Your new site goes live on your own domain, and we tidy up your Google listing." },
  { title: "Message us changes", body: "New prices, new hours, a new offer: send it over and we update it for you." },
];


const Home = () => {
  const [featured, ...others] = sectors;
  // A type picked in the chooser pre-fills the form at the bottom of this page.
  const [params] = useSearchParams();
  const chosen = sectorBySlug(params.get("type"));

  return (
    <div className="text-ink">
      {/* Hero */}
      <section id="hero" className="overflow-hidden pt-[104px] md:pt-32" aria-labelledby="hero-title">
        <div className="wrap grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
          <div>
            <h1 id="hero-title" className="display-1 rise-text">
              {homeHero.title.map((line, i) => (
                <span key={line} className={i === 0 ? "block" : "sm:block"}>
                  {line}
                  {i < homeHero.title.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="lede rise mt-7 max-w-[30rem] text-stone" style={{ ["--d" as string]: "120ms" }}>
              {homeHero.lede}
            </p>
            <div
              className="rise mt-9 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7"
              style={{ ["--d" as string]: "220ms" }}
            >
              <Cta to="#contact" className="w-full sm:w-auto">
                {websiteCheck.cta}
              </Cta>
              <a
                href="#sectors"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-md text-[15px] font-semibold text-ink underline decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                Or find your type of business
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* A real business, and an example of what the free check finds and what we fix */}
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            {/* On phones the check card is the visual; the photo joins it from sm up */}
            <div className="relative ml-auto hidden w-[70%] sm:block">
              <img
                src={cafeOwner}
                alt="A café owner smiling behind her counter"
                width={1000}
                height={563}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[28px] object-cover object-[45%_center]"
              />
            </div>
            <CheckReport
              delay={350}
              className="relative w-full sm:-mt-[62%] sm:mr-auto sm:w-[88%] sm:max-w-[360px] lg:absolute lg:-left-4 lg:top-1/2 lg:mt-0 lg:w-[62%] lg:-translate-y-1/2 xl:max-w-[380px]"
            />
          </div>
        </div>
      </section>

      {/* Sector chooser: pubs get their own page; every other type fills in the form below */}
      <section
        id="sectors"
        className="on-dark scroll-mt-20 bg-pine py-20 text-white md:py-28"
        aria-labelledby="sectors-title"
      >
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="flex flex-col">
            <h2 id="sectors-title" className="display-2 max-w-[14ch]">
              What kind of business are you?
            </h2>
            <p className="lede mt-5 max-w-md text-pine-soft">
              Pubs, bars and restaurants have their own page with prices. For anything else, pick your type and
              the form below is ready for you.
            </p>
            <Link
              to={featured.href!}
              className="group relative mt-10 flex min-h-[300px] flex-1 flex-col justify-end overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:min-h-[340px] sm:p-8"
            >
              <img
                src={pubBar}
                alt=""
                width={1100}
                height={1650}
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
                  See the pub page
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </div>

          <div className="lg:pt-2">
            <h3 className="text-sm font-semibold text-white">Everyone else</h3>
            <ul className="mt-4 border-t border-pine-line">
              {others.map((s) => (
                <li key={s.slug} className="border-b border-pine-line">
                  <Link
                    to={{ search: `?type=${s.slug}`, hash: "#contact" }}
                    replace
                    preventScrollReset
                    className="group -mx-3 grid grid-cols-[1fr_auto] items-center gap-x-5 rounded-2xl px-3 py-5 transition-colors hover:bg-pine-raised sm:py-6"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-xl font-medium tracking-[-0.01em]">{s.name}</span>
                      <span className="mt-1 block text-pine-soft">{s.blurb}</span>
                      <span className="sr-only">: book a free website check</span>
                    </span>
                    <span className="flex items-center gap-3 text-sm font-semibold">
                      <span className="hidden whitespace-nowrap sm:inline">Book a check</span>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      >
                        <ArrowDown className="h-[18px] w-[18px]" strokeWidth={2.25} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The problem in one line, then what the check looks at and what we do about it */}
      <section className="py-24 md:py-32" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display-2 max-w-[24ch]">
            Customers check you online before they visit.{" "}
            <span className="text-stone">When your website is old or broken, they go somewhere else.</span>
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="font-display text-xl font-medium">What the free check looks at</h3>
              <dl className="mt-4 border-t border-border">
                {checkCovers.map((c) => (
                  <div key={c.title} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="text-[17px] font-medium leading-snug">{c.title}</dt>
                    <dd className="text-stone [text-wrap:pretty]">{c.body}</dd>
                  </div>
                ))}
              </dl>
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
              <li key={s.title} className="flex flex-col bg-white p-6 sm:p-7 md:p-8">
                <span
                  className="font-display text-3xl font-medium leading-none tracking-[-0.03em] text-malachite-deep sm:text-4xl"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.01em] sm:mt-10">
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
              Exact prices for pubs, bars and restaurants are on{" "}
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
            {homeFaqs.map((f) => (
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

      <CheckContact defaultType={chosen?.name} />

      <MobileCheckBar after="hero" until="contact" />
    </div>
  );
};

export default Home;
