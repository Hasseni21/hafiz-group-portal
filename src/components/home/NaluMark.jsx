import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { DIVISIONS } from "@/lib/brands";

const VIEWBOX = { width: 400, height: 190 };
const EASE = [0.22, 1, 0.36, 1];
const STEPS = 64;

/* Tapered brush-stroke ribbon: a centerline whose thickness pinches to a point at both ends. */
function ribbonPath({ base = 52, amp = 20, thickness = 16 }) {
  const top = [];
  const bottom = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = i / STEPS;
    const x = 6 + (VIEWBOX.width - 12) * t;
    const envelope = Math.sin(Math.PI * t);
    const y = base - Math.sin(t * Math.PI * 1.6 + 0.4) * amp * envelope;
    const w = thickness * Math.pow(envelope, 0.55);
    top.push(`${x.toFixed(1)},${(y - w / 2).toFixed(1)}`);
    bottom.push(`${x.toFixed(1)},${(y + w / 2).toFixed(1)}`);
  }
  return `M${[...top, ...bottom.reverse()].join(" L")} Z`;
}

/* Each division gets its own length, height, frequency and phase so the colours flow. */
function wavePath({ start, end, base, amp, waves, phase }) {
  const points = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = i / STEPS;
    const x = start + (end - start) * t;
    const envelope = Math.sin(Math.PI * t);
    const y = base + Math.sin((t * waves + phase) * Math.PI * 2) * amp * envelope;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${points.join(" L")}`;
}

const CONTOURS = {
  federal: { start: 16, end: 384, base: 96, amp: 7, waves: 1.4, phase: 0.1 },
  wellness: { start: 40, end: 340, base: 107, amp: 4.5, waves: 1, phase: 0.55 },
  build: { start: 8, end: 392, base: 118, amp: 10, waves: 1.8, phase: 0.2 },
  realty: { start: 56, end: 372, base: 130, amp: 5.5, waves: 1.2, phase: 0.8 },
  living: { start: 24, end: 320, base: 141, amp: 8, waves: 1.5, phase: 0.35 },
  dining: { start: 70, end: 392, base: 152, amp: 6, waves: 1.1, phase: 0.65 },
  hospitality: { start: 36, end: 356, base: 163, amp: 9, waves: 1.7, phase: 0.15 },
  properties: { start: 12, end: 300, base: 174, amp: 5, waves: 1.3, phase: 0.9 },
};

const RIBBON = ribbonPath({});
const PATHS = Object.fromEntries(
  DIVISIONS.map((brand) => [brand.key, wavePath(CONTOURS[brand.key])])
);

export default function NaluMark({ hovered }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const draw = reduce ? 0 : 0.9;
  const stagger = reduce ? 0 : 0.045;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      role="img"
      aria-label="Nalu wave mark: one brush stroke with eight division contours"
      className="block w-full max-w-[400px]"
    >
      <defs>
        <linearGradient id="nalu-brush" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C9C9D2" />
        </linearGradient>
        <clipPath id="nalu-reveal">
          <motion.rect
            x="0"
            y="0"
            height={VIEWBOX.height}
            initial={false}
            animate={{ width: inView ? VIEWBOX.width : 0 }}
            transition={{ duration: draw, ease: EASE }}
          />
        </clipPath>
      </defs>

      <path d={RIBBON} fill="url(#nalu-brush)" clipPath="url(#nalu-reveal)" />

      {DIVISIONS.map((brand, index) => {
        const isHovered = hovered === brand.key;
        const dimmed = Boolean(hovered) && !isHovered;
        return (
          <motion.path
            key={brand.key}
            d={PATHS[brand.key]}
            fill="none"
            stroke={brand.wave}
            strokeLinecap="round"
            initial={false}
            animate={{
              pathLength: inView ? 1 : 0,
              strokeWidth: isHovered ? 2.5 : 1.15,
              opacity: dimmed ? 0.16 : 1,
            }}
            transition={{
              pathLength: {
                duration: draw,
                delay: draw + stagger * (index + 1),
                ease: EASE,
              },
              default: { duration: 0.2, ease: "easeOut" },
            }}
          />
        );
      })}
    </svg>
  );
}