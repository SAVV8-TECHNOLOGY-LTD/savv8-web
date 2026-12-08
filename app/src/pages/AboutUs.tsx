import { Button } from "@/components/ui/button";
import { contact } from "@/content/site";
import { Eyebrow } from "./Home";

const principles = [
  {
    title: "Hospitality only",
    body: "We only work with pubs, bars and restaurants, so we know your busy dates, your booking systems and what your customers look for.",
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
  <div className="bg-white pt-28 pb-24 text-[#040405] md:pt-36">
    <div className="container max-w-4xl">
      <Eyebrow>About Savv8</Eyebrow>
      <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-[-0.03em]">
        Websites that keep up with your venue.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-700">
        Savv8 Technology Ltd builds and looks after websites for independent pubs, bars and
        restaurants, starting in {contact.area}. Instead of a one-off build that goes out of date, every
        client gets their site, hosting, updates and Google listing care for one monthly fee.
      </p>

      <ul className="mt-14 grid gap-8 sm:grid-cols-3">
        {principles.map((p) => (
          <li key={p.title} className="border-t-2 border-[#040405] pt-5">
            <h2 className="font-display text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-gray-700">{p.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 rounded-2xl bg-mist p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
        <p className="font-display text-2xl font-semibold">Want to see what we'd change on your site?</p>
        <Button
          asChild
          className="mt-5 h-12 shrink-0 rounded-full bg-[#040405] px-7 text-base font-semibold text-white hover:bg-board sm:mt-0"
        >
          <a href="/#contact">Book a free website check</a>
        </Button>
      </div>
    </div>
  </div>
);

export default AboutUs;
