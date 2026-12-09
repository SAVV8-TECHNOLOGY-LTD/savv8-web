import Cta from "@/components/Cta";
import pubWindows from "@/assets/photos/pub-windows.webp";
import barTaps from "@/assets/photos/bar-taps.webp";
import { contact } from "@/content/site";

const principles = [
  {
    title: "Local businesses first",
    body: "We work with independent local businesses, starting with pubs, bars and restaurants, so we learn the busy dates, booking tools and questions your customers bring.",
  },
  {
    title: "Fixed monthly fees",
    body: "Three clear packages with written limits. You always know what you're paying and what's included.",
  },
  {
    title: "You own what matters",
    body: "Your domain is registered in your name, and your Google listing stays yours. We're added as managers.",
  },
];


const AboutUs = () => (
  <div className="text-ink">
    <section className="pt-[104px] md:pt-32" aria-labelledby="about-title">
      <div className="wrap grid items-end gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
        <div>
          <h1 id="about-title" className="display-1 rise max-w-[12ch]">
            Websites that keep up with your business.
          </h1>
          <p className="lede rise mt-8 max-w-xl text-stone" style={{ ["--d" as string]: "120ms" }}>
            Savv8 Technology Ltd builds and looks after websites for independent local businesses,
            starting with pubs, bars and restaurants in {contact.area}. Instead of a one-off build that goes out of date,
            every client gets their site, hosting, updates and Google listing care for one monthly fee.
          </p>
          <div className="rise mt-9" style={{ ["--d" as string]: "220ms" }}>
            <Cta to="/contact">Book a free website check</Cta>
          </div>
        </div>
        <img
          src={pubWindows}
          alt="Warm light in the arched windows of a brick pub at night"
          width={900}
          height={1200}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-[28px] object-cover"
        />
      </div>
    </section>

    <section className="border-t border-border py-24 md:py-32" aria-labelledby="believe-title">
      <div className="wrap">
        <h2 id="believe-title" className="display-2 max-w-[22ch]">
          What we believe.{" "}
          <span className="text-stone/70">
            A business's website should be as easy to change as the sign in the window.
          </span>
        </h2>
        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p) => (
            <li key={p.title} className="border-t-2 border-ink pt-6">
              <h3 className="display-3">{p.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-stone">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="pb-24 md:pb-32" aria-labelledby="about-cta-title">
      <div className="wrap">
        <div className="on-dark grid overflow-hidden rounded-[32px] bg-pine text-white lg:grid-cols-2">
          <div className="p-6 sm:p-12 lg:p-14">
            <h2 id="about-cta-title" className="display-2 max-w-[14ch]">
              Want to see what we'd change on your site?
            </h2>
            <p className="lede mt-6 max-w-md text-pine-soft">
              The website check is free, and we'll do it with you on your phone. No hard sell.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta to="/contact">Book a free website check</Cta>
              <Cta to="/#sectors" variant="outline-dark">
                Find your business
              </Cta>
            </div>
          </div>
          <img
            src={barTaps}
            alt="A busy bar lined with beer taps and bottles"
            width={1200}
            height={800}
            loading="lazy"
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  </div>
);

export default AboutUs;
