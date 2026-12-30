import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const VALUES = ["Stewardship", "Precision", "Service", "Kuleana", "Longevity"];

export default function ValuesTicker() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % VALUES.length), 2800);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="relative h-[2.1em] overflow-hidden" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={VALUES[index]}
          initial={reduce ? false : { y: "55%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduce ? {} : { y: "-55%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 block font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light tracking-[-0.03em] text-[#0F0F12]"
        >
          {VALUES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}