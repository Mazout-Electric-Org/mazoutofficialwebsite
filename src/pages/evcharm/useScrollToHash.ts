import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * The global ScrollToTop runs before a lazy page's chunk has rendered, so a link like
 * /evcharm#contact coming from another route can't find its target yet. Retry once the
 * page has mounted.
 */
export const useScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
