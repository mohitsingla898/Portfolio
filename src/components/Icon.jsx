import { logos } from "../data/logos.js";

const LINES = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  out: "M7 17 17 7M8.500 7H17v8.500",
  down: "M12 4v12M6.500 11 12 16.500 17.500 11M5 20h14",
  up: "M12 20V5M6 11l6-6 6 6",
  check: "m5.500 12.500 4.200 4.200L18.500 8",
  copy: "M9 9h10v11H9zM5 15V4h10",
  pin: "M12 21s6.500-5.700 6.500-11a6.500 6.500 0 0 0-13 0c0 5.300 6.500 11 6.500 11ZM12 12.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400Z",
  cap: "M2.500 9.500 12 5l9.500 4.500L12 14 2.500 9.500ZM6.500 11.500V16c1.500 1.500 3.300 2.200 5.500 2.200s4-.7 5.500-2.200v-4.500M21.500 9.500V15",
  game: "M7.500 7h9a5 5 0 0 1 4.900 4l.8 4a2.600 2.600 0 0 1-4.600 2.100L15.800 15H8.200l-1.800 2.100A2.600 2.600 0 0 1 1.800 15l.8-4a5 5 0 0 1 4.900-4ZM8.500 9.500v3M7 11h3M15.500 10h.01M17 12h.01",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  db: "M4.500 6.500c0-1.700 3.400-3 7.500-3s7.500 1.300 7.500 3-3.400 3-7.500 3-7.500-1.300-7.500-3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3",
  code: "m8 7-5 5 5 5M16 7l5 5-5 5",
};

export default function Icon({ name, size = 20 }) {
  const logo = logos[name];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {logo ? (
        <path d={logo} fill="currentColor" />
      ) : (
        <path
          d={LINES[name]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.800"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
