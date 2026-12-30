import { useRef } from "react";
import Mark from "../components/Mark.jsx";
import { timeline } from "../data/profile.js";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function Experience() {
  const list = useRef(null);

  // The line draws itself while scrolling, and each stop lights up as the line reaches it
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        list.current,
        { "--drawn": 0 },
        {
          "--drawn": 1,
          ease: "none",
          scrollTrigger: { trigger: list.current, start: "top 60%", end: "bottom 60%", scrub: true },
        },
      );
      gsap.utils.toArray(".entry", list.current).forEach((entry) => {
        entry.dataset.lit = "false";
        ScrollTrigger.create({
          trigger: entry,
          start: "top 57%",
          end: "max",
          onToggle: (self) => {
            entry.dataset.lit = self.isActive;
          },
        });
      });
      return () => gsap.utils.toArray(".entry", list.current).forEach((entry) => delete entry.dataset.lit);
    });
  });

  return (
    <section className="section" id="experience">
      <h2 data-reveal>
        Where I have <Mark>worked and trained</Mark>
      </h2>
      <ol className="timeline" ref={list}>
        {timeline.map(({ when, title, where, points }) => (
          <li className="entry" key={title}>
            <p className="entry__when" data-reveal>
              {when}
            </p>
            <div className="card entry__card" data-reveal>
              <h3>{title}</h3>
              <p className="entry__where">{where}</p>
              <ul className="entry__points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
