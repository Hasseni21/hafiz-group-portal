import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const VALUES = ["Stewardship", "Precision", "Service", "Kuleana", "Longevity"];

export default function ValuesTicker({ dark = false }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % VALUES.length), 2800);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div
      className="relative h-[1.5em] overflow-hidden text-[clamp(1.7rem,3.2vw,2.3rem)]"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={VALUES[index]}
          initial={reduce ? false : { y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduce ? {} : { y: "-60%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-0 block font-display font-light leading-[1.5] tracking-[-0.03em] ${
            dark ? "text-white" : "text-[#0F0F12]"
          }`}
        >
          {VALUES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}