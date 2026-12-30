import Icon from "../components/Icon.jsx";
import Mark from "../components/Mark.jsx";
import { skills } from "../data/profile.js";

const ROUTE = [
  { logo: "react", name: "React.js", job: "Shows the screen" },
  { logo: "express", name: "Express.js", job: "Answers the request" },
  { logo: "node", name: "Node.js", job: "Runs the server" },
  { logo: "mongodb", name: "MongoDB", job: "Keeps the data" },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 data-reveal>
        The tools I <Mark>work with</Mark>
      </h2>
      <div className="skills">
        <div className="card route" data-reveal>
          <p className="card__title">One request through the MERN stack</p>
          <ol className="route__steps">
            {ROUTE.map(({ logo, name, job }, i) => (
              <li key={name} style={{ "--i": i }}>
                <span className="route__node">
                  <Icon name={logo} size={28} />
                </span>
                <strong>{name}</strong>
                <span className="soft">{job}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="card card--accent languages" data-reveal>
          <p className="card__title">Languages</p>
          <ul>
            <li>
              <Icon name="python" size={44} />
              Python
            </li>
            <li>
              <Icon name="javascript" size={44} />
              JavaScript
            </li>
          </ul>
        </div>
        {skills.map(({ group, items }) => (
          <div className="card" key={group} data-reveal>
            <h3>{group}</h3>
            <ul className="chips">
              {items.map(({ name, logo }) => (
                <li key={name}>
                  <Icon name={logo ?? "code"} size={16} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
