import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "./gsap.js";

// [data-reveal] blocks fade up once as they enter the screen, and highlighter strokes draw themselves.
export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray("[data-reveal]", scope.current);
        gsap.set(items, { y: 36, autoAlpha: 0 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.09 }),
        });

        gsap.utils.toArray(".mark:not(.mark--auto)", scope.current).forEach((mark) => {
          gsap.fromTo(
            mark,
            { "--sweep": 0 },
            {
              "--sweep": 1,
              duration: 0.8,
              delay: 0.35,
              ease: "power2.inOut",
              scrollTrigger: { trigger: mark, start: "top 85%", once: true },
            },
          );
        });
      });
    },
    { scope },
  );
}
