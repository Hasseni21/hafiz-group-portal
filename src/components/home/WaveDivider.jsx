import { motion, useReducedMotion } from "motion/react";

const WAVE =
  "M0,40 C120,0 240,0 360,40 S600,80 720,40 S960,0 1080,40 S1320,80 1440,40";
const EASE = [0.22, 1, 0.36, 1];

const LINES = [
  { key: "federal", color: "#4B1D52" },
  { key: "wellness", color: "#3F3D42" },
  { key: "build", color: "#D99B26" },
  { key: "realty", color: "#2C3E50" },
];

function lineState(hovered, key) {
  if (!hovered) return { width: 1.5, opacity: 1 };
  return hovered === key ? { width: 2.5, opacity: 1 } : { width: 1.5, opacity: 0.25 };
}

export default function WaveDivider({ hovered }) {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 0.9;
  const stagger = reduce ? 0 : 0.08;
  const viewport = { once: true, amount: 0.3 };

  return (
    <div className="bg-white">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="block aspect-[12/1] min-h-[120px] w-full"
      >
        <motion.path
          d={WAVE}
          fill="none"
          stroke="#0F0F12"
          strokeWidth="5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1, transition: { duration, ease: EASE } }}
          viewport={viewport}
        />
        {LINES.map(({ key, color }, index) => {
          const state = lineState(hovered, key);
          return (
            <g key={key} transform={`translate(0,${12 + index * 9})`}>
              <motion.path
                d={WAVE}
                fill="none"
                stroke={color}
                initial={{ pathLength: 0, strokeWidth: 1.5, strokeOpacity: 1 }}
                animate={{
                  strokeWidth: state.width,
                  strokeOpacity: state.opacity,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                whileInView={{
                  pathLength: 1,
                  transition: { duration, delay: duration + stagger * (index + 1), ease: EASE },
                }}
                viewport={viewport}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}