import { motion, useReducedMotion } from "motion/react";
import { DIVISIONS } from "@/lib/brands";

const WAVE = "M8,42 C64,16 112,14 168,34 S272,60 344,26";
const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.3 };

export default function NaluMark({ hovered }) {
  const reduce = useReducedMotion();
  const draw = reduce ? 0 : 0.9;
  const stagger = reduce ? 0 : 0.045;

  return (
    <svg
      viewBox="0 0 352 118"
      role="img"
      aria-label="Nalu wave mark: one brush stroke with eight division contours"
      className="block w-full max-w-[352px] overflow-visible"
    >
      <motion.path
        d={WAVE}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="13"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1, transition: { duration: draw, ease: EASE } }}
        viewport={VIEWPORT}
      />

      {DIVISIONS.map((brand, index) => {
        const isHovered = hovered === brand.key;
        const dimmed = Boolean(hovered) && !isHovered;
        return (
          <g key={brand.key} transform={`translate(0,${11 + index * 5.5})`}>
            <motion.path
              d={WAVE}
              fill="none"
              stroke={brand.wave}
              strokeLinecap="round"
              initial={{ pathLength: 0, strokeWidth: 1.15, opacity: 1 }}
              animate={{
                strokeWidth: isHovered ? 2.5 : 1.15,
                opacity: dimmed ? 0.16 : 1,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              whileInView={{
                pathLength: 1,
                transition: {
                  duration: draw,
                  delay: draw + stagger * (index + 1),
                  ease: EASE,
                },
              }}
              viewport={VIEWPORT}
            />
          </g>
        );
      })}
    </svg>
  );
}