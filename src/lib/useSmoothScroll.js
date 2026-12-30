import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MOTION_OK } from "./gsap.js";

// Lenis runs on GSAP's ticker, so scrolling and scroll animations share one clock.
export function useSmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      const raf = (time) => lenis.raf(time * 1000);

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    // Text widths change when the web fonts arrive, and so do the scroll positions
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, []);
}
