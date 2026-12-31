import Mark from "../components/Mark.jsx";
import { achievements } from "../data/profile.js";

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <h2 data-reveal>
        Milestones worth <Mark>remembering</Mark>
      </h2>
      <div className="achievements">
        {achievements.map(({ year, title, detail }, index) => (
          <article className="achievement card" data-reveal key={title}>
            <div className="achievement__top">
              <span className="achievement__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="achievement__year">{year}</span>
            </div>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
