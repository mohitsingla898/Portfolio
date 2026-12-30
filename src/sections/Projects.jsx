import { useRef } from "react";
import Icon from "../components/Icon.jsx";
import KundliArt from "../components/KundliArt.jsx";
import Mark from "../components/Mark.jsx";
import { projects } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

// Same condition as the sticky rule in sections.css
const STACKED = "(min-width: 56rem) and (min-height: 42rem)";

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray(".stack__item");

      // Each card steps back as the next one slides over it
      mm.add(`${STACKED} and ${MOTION_OK}`, () => {
        items.slice(0, -1).forEach((item, i) => {
          gsap.to(item.firstElementChild, {
            scale: 0.93,
            "--shade": 0.5,
            ease: "none",
            scrollTrigger: { trigger: items[i + 1], start: "top bottom", end: "top 15%", scrub: true },
          });
        });
      });

      mm.add(MOTION_OK, () => {
        items.forEach((item) => {
          gsap.from(item.querySelector(".project__shot"), {
            y: 90,
            rotate: 3,
            ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "top 25%", scrub: 0.4 },
          });
        });
        gsap.from(".kundli__lines path", {
          strokeDashoffset: 1,
          ease: "none",
          stagger: 0.2,
          scrollTrigger: { trigger: items.at(-1), start: "top 70%", end: "top 10%", scrub: 0.4 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="section" id="projects" ref={root}>
      <h2 data-reveal>
        Five projects, live or <Mark>on GitHub</Mark>
      </h2>
      <ol className="stack">
        {projects.map(({ name, kind, text, points, stack, tint, image, alt, link }, i) => (
          <li className="stack__item" key={name} style={{ "--i": i }}>
            <article className="project" style={{ "--tint": tint }}>
              <div className="project__text">
                <p className="chip">{kind}</p>
                <h3>{name}</h3>
                <p className="project__lead">{text}</p>
                <ul className="checks">
                  {points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={14} />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="tags">
                  {stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </p>
                <a className="button" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <span className="sr-only">
                    {link.label.includes(name) ? "" : ` of ${name}`} (opens in a new tab)
                  </span>
                  <Icon name="out" size={18} />
                </a>
              </div>
              <div className="project__media">
                {image ? (
                  <img
                    className="project__shot"
                    src={image}
                    alt={alt}
                    width="1600"
                    height="1000"
                    loading="lazy"
                  />
                ) : (
                  <div className="project__shot project__shot--art">
                    <KundliArt />
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
