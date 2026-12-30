import { useRef } from "react";
import Icon from "./Icon.jsx";
import { profile } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function Footer() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".footer__name span", {
          yPercent: 105,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 95%", end: "max", scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer className="footer" ref={root}>
      <div className="footer__row">
        <span>{profile.location}</span>
        <a href="#top">
          Back to top <Icon name="up" size={16} />
        </a>
      </div>
      <p className="footer__name" aria-hidden="true">
        {[...profile.name].map((letter, i) => (
          <span key={i}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
      </p>
    </footer>
  );
}
