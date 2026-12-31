import { flushSync } from "react-dom";
import { useSyncExternalStore } from "react";
import { MOTION_OK } from "./gsap.js";

// index.html sets data-theme before the first paint: the saved choice, or the system setting.
const html = document.documentElement;
const listeners = new Set();

export const getTheme = () => html.dataset.theme;

export const onThemeChange = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useTheme = () => useSyncExternalStore(onThemeChange, getTheme);

const apply = (theme) => {
  html.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is closed
  }
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", getComputedStyle(html).getPropertyValue("--bg").trim());
  listeners.forEach((listener) => listener());
};

// The new theme opens as a lamp glow from the button that was pressed.
export const toggleTheme = (button) => {
  const next = getTheme() === "dark" ? "light" : "dark";
  if (!document.startViewTransition || !window.matchMedia(MOTION_OK).matches) return apply(next);

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document
    .startViewTransition(() => flushSync(() => apply(next)))
    .ready.then(() =>
      html.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 750,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
};
