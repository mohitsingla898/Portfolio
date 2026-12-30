import { useRef } from "react";
import Icon from "../components/Icon.jsx";
import Mark from "../components/Mark.jsx";
import { profile } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".lit",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".statement", start: "top 78%", end: "bottom 55%", scrub: 0.4 },
          },
        );
        gsap.from(".count", {
          textContent: 0,
          duration: 1.6,
          ease: "power2.out",
          snap: { textContent: 0.1 },
          scrollTrigger: { trigger: ".count", start: "top 88%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="section" id="about" ref={root}>
      <h2 data-reveal>
        From a simple screen to a <Mark>working API</Mark>
      </h2>
      <div className="bento">
        <div className="card bento__wide" data-reveal>
          <p className="statement">
            {profile.about[0].split(" ").map((word, i) => (
              <span className="lit" key={i}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
        <div className="card card--accent bento__now" data-reveal>
          <p className="card__top">
            <span className="live-dot live-dot--dark" /> Right now
          </p>
          <div>
            <p className="card__big">MERN Stack Intern</p>
            <p>Bexo.ai, Mohali. Since January 2026.</p>
          </div>
        </div>
        <div className="card" data-reveal>
          <Icon name="cap" size={26} />
          <div>
            <p className="card__number">
              <span className="count">7.8</span>
            </p>
            <p className="soft">CGPA in B.Tech Computer Science, 2025</p>
          </div>
        </div>
        <div className="card" data-reveal>
          <Icon name="pin" size={26} />
          <div>
            <p className="card__title">{profile.location}</p>
            <p className="soft">Where I live and work</p>
          </div>
        </div>
        <div className="card" data-reveal>
          <Icon name="game" size={26} />
          <div>
            <p className="card__title">Video games</p>
            <p className="soft">What I do when I am not writing code</p>
          </div>
        </div>
      </div>
    </section>
  );
}
