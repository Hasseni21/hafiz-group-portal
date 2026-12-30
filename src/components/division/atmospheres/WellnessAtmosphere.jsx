import { motion, useReducedMotion } from "motion/react";

const COUNT = 24;
const LINES = Array.from({ length: COUNT }, (_, index) => index);
const CYCLE = 3.4;

export default function WellnessAtmosphere() {
  const reduce = useReducedMotion();

  return (
    <div className="absolute inset-0">
      {LINES.map((index) => (
        <motion.span
          key={index}
          className="absolute top-0 h-full w-px"
          style={{
            left: `${(index / (COUNT - 1)) * 100}%`,
            backgroundColor: "#8B8E95",
          }}
          initial={{ opacity: 0.1 }}
          animate={reduce ? { opacity: 0.1 } : { opacity: [0.1, 0.26, 0.1] }}
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (index / COUNT) * CYCLE,
          }}
        />
      ))}
    </div>
  );
}