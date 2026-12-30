// A phrase with a highlighter stroke over it. useReveal.js draws the stroke by animating --sweep.
export default function Mark({ children, className = "" }) {
  return (
    <span className={`mark ${className}`} data-text={children}>
      {children}
    </span>
  );
}
