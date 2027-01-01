import { useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import Mark from "../components/Mark.jsx";
import ParticleCanvas from "../components/ParticleCanvas.jsx";
import { profile, stages } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function Hero() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => window.matchMedia(MOTION_OK).matches);
  const stage = stages[index];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".hero__letter", { yPercent: 110, duration: 1.1, stagger: 0.035 }, 0.1)
          .from(".hero__fade", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.09 }, 0.35);
        gsap.to(".hero__text", {
          y: -70,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "15% top", end: "75% top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <ParticleCanvas shape={stage.shape} />
      <div className="hero__text">
        <p className="chip hero__fade">
          <span className="live-dot" />
          <span>Open to Full-Time MERN Roles — Ready to Relocate</span>
        </p>
        <div className="hero__identity hero__fade">
          <img className="hero__photo" src="/mohit.jpg" alt="Mohit Kumar" />
          <h1 aria-label={profile.name}>
            {profile.name.split(" ").map((word) => (
              <span className="hero__word" key={word} aria-hidden="true">
                {[...word].map((letter, i) => (
                  <span className="hero__letter" key={i}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>
        <p className="sr-only">{profile.intro}</p>
        <p className="hero__line hero__fade" aria-hidden="true">
          I work on{" "}
          <Mark key={stage.word} className="mark--auto">
            {stage.word}
          </Mark>
        </p>
        <div className="actions hero__fade">
          <a className="button" href="#projects">
            See the projects
            <Icon name="arrow" size={18} />
          </a>
          <a className="button button--quiet" href={profile.resume} download>
            Resume
            <Icon name="down" size={18} />
          </a>
        </div>
      </div>
      <div className="stages hero__fade" role="group" aria-label="What I work on">
        {stages.map(({ label, detail }, i) => (
          <button
            key={label}
            type="button"
            className="stage"
            aria-pressed={i === index}
            onClick={() => {
              setPlaying(false);
              setIndex(i);
            }}
          >
            <span className="stage__track">
              <span
                className={playing && i === index ? "stage__fill stage__fill--run" : "stage__fill"}
                onAnimationEnd={() => setIndex((index + 1) % stages.length)}
              />
            </span>
            <strong>{label}</strong>
            <span className="stage__detail">{detail}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
