import { useLayoutEffect, useRef } from "react";

const MIN = 50;
const MAX = 150;

/**
 * Lettering that stretches to fill its sign, the way a signwriter would fit a name to a board.
 * The typeface runs from 50% to 150% wide; a name too long even at 50% is made smaller.
 */
const SignText = ({ children, className = "" }: { children: string; className?: string }) => {
  const box = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const t = text.current;
    if (!b || !t) return;

    const fit = () => {
      const room = b.clientWidth;
      if (!room) return;
      t.style.fontSize = "";
      let lo = MIN;
      let hi = MAX;
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        t.style.fontStretch = `${mid}%`;
        if (t.offsetWidth > room) hi = mid;
        else lo = mid;
      }
      t.style.fontStretch = `${Math.floor(lo)}%`;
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
