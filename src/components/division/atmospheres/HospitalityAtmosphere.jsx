import { motion } from "motion/react";

const HORIZONS = [
  { d: "M-80,296 C240,258 480,334 760,296 C1040,258 1260,314 1520,288", duration: 16 },
  { d: "M-80,350 C260,318 520,380 800,348 C1080,316 1280,364 1520,342", duration: 22 },
  { d: "M-80,404 C300,376 560,428 840,402 C1120,376 1300,414 1520,396", duration: 28 },
];

export default function HospitalityAtmosphere() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {HORIZONS.map((horizon) => (
        <motion.path
          key={horizon.d}
          d={horizon.d}
          fill="none"
          stroke="#7BA39C"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          animate={{ x: [0, 18, 0] }}
          transition={{ duration: horizon.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}