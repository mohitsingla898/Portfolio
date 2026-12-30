import Icon from "./Icon.jsx";
import { skills } from "../data/profile.js";

const items = skills.flatMap(({ items }) => items).filter(({ name, logo }) => logo && name !== "JSX");

// A decorative band: the same names are listed as text in the Skills section.
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__set" key={copy}>
            {items.map(({ name, logo }) => (
              <span key={name}>
                <Icon name={logo} size={22} />
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
