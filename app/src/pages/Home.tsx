import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import Cta from "@/components/Cta";
import CheckContact from "@/components/CheckContact";
import Faq from "@/components/Faq";
import MobileCheckBar from "@/components/MobileCheckBar";
import FixShop from "@/components/shop/FixShop";
import { Street } from "@/components/shop/Street";
import { HeroShop, TextUs, useExampleShop } from "@/components/shop/TextUs";
import menuOrder from "@/assets/photos/menu-order.webp";
import { cafe } from "@/content/shops";
import {
  checkCovers,
  contact,
  homeFaqs,
  homeHero,
  homeSteps,
  included,
  sectorBySlug,
  sectors,
  websiteCheck,
} from "@/content/site";

const Home = () => {
  const [params] = useSearchParams();
  // A type picked on the street pre-fills the form at the bottom of this page.
  const chosen = sectorBySlug(params.get("type"));
  const example = useExampleShop(cafe);

  return (
    <div className="text-ink">
      <section id="hero" aria-labelledby="hero-title">
        <div className="sky">
          <div className="wrap sky-in">
            <div className="sky-copy">
              <h1 id="hero-title" className="display-1 hero-title">
                {homeHero.title.map((line) => (
                  <span key={line} className="hero-line">
                    {line}{" "}
                  </span>
                ))}
              </h1>
              <p className="lede mt-6 max-w-[29rem]">{homeHero.lede}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Cta to="#contact" variant="ink">{websiteCheck.cta}</Cta>
                <Cta to="#sectors" variant="outline">Find your business</Cta>
              </div>
            </div>
            <div className="sky-shop">
              <HeroShop example={example} paint="cafe" />
            </div>
          </div>
          <div className="pavement" />
        </div>
        <TextUs example={example} />
      </section>

      <section className="py-20 md:py-28" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display-2 max-w-[18ch]">
            Customers check you online before they visit.
          </h2>
          <p className="lede mt-5 max-w-xl text-stone">
            When your website is old or broken, they go somewhere else. Our free check shows you what they see.
          </p>
          <div className="mt-14">
            <FixShop />
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-14">
            <h3 className="display-3">Everything we look at</h3>
            <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {checkCovers.map((c) => (
                <div key={c.title}>
                  <dt className="font-medium">{c.title}</dt>
                  <dd className="mt-1 text-stone">{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="sectors" className="scroll-mt-16 bg-sage py-20 md:py-28" aria-labelledby="sectors-title">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h2 id="sectors-title" className="display-2">Which one’s yours?</h2>
            <p className="lede max-w-lg">
              Pubs, bars and restaurants have their own page with prices. For anything else, pick your shop and
              the form is ready for you.
            </p>
          </div>
          <div className="mt-14">
            <Street />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="display-2 max-w-[17ch]">No briefs, no jargon, no logins to remember.</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {homeSteps.map((s, i) => (
              <li key={s.title} className="border-t border-rule pt-6">
                <span className="figure text-[3.5rem]" aria-hidden="true">{i + 1}</span>
                <h3 className="display-3 mt-5">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-stone">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark bg-bottle py-20 text-white md:py-28" aria-labelledby="included-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <img
            src={menuOrder}
            alt="A waiter writing down an order beside a customer pointing at a menu"
            width={700}
            height={1050}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div>
            <h2 id="included-title" className="display-2 max-w-[13ch]">All of this, for one monthly fee.</h2>
            <ul className="mt-9 border-t border-white/30">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-4 border-b border-white/30 py-4 text-lg leading-snug">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-malachite" strokeWidth={2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Cta to="#contact" className="mt-9">{websiteCheck.cta}</Cta>
          </div>
        </div>
      </section>

      <Faq
        title="Good to know"
        items={homeFaqs}
        intro={
          <>
            Exact prices for pubs, bars and restaurants are on{" "}
            <Link to={sectors[0].href!} className="font-semibold text-ink underline">their own page</Link>. Anything
            else? Email{" "}
            <a className="font-semibold text-ink underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </>
        }
      />

      <CheckContact defaultType={chosen?.name} />
      <MobileCheckBar after="hero" until="contact" />
    </div>
  );
};

export default Home;
