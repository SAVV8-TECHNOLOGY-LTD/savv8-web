import { useLayoutEffect, useRef } from "react";

/** Widest letter spacing, in em. Short names are spaced out; long ones close up, then shrink. */
const OPEN = 0.2;
const TIGHT = 0.01;

/** Lettering spaced to fill its sign, the way a signwriter sets out a name on a fascia. */
const SignText = ({ children, className = "" }: { children: string; className?: string }) => {
  const box = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const t = text.current;
    if (!b || !t) return;

    const space = (em: number) => {
      t.style.letterSpacing = `${em}em`;
      // Letter spacing also falls after the last letter; take it off so the name sits in the middle.
      t.style.marginRight = `${-em}em`;
    };
    const fit = () => {
      const room = b.clientWidth;
      if (!room) return;
      t.style.fontSize = "";
      space(OPEN);
      if (t.offsetWidth <= room) return;
      let lo = TIGHT;
      let hi = OPEN;
      for (let i = 0; i < 6; i++) {
        const mid = (lo + hi) / 2;
        space(mid);
        if (t.offsetWidth > room) hi = mid;
        else lo = mid;
      }
      space(lo);
      if (t.offsetWidth > room) t.style.fontSize = `${Math.floor((room / t.offsetWidth) * 100)}%`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    return () => ro.disconnect();
  }, [children]);

  return (
    <span ref={box} className={`sign-text ${className}`}>
      <span ref={text}>{children}</span>
    </span>
  );
};

export default SignText;
