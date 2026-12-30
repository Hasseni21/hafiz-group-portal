import { motion, useReducedMotion } from "motion/react";

export default function DiningAtmosphere() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(78% 62% at 50% 116%, #C96A4B 0%, rgba(201,106,75,0) 72%)",
      }}
      initial={{ opacity: 0.18 }}
      animate={reduce ? { opacity: 0.18 } : { opacity: [0.14, 0.22, 0.14] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}