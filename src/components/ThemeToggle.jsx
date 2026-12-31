import { useEffect, useState } from "react";
import { toggleTheme, useTheme } from "../lib/theme.js";

export default function ThemeToggle() {
  const dark = useTheme() === "dark";
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    if (!pulling) return;
    const timer = window.setTimeout(() => setPulling(false), 520);
    return () => window.clearTimeout(timer);
  }, [pulling]);

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      data-pulling={pulling || undefined}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(event) => {
        setPulling(true);
        toggleTheme(event.currentTarget);
      }}
    >
      <svg className="lamp" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5v2" />
          <path d="M7.2 11.5h9.6l1.8 3.2H5.4l1.8-3.2Z" />
          <path d="M12 14.7v2.5" />
          {dark ? (
            <path className="lamp__rays" d="M12 17.2v1.2M9.2 16.7l-.7 1M14.8 16.7l.7 1" />
          ) : (
            <path className="lamp__rays" d="M12 17.2v1.2M9.2 16.7l-.7 1M14.8 16.7l.7 1" opacity=".35" />
          )}
          <path className="lamp__cord" d="M18 8.5v5.2" />
          <circle className="lamp__bead" cx="18" cy="14.2" r=".8" fill="currentColor" stroke="none" />
        </g>
      </svg>
    </button>
  );
}
