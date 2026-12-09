import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// On a new page, start at the top; if the URL has a #section, scroll to it once it has rendered.
const ScrollToTop = () => {
  // Keyed on every navigation, so picking a second business type on the home page
  // scrolls to the form again even though the #contact hash hasn't changed.
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      }, 0);
      return () => window.clearTimeout(id);
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
