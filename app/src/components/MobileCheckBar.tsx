import { useEffect, useState } from "react";
import Cta from "@/components/Cta";
import { websiteCheck } from "@/content/site";

type Props = {
  /** id of the hero section: the bar appears once it has scrolled away. */
  after: string;
  /** id of the section with the form: the bar hides while it (or the footer) is on screen. */
  until: string;
};

/**
 * A slim "Book a free website check" bar for phones, shown between the hero and the form,
 * where the header's button is folded into the menu. Hidden from lg up.
 */
const MobileCheckBar = ({ after, until }: Props) => {
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(after);
    const form = document.getElementById(until);
    const footer = document.querySelector("footer");
    if (!hero || !form || !("IntersectionObserver" in window)) return;

    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    heroIo.observe(hero);

    const visible = new Set<Element>();
    const endIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setAtForm(visible.size > 0);
    });
    endIo.observe(form);
    if (footer) endIo.observe(footer);

    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, [after, until]);

  const show = pastHero && !atForm;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-[transform,visibility] duration-300 ease-out lg:hidden ${
        show ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <Cta to={`#${until}`} className="w-full">
        {websiteCheck.cta}
      </Cta>
    </div>
  );
};

export default MobileCheckBar;
