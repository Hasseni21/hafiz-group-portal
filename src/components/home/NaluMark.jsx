import { motion } from "motion/react";
import { DIVISIONS } from "@/lib/brands";

const W = 920;
const H = 280;
const STEPS = 44;

/* Smooth a list of points into one flowing path using quadratic midpoints. */
function curve(points) {
  const [first, ...rest] = points;
  let d = `M${first[0]},${first[1]}`;
  rest.forEach((point, index) => {
    const next = rest[index + 1];
    if (!next) {
      d += ` L${point[0]},${point[1]}`;
      return;
    }
    d += ` Q${point[0]},${point[1]} ${((point[0] + next[0]) / 2).toFixed(1)},${(
      (point[1] + next[1]) / 2
    ).toFixed(1)}`;
  });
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

/* The single white parent swell: a sharp left point rising into a right-hand curling crest. */
const SWELL_TOP = [
  [8, 238], [88, 216], [182, 188], [286, 168], [396, 154], [500, 152],
  [578, 160], [642, 152], [694, 128], [736, 96], [774, 70], [812, 58],
  [846, 66], [866, 88], [868, 114], [852, 136], [824, 150], [792, 152],
  [756, 142], [722, 122],
];
const SWELL_FRONT = [
  [700, 152], [668, 180], [612, 200], [540, 210], [452, 214],
  [352, 216], [248, 222], [140, 230], [8, 238],
];
const SWELL = `${curve(SWELL_TOP)} ${curve(SWELL_FRONT).replace("M", "L")} Z`;

/* Sculptural highlight tracing the underside of the curling lip. */
const LIP = curve([
  [846, 66], [866, 88], [868, 114], [852, 136], [824, 150], [792, 152],
  [756, 142], [722, 122], [700, 152],
]);

/* Eight closed, tapered division currents — each with its own flow, height and length. */
const STREAMS = DIVISIONS.map((brand, index) => {
  const base = 146 + index * 12.5;
  const amp = 12 + (index % 3) * 4;
  const waves = 1.05 + (index % 4) * 0.16;
  const phase = index * 0.62;
  const thickness = 10 + (index % 3) * 2.5;

  const top = [];
  const bottom = [];
  for (let step = 0; step <= STEPS; step += 1) {
    const t = step / STEPS;
    const x = -24 + (W + 48) * t;
    const envelope = Math.sin(Math.PI * t) ** 0.55;
    const y = base + Math.sin((t * waves + phase) * Math.PI * 2) * amp * envelope;
    const half = (thickness * envelope) / 2;
    top.push([Number(x.toFixed(1)), Number((y - half).toFixed(1))]);
    bottom.push([Number(x.toFixed(1)), Number((y + half).toFixed(1))]);
  }

  return {
    key: brand.key,
    color: brand.wave,
    path: `${curve(top)} ${curve(bottom.reverse()).replace("M", "L")} Z`,
    ridge: curve(top),
  };
});

function Stream({ stream, index, hovered }) {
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
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 0.9 + index * 0.06, ease: "easeOut" }}
    >
      <motion.g
        animate={{ x: [0, 4, -3, 0], y: [0, 1.5, -1, 0] }}
        transition={{
          duration: 11 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      >
        <path
          d={stream.path}
          fill={`url(#nalu-${stream.key})`}
          opacity={0.96}
          style={treatment}
        />
        <path
          d={stream.ridge}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.5"
          style={treatment}
        />
      </motion.g>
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
        {/* Behind the white wave at both ends, in front of it across the middle. */}
        <clipPath id="nalu-behind">
          <rect x="0" y="0" width="240" height={H} />
          <rect x="681" y="0" width={W - 681} height={H} />
        </clipPath>
        <clipPath id="nalu-front">
          <rect x="240" y="0" width="441" height={H} />
        </clipPath>

        {STREAMS.map((stream) => (
          <linearGradient key={stream.key} id={`nalu-${stream.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={shift(stream.color, "#FFFFFF", 0.42)} />
            <stop offset="55%" stopColor={stream.color} />
            <stop offset="100%" stopColor={shift(stream.color, "#0F0F12", 0.45)} />
          </linearGradient>
        ))}
      </defs>

      <g clipPath="url(#nalu-behind)">
        {STREAMS.map((stream, index) => (
          <Stream key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>

      <motion.path
        d={SWELL}
        fill="#FFFFFF"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <motion.path
        d={LIP}
        fill="none"
        stroke="#D4D8DF"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
      />

      <g clipPath="url(#nalu-front)">
        {STREAMS.map((stream, index) => (
          <Stream key={stream.key} stream={stream} index={index} hovered={hovered} />
        ))}
      </g>
    </svg>
  );
}