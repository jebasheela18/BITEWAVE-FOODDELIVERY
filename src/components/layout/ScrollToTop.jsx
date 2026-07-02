import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls the window to the top on every PATHNAME change.
 * Does NOT scroll when only search params change (e.g. filter updates)
 * so in-page filter interactions remain smooth.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    // Only reset scroll when the actual page (pathname) changes
    if (prevPathname.current !== pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      prevPathname.current = pathname;
    }
  }, [pathname]);

  return null;
}
