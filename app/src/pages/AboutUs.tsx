import Cta from "@/components/Cta";
import pubWindows from "@/assets/photos/pub-windows.webp";
import { contact } from "@/content/site";

const principles = [
  {
    title: "Local businesses first",
    body: "We work with independent local businesses, starting with pubs, bars and restaurants, so we learn the busy dates, booking tools and questions your customers bring.",
  },
  {
    title: "Fixed monthly fees",
    body: "Three clear packages with written limits. You always know what you’re paying and what’s included.",
  },
  {
    title: "You own what matters",
    body: "Your domain is registered in your name, and your Google listing stays yours. We’re added as managers.",
  },
];

const AboutUs = () => (
  <div className="text-ink">
    <section className="bg-marigold pt-[68px] lg:pt-20" aria-labelledby="about-title">
      <div className="wrap grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <h1 id="about-title" className="display-1 max-w-[11ch]">
            Websites that keep up with your business.
          </h1>
          <p className="lede mt-7 max-w-xl font-medium">
            Savv8 builds and looks after websites for independent local businesses,
            starting with pubs, bars and restaurants in {contact.area}. Instead of a one-off build that goes out of date,
            every client gets their site, hosting, updates and Google listing care for one monthly fee.
          </p>
          <div className="mt-8">
            <Cta to="/contact" variant="ink">Book a free website check</Cta>
          </div>
        </div>
        <img
          src={pubWindows}
          alt="Warm light in the arched windows of a brick pub at night"
          width={900}
          height={1200}
          fetchPriority="high"
          className="aspect-[4/5] w-full border-[6px] border-ink object-cover"
        />
      </div>
    </section>
    <div className="pavement" />

    <section className="py-20 md:py-28" aria-labelledby="believe-title">
      <div className="wrap">
        <h2 id="believe-title" className="display-2 max-w-[21ch]">
          A business’s website should be as easy to change as the sign in the window.
        </h2>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-10">
          {principles.map((p) => (
            <li key={p.title} className="border-t-[3px] border-ink pt-5">
              <h3 className="display-3">{p.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-stone">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="bg-malachite py-20 md:py-24" aria-labelledby="about-cta-title">
      <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <h2 id="about-cta-title" className="display-2 max-w-[14ch]">
          Want to see what we’d change on your site?
        </h2>
        <div>
          <p className="lede max-w-md font-medium">
            The website check is free, and we’ll do it with you on your phone. No hard sell.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Cta to="/contact" variant="ink">Book a free website check</Cta>
            <Cta to="/#sectors" variant="outline">Find your business</Cta>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default AboutUs;
