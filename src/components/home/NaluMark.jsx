import { motion } from "motion/react";
import { DIVISIONS } from "@/lib/brands";

const W = 920;
const H = 280;

const f = (value) => Number(value.toFixed(1));

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return [0, 1].map(
    (i) =>
      0.5 *
      (2 * p1[i] +
        (-p0[i] + p2[i]) * t +
        (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 +
        (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)
  );
}

function sampleSpline(points, samples) {
  const segments = points.length - 1;
  const out = [];
  for (let i = 0; i < samples; i += 1) {
    const u = (i / (samples - 1)) * segments;
    const segment = Math.min(Math.floor(u), segments - 1);
    const local = u - segment;
    out.push(
      catmull(
        points[segment - 1] || points[segment],
        points[segment],
        points[segment + 1],
        points[segment + 2] || points[segment + 1],
        local
      )
    );
  }
  return out;
}

/* Catmull-Rom → cubic bezier: every current stays one smooth, open C path. */
function cubicPath(points) {
  let d = `M${f(points[0][0])},${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

function smoothstep(from, to, value) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/* Mix a brand colour toward white (specular) or toward the page black (trough). */
function shift(hex, target, amount) {
  const channel = (source, index) =>
    parseInt(source.replace("#", "").slice(index * 2, index * 2 + 2), 16);
  const mixed = [0, 1, 2].map((index) =>
    Math.round(channel(hex, index) + (channel(target, index) - channel(hex, index)) * amount)
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

/* The white swell: sweeps in low from the left, lifts into a crest, curls inward. */
const WHITE_SPINE = [
  [0, 252], [70, 234], [150, 212], [240, 186], [330, 162], [415, 145], [495, 135],
  [565, 133], [618, 140], [658, 148], [694, 140], [722, 120], [748, 96], [774, 78],
  [802, 68], [830, 68], [850, 82], [856, 104], [846, 126], [826, 140], [800, 146],
];

/* One closed ribbon: the spine offset to both sides, tapering to a point at the tip. */
const WHITE_RIBBON = (() => {
  const spine = sampleSpline(WHITE_SPINE, 96);
  const upper = [];
  const lower = [];

  spine.forEach((point, index) => {
    const previous = spine[index - 1] || point;
    const next = spine[index + 1] || point;
    const dx = next[0] - previous[0];
    const dy = next[1] - previous[1];
    const length = Math.hypot(dx, dy) || 1;
    const t = index / (spine.length - 1);
    const half = (13 - 11.4 * smoothstep(0.78, 1, t)) * smoothstep(0, 0.07, t);
    upper.push([point[0] - (dy / length) * half, point[1] + (dx / length) * half]);
    lower.push([point[0] + (dy / length) * half, point[1] - (dx / length) * half]);
  });

  const tail = cubicPath(lower.slice().reverse()).replace(/^M/, "L");
  return `${cubicPath(upper)} ${tail} Z`;
})();

/* Eight open division currents, following the same sweep without the curl. */
const STRAND_SPINE = [
  [-40, 240], [60, 220], [160, 198], [260, 176], [360, 156], [450, 142], [540, 134],
  [620, 132], [700, 138], [780, 148], [860, 160], [950, 170],
];

const STRANDS = DIVISIONS.map((brand, index) => {
  const scale = 0.72 + (index % 3) * 0.07;
  const base = 96 + index * 6.5;
  const amplitude = 4 + (index % 3) * 2.5;
  const frequency = 1.1 + (index % 4) * 0.32;
  const phase = index * 0.55;
  const samples = sampleSpline(STRAND_SPINE, 64);

  const points = samples.map(([x, y], step) => {
    const t = step / (samples.length - 1);
    const envelope = Math.sin(Math.PI * t) ** 0.65;
    const wobble = Math.sin((t * frequency + phase) * Math.PI * 2) * amplitude * envelope;
    return [x, base + (y - 132) * scale + wobble];
  });

  return {
    key: brand.key,
    color: brand.wave,
    width: f(4.2 + (index % 3) * 0.9),
    path: cubicPath(points),
  };
});

function Current({ stream, index, hovered }) {
  const active = hovered === stream.key;
  const dimmed = Boolean(hovered) && !active;
  const treatment = active
    ? { filter: "brightness(1.15)", opacity: 1 }
    : dimmed
    ? { filter: "brightness(0.45)" }
    : undefined;

  return (
    <motion.g
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.96 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 0.9 + index * 0.06, ease: "easeOut" }}
    >
      <motion.path
        d={stream.path}
        fill="none"
        stroke={`url(#nalu-${stream.key})`}
        strokeWidth={stream.width}
        strokeLinecap="round"
        filter="url(#nalu-current-shadow)"
        style={treatment}
        animate={{ x: [0, 4, -3, 0], y: [0, 1.5, -1, 0] }}
        transition={{
          duration: 11 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      />
    </motion.g>
  );
}

export default function NaluMark({ hovered }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Nalu wave mark: one white curling swell with eight division currents"
      className="block h-auto w-full"
    >
      <defs>
        <filter id="nalu-current-shadow" x="-20%" y="-40%" width="140%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.4" />
        </filter>

        <linearGradient id="nalu-white" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#F6F7F8" />
          <stop offset="100%" stopColor="#D4D8DF" />
        </linearGradient>

        {/* Left and right thirds: the currents pass behind the white wave. */}
        <clipPath id="nalu-behind">
          <rect x="0" y="0" width="240" height={H} />
          <rect x="640" y="0" width={W - 640} height={H} />
        </clipPath>
        {/* Middle: the currents sweep in front of the white wave's body. */}
        <clipPath id="nalu-front">
          <rect x="240" y="0" width="400" height={H} />
        </clipPath>

        {STRANDS.map((stream) => (
          <linearGradient key={stream.key} id={`nalu-${stream.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={shift(stream.color, "#FFFFFF", 0.45)} />
            <stop offset="50%" stopColor={stream.color} />
            <stop offset="100%" stopColor={shift(stream.color, "#0F0F12", 0.45)} />
          </linearGradient>
        ))}
      </defs>

      <g clipPath="url(#nalu-behind)">
        {STRANDS.map((stream, index) => (
          <Current key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>

      <motion.path
        d={WHITE_RIBBON}
        fill="url(#nalu-white)"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <g clipPath="url(#nalu-front)">
        {STRANDS.map((stream, index) => (
          <Current key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>
    </svg>
  );
}