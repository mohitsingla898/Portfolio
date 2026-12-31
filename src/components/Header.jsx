import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { profile } from "../data/profile.js";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap.js";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const root = useRef(null);
  const menuButton = useRef(null);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    LINKS.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: id === "contact" ? "max" : "bottom 45%",
        onToggle: (self) => setActive((current) => (self.isActive ? id : current === id ? "" : current)),
        // At the very end of the page a trigger counts as passed
        onLeave: () => id === "contact" && setActive(id),
      });
    });
    gsap.fromTo(
      ".header__progress",
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    );
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current.focus();
    };
    const onPress = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header className="header" ref={root} data-open={open || undefined}>
      <div className="header__bar">
        <a className="header__name" href="#top">
          <span className="header__logo" aria-hidden="true">
            <Icon name="code" size={18} />
          </span>
          {profile.name}
        </a>
        <nav className="header__nav" id="site-menu" aria-label="Main">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <button
          className="icon-button header__menu"
          type="button"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
        <span className="header__progress" aria-hidden="true" />
      </div>
    </header>
  );
}
