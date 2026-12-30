import { useEffect, useRef } from "react";

// Three.js is loaded on demand so the text paints first.
export default function ParticleCanvas({ shape }) {
  const canvasRef = useRef(null);
  const particles = useRef(null);
  const wanted = useRef(shape);

  useEffect(() => {
    let cancelled = false;

    import("../three/particles.js")
      .then(({ createParticles }) => {
        if (!cancelled) particles.current = createParticles(canvasRef.current, wanted.current);
      })
      .catch((error) => {
        // No WebGL: the page still works, only the figure is missing
        console.warn("3D figure unavailable:", error.message);
      });

    return () => {
      cancelled = true;
      particles.current?.dispose();
      particles.current = null;
    };
  }, []);

  useEffect(() => {
    if (wanted.current === shape) return;
    wanted.current = shape;
    particles.current?.goTo(shape);
  }, [shape]);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
