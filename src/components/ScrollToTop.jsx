import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
  const { pathname } = useLocation(); // current route

  useEffect(() => {
    window.scrollTo(0, 0); // page top
  }, [pathname]); // route change হলে effect run হবে

  return null; // UI render করে না
}
