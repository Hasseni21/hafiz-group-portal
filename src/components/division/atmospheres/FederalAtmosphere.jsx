import { motion } from "motion/react";

const WAVES = [
  "M-60,158 C240,92 470,116 700,178 C930,240 1160,262 1500,186",
  "M-60,252 C260,188 500,206 730,268 C960,330 1180,352 1500,276",
];

export default function FederalAtmosphere() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(78% 58% at 86% 4%, rgba(94,37,104,0.18) 0%, rgba(94,37,104,0.07) 32%, rgba(94,37,104,0) 58%)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.g
          animate={{ x: [0, 22, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          {WAVES.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="#8A4F94"
              strokeOpacity="0.22"
              strokeWidth="1.4"
            />
          ))}
        </motion.g>
      </svg>
    </>
  );
}