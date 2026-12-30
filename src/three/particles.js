import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import { gsap, MOTION_OK } from "../lib/gsap.js";
import { onThemeChange } from "../lib/theme.js";
import { buildShape, SWAY } from "./shapes.js";

const FAR = 99;
const CAMERA_Z = 8.6;

const vertexShader = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uDots;
  uniform float uIntro;
  uniform vec2 uPointer;
  varying float vTone;
  varying float vFade;

  void main() {
    // Each dot leaves at its own moment, so the figure dissolves instead of sliding
    float t = clamp(uProgress * 1.6 - aSeed * 0.6, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(aFrom, aTo, t);
    vec3 drift = vec3(sin(aSeed * 91.0), cos(aSeed * 57.0), sin(aSeed * 23.0 + 1.0));
    p += drift * sin(t * 3.14159) * 0.75;
    p += drift * (1.0 - uIntro) * 3.2;
    p += drift * sin(uTime * 0.9 + aSeed * 40.0) * 0.022;

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 away = world.xy - uPointer;
    world.xy += normalize(away + 0.0001) * 0.45 * exp(-dot(away, away) * 2.6);

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = uDots * (0.65 + fract(aSeed * 17.0) * 0.8) * 8.6 / -view.z;
    vTone = smoothstep(-1.9, 1.9, p.y + (fract(aSeed * 31.0) - 0.5) * 2.6);
    vFade = uIntro * smoothstep(-11.4, -7.2, view.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  varying float vTone;
  varying float vFade;

  void main() {
    float dot = smoothstep(0.5, 0.3, length(gl_PointCoord - 0.5));
    gl_FragColor = vec4(mix(uLow, uHigh, vTone), dot * (0.25 + 0.75 * vFade) * vFade);
    #include <colorspace_fragment>
  }
`;

// A cloud of dots that can take the form of any figure in shapes.js
export function createParticles(canvas, firstShape) {
  const animate = window.matchMedia(MOTION_OK).matches;
  const count = window.innerWidth < 760 ? 5000 : 9000;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 40);
  camera.position.z = CAMERA_Z;

  const shapes = {};
  const getShape = (name) => (shapes[name] ??= buildShape(name, count));

  const seeds = Float32Array.from({ length: count }, () => Math.random());
  const from = new BufferAttribute(getShape(firstShape).slice(), 3);
  const to = new BufferAttribute(getShape(firstShape).slice(), 3);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", to);
  geometry.setAttribute("aFrom", from);
  geometry.setAttribute("aTo", to);
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));

  const uniforms = {
    uProgress: { value: 1 },
    uTime: { value: 0 },
    uDots: { value: 2 },
    uIntro: { value: animate ? 0 : 1 },
    uPointer: { value: new Vector2(FAR, FAR) },
    uLow: { value: new Color() },
    uHigh: { value: new Color() },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud);

  let onScreen = true;
  let sway = SWAY[firstShape];
  const pointer = new Vector2(FAR, FAR);
  const lean = new Vector2();

  const render = (time) => {
    if (!onScreen) return;
    uniforms.uTime.value = time;
    uniforms.uPointer.value.lerp(pointer, 0.12);
    cloud.rotation.y += (Math.sin(time * 0.35) * sway + lean.x * 0.15 - cloud.rotation.y) * 0.05;
    cloud.rotation.x += (lean.y * 0.25 - cloud.rotation.x) * 0.05;
    renderer.render(scene, camera);
  };
  const renderStill = () => {
    if (!animate) render(0);
  };

  const goTo = (name) => {
    // Start from wherever each dot is now, also when a change interrupts another one
    const progress = uniforms.uProgress.value;
    for (let i = 0; i < count; i++) {
      let t = Math.min(1, Math.max(0, progress * 1.6 - seeds[i] * 0.6));
      t = t * t * (3 - 2 * t);
      for (let k = i * 3; k < i * 3 + 3; k++) from.array[k] += (to.array[k] - from.array[k]) * t;
    }
    to.array.set(getShape(name));
    sway = SWAY[name];
    from.needsUpdate = to.needsUpdate = true;
    uniforms.uProgress.value = animate ? 0 : 1;
    if (animate) gsap.to(uniforms.uProgress, { value: 1, duration: 1.7, ease: "none", overwrite: true });
    renderStill();
  };

  const applyColors = () => {
    const styles = getComputedStyle(document.documentElement);
    uniforms.uLow.value.set(styles.getPropertyValue("--dots-low").trim());
    uniforms.uHigh.value.set(styles.getPropertyValue("--dots-high").trim());
    renderStill();
  };

  const visibleHeight = 2 * CAMERA_Z * Math.tan((camera.fov * Math.PI) / 360);
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    cloud.scale.setScalar(Math.min(1, (visibleHeight * camera.aspect) / 5));
    uniforms.uDots.value = renderer.getPixelRatio() * Math.min(2.5, Math.max(1.7, h / 340));
    renderStill();
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    const y = (0.5 - (event.clientY - box.top) / box.height) * 2;
    pointer.set((x * visibleHeight * camera.aspect) / 2, (y * visibleHeight) / 2);
    if (uniforms.uPointer.value.x > FAR / 2) uniforms.uPointer.value.copy(pointer);
    lean.set(gsap.utils.clamp(-1.5, 1.5, x), gsap.utils.clamp(-1, 1, -y));
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
  });
  visibility.observe(canvas);
  const stopTheme = onThemeChange(applyColors);
  applyColors();

  if (animate) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    gsap.ticker.add(render);
    gsap.to(uniforms.uIntro, { value: 1, duration: 2.2, ease: "power3.out" });
  }

  const dispose = () => {
    gsap.ticker.remove(render);
    gsap.killTweensOf([uniforms.uProgress, uniforms.uIntro]);
    window.removeEventListener("pointermove", onPointerMove);
    stopTheme();
    sizes.disconnect();
    visibility.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };

  return { goTo, dispose };
}
