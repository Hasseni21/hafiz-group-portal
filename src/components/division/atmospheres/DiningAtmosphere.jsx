import { motion, useReducedMotion } from "motion/react";

const ARCS = [140, 210, 280, 355, 435];

const FALLOFF = {
  maskImage: "radial-gradient(92% 100% at 50% 118%, #000000 22%, rgba(0,0,0,0) 76%)",
  WebkitMaskImage: "radial-gradient(92% 100% at 50% 118%, #000000 22%, rgba(0,0,0,0) 76%)",
};

export default function DiningAtmosphere() {
  const reduce = useReducedMotion();

  return (
    <>
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(78% 62% at 50% 116%, #C96A4B 0%, rgba(201,106,75,0) 72%)",
        }}
        initial={{ opacity: 0.16 }}
        animate={reduce ? { opacity: 0.16 } : { opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(201,106,75,0.1) 0px, rgba(201,106,75,0.1) 1px, transparent 1px, transparent 14px)",
          ...FALLOFF,
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        style={FALLOFF}
        aria-hidden="true"
      >
        {ARCS.map((radius) => (
          <circle
            key={radius}
            cx="720"
            cy="560"
            r={radius}
            fill="none"
            stroke="#C96A4B"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        ))}
      </svg>
    </>
  );
}