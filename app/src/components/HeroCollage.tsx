import pubBar from "@/assets/photos/pub-bar.webp";
import pintFireside from "@/assets/photos/pint-fireside.webp";
import ChangeRequestCard from "@/components/ChangeRequestCard";
import { packages } from "@/content/site";

const fromPrice = Math.min(...packages.map((p) => p.price));

/** The pub page's hero proof: a real pub, an example change request and the entry price. */
const HeroCollage = () => (
  <div className="relative mx-auto w-full max-w-[560px] pb-24 sm:pb-16 lg:max-w-none lg:pb-10">
    <div className="relative ml-auto w-[86%] sm:w-[78%]">
      <img
        src={pubBar}
        alt="Regulars at the wooden bar of a traditional pub"
        width={1100}
        height={1650}
        fetchPriority="high"
        className="aspect-[4/5] w-full rounded-[28px] object-cover"
      />
      <div className="absolute -left-4 top-8 hidden w-[42%] overflow-hidden rounded-[22px] border-[6px] border-white shadow-float sm:block lg:-left-[28%] lg:top-14">
        <img
          src={pintFireside}
          alt="A pint of ale on a table by an open fire"
          width={900}
          height={600}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
    </div>

    <ChangeRequestCard
      request="Can you add the Christmas menu and change Sunday to 12 till 9?"
      className="absolute bottom-0 left-0 w-[78%] max-w-[330px] sm:bottom-4 lg:-left-2"
    />

    <div
      className="rise absolute left-0 top-8 w-[44%] max-w-[210px] rounded-[22px] bg-lime p-5 text-ink shadow-float sm:bottom-10 sm:left-auto sm:right-0 sm:top-auto"
      style={{ ["--d" as string]: "700ms" }}
    >
      <p className="text-sm font-medium">From</p>
      <p className="font-display text-5xl font-medium leading-none tracking-[-0.04em]">£{fromPrice}</p>
      <p className="mt-1 text-sm font-medium">a month. Built, hosted and kept up to date.</p>
    </div>
  </div>
);

export default HeroCollage;
