import { motion, useReducedMotion } from "motion/react";

const WAVE =
  "M0,44 C120,6 240,6 360,44 S600,82 720,44 S960,6 1080,44 S1320,82 1440,44";
const EASE = [0.22, 1, 0.36, 1];

export default function NaluDivider({ top = "#121215", bottom = "#18181C", accent = "#4B1D52" }) {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 1.1;

  return (
    <div style={{ background: `linear-gradient(to bottom, ${top}, ${bottom})` }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="block aspect-[14.4/1] min-h-[80px] w-full"
      >
        <motion.path
          d={WAVE}
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeOpacity="0.55"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1, transition: { duration, ease: EASE } }}
          viewport={{ once: true, amount: 0.3 }}
        />
        <g transform="translate(0,14)">
          <motion.path
            d={WAVE}
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.22"
            initial={{ pathLength: 0 }}
            whileInView={{
              pathLength: 1,
              transition: { duration, delay: reduce ? 0 : 0.18, ease: EASE },
            }}
            viewport={{ once: true, amount: 0.3 }}
          />
        </g>
        <g transform="translate(0,6)">
          <motion.path
            d={WAVE}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.35"
            initial={{ pathLength: 0 }}
            whileInView={{
              pathLength: 1,
              transition: { duration, delay: reduce ? 0 : 0.1, ease: EASE },
            }}
            viewport={{ once: true, amount: 0.3 }}
          />
        </g>
      </svg>
    </div>
  );
}