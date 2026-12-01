import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Router from "./Router";
import useLenis from "../hooks/useLenis";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import InteractiveCursor from "../components/common/InteractiveCursor";
import { ReaderCartProvider } from "../components/sections/home/GlobalPublishers/Readers/ReaderCartProvider";

export default function App() {
  useLenis();
  const { pathname } = useLocation();
  const isStandalonePortal =
    pathname === "/ai-coo" ||
    pathname.startsWith("/publishers/author/") ||
    pathname.startsWith("/publishers/readers");

  useEffect(() => {
    const scrollToTop = () => {
      if (window.__igbnLenis) {
        window.__igbnLenis.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollToTop();
    // Re-apply after AnimatePresence exit/enter transition settles
    const timer = setTimeout(scrollToTop, 180);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
    <InteractiveCursor />
      {!isStandalonePortal && <Navbar />}

      <ReaderCartProvider>
        <Router />
      </ReaderCartProvider>

      {!isStandalonePortal && <Footer />}
    </>
  );
}
