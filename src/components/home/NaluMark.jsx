import { motion } from "motion/react";
import { DIVISIONS } from "@/lib/brands";

const W = 920;
const H = 280;
const STEPS = 10;

const f = (value) => Number(value.toFixed(1));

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

/* Mix a brand colour toward white (specular) or toward the page black (trough). */
function shift(hex, target, amount) {
  const channel = (source, index) =>
    parseInt(source.replace("#", "").slice(index * 2, index * 2 + 2), 16);
  const mixed = [0, 1, 2].map((index) =>
    Math.round(channel(hex, index) + (channel(target, index) - channel(hex, index)) * amount)
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

/* One open white swell: enters low left, rises into a compact crest, curls over and tapers. */
const WHITE =
  "M8,246 C74,236 132,214 190,190 C252,164 308,144 364,136 C412,129 450,134 480,150 " +
  "C502,162 522,168 542,163 C564,157 578,138 588,116 C598,94 616,78 638,74 " +
  "C662,70 680,86 678,106 C676,126 660,140 638,145 C620,149 602,145 588,134";

/* Companion curve converging on the same tip so the crest ends in a clean taper. */
const TAPER = "M534,178 C556,168 574,152 588,134";

/* Eight open division currents, each with its own flow, height and length. */
const STREAMS = DIVISIONS.map((brand, index) => {
  const base = 148 + index * 13.5;
  const amp = 9 + (index % 3) * 5;
  const waves = 0.85 + (index % 4) * 0.14;
  const phase = index * 0.7;
  const points = [];

  for (let step = 0; step <= STEPS; step += 1) {
    const t = step / STEPS;
    const x = -30 + (W + 60) * t;
    const envelope = Math.sin(Math.PI * t) ** 0.7;
    const y = base + Math.sin((t * waves + phase) * Math.PI * 2) * amp * envelope;
    points.push([x, y]);
  }

  return {
    key: brand.key,
    color: brand.wave,
    width: f(2.6 + (index % 3) * 0.5),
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
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.35" />
        </filter>
        <filter id="nalu-wave-glow" x="-20%" y="-40%" width="140%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FFFFFF" floodOpacity="0.25" />
        </filter>

        {/* Left and right thirds: the currents pass behind the white wave. */}
        <clipPath id="nalu-behind">
          <rect x="0" y="0" width="240" height={H} />
          <rect x="570" y="0" width={W - 570} height={H} />
        </clipPath>
        {/* Middle: the currents sweep in front of the white wave's body. */}
        <clipPath id="nalu-front">
          <rect x="240" y="0" width="330" height={H} />
        </clipPath>

        {STREAMS.map((stream) => (
          <linearGradient key={stream.key} id={`nalu-${stream.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={shift(stream.color, "#FFFFFF", 0.45)} />
            <stop offset="50%" stopColor={stream.color} />
            <stop offset="100%" stopColor={shift(stream.color, "#0F0F12", 0.45)} />
          </linearGradient>
        ))}
      </defs>

      <g clipPath="url(#nalu-behind)">
        {STREAMS.map((stream, index) => (
          <Current key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>

      <motion.path
        d={WHITE}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#nalu-wave-glow)"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <motion.path
        d={TAPER}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeOpacity="0.7"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
      />

      <g clipPath="url(#nalu-front)">
        {STREAMS.map((stream, index) => (
          <Current key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>
    </svg>
  );
}