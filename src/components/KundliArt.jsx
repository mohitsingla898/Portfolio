// The frame of a North Indian kundli: twelve houses inside a square. The lines draw in on scroll.
export default function KundliArt() {
  return (
    <svg className="kundli" viewBox="0 0 320 320" aria-hidden="true">
      <circle className="kundli__orbit" cx="160" cy="160" r="152" />
      <g className="kundli__lines">
        <path pathLength="1" d="M56 56h208v208H56Z" />
        <path pathLength="1" d="M56 56 264 264" />
        <path pathLength="1" d="M264 56 56 264" />
        <path pathLength="1" d="M160 56 264 160 160 264 56 160Z" />
      </g>
      <g className="kundli__planets">
        <circle cx="160" cy="104" r="6" />
        <circle cx="108" cy="78" r="4" />
        <circle cx="216" cy="160" r="5" />
        <circle cx="80" cy="212" r="4" />
        <circle cx="172" cy="216" r="4" />
        <circle cx="238" cy="112" r="4" />
      </g>
    </svg>
  );
}
