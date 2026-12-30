import { logos } from "../data/logos.js";

const TAU = Math.PI * 2;
const rand = (spread = 1) => (Math.random() - 0.5) * 2 * spread;

const rotateX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rotateZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];

const onSphere = (radius) => {
  const y = rand();
  const angle = Math.random() * TAU;
  const ring = Math.sqrt(1 - y * y) * radius;
  return [Math.cos(angle) * ring, y * radius, Math.sin(angle) * ring];
};

// The React mark in 3D: a nucleus and three tilted orbits
const atom = () => {
  if (Math.random() < 0.16) return onSphere(0.36 * Math.cbrt(Math.random()));
  const angle = Math.random() * TAU;
  const orbit = rotateX([Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0], 1.08);
  const [x, y, z] = rotateZ(orbit, (Math.floor(Math.random() * 3) * Math.PI) / 3);
  return [x + rand(0.055), y + rand(0.055), z + rand(0.055)];
};

// Three stacked discs, the usual sign for a database
const database = () => {
  const radius = 1.45;
  const middle = (Math.floor(Math.random() * 3) - 1) * 1.2;
  const angle = Math.random() * TAU;
  const part = Math.random();
  let r = radius;
  let y = middle + rand(0.33);
  if (part < 0.4) y = middle + (Math.random() < 0.5 ? 0.33 : -0.33);
  else if (part < 0.62) {
    r = radius * Math.sqrt(Math.random());
    y = middle + 0.33;
  }
  return rotateX([Math.cos(angle) * r, y, Math.sin(angle) * r], 0.42);
};

// Latitude and longitude lines with loose dots between them
const globe = () => {
  const radius = 1.95;
  const part = Math.random();
  let point = onSphere(radius);
  if (part < 0.35) {
    const lat = ((Math.floor(Math.random() * 7) - 3) / 4) * (Math.PI / 2);
    const angle = Math.random() * TAU;
    point = [Math.cos(angle) * Math.cos(lat), Math.sin(lat), Math.sin(angle) * Math.cos(lat)].map(
      (v) => v * radius,
    );
  } else if (part < 0.75) {
    const lon = (Math.floor(Math.random() * 12) / 12) * TAU;
    const lat = rand(Math.PI / 2);
    point = [Math.cos(lon) * Math.cos(lat), Math.sin(lat), Math.sin(lon) * Math.cos(lat)].map(
      (v) => v * radius,
    );
  }
  return rotateZ(rotateX(point, 0.35), -0.3);
};

// Any flat logo becomes a thin slab of dots
const fromLogo = (path) => {
  const size = 192;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.scale(size / 24, size / 24);
  context.fill(new Path2D(path));
  const { data } = context.getImageData(0, 0, size, size);
  const filled = [];
  for (let i = 0; i < size * size; i++) if (data[i * 4 + 3] > 128) filled.push(i);

  return () => {
    const pixel = filled[Math.floor(Math.random() * filled.length)];
    const x = ((pixel % size) + Math.random()) / size - 0.5;
    const y = 0.5 - (Math.floor(pixel / size) + Math.random()) / size;
    return [x * 3.9, y * 3.9, rand(0.24)];
  };
};

// How far each figure turns to either side; the orbits fold into lines beyond a small angle
export const SWAY = { atom: 0.2, database: 0.5, python: 0.4, globe: 0.9 };

const makers = {
  atom: () => atom,
  database: () => database,
  globe: () => globe,
  python: () => fromLogo(logos.python),
};

export const buildShape = (name, count) => {
  const next = makers[name]();
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) points.set(next(), i * 3);
  return points;
};
