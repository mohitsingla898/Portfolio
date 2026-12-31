import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Mark from "../components/Mark.jsx";
import { profile } from "../data/profile.js";

export default function Contact() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied");
    } catch {
      setStatus("Could not copy, please select the address");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="contact" data-reveal>
        <div>
          <h2>
            Have a role or a project <Mark className="mark--ink">in mind?</Mark>
          </h2>
          <p className="contact__lead">Send me an email and tell me a little about it.</p>
          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="button button--ink" onClick={copyEmail}>
              <Icon name={status === "Copied" ? "check" : "copy"} size={18} />
              {status === "Copied" ? "Copied" : "Copy"}
              <span className="sr-only"> email</span>
            </button>
          </div>
          <p className={status && status !== "Copied" ? "contact__status" : "sr-only"} role="status">
            {status}
          </p>
        </div>
        <ul className="contact__links">
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" size={22} />
              <span>
                GitHub<small>mohitsingla898</small>
              </span>
              <Icon name="out" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={22} />
              <span>
                LinkedIn<small>Mohit Singla</small>
              </span>
              <Icon name="out" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" size={22} />
              <span>
                WhatsApp<small>+91 94630 58291</small>
              </span>
              <Icon name="out" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.resume} download>
              <Icon name="cap" size={22} />
              <span>
                Resume<small>One page, PDF</small>
              </span>
              <Icon name="down" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
