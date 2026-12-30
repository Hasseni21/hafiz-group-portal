import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const BANDS = [
  { className: "left-0 w-[34%]", opacity: 0.08 },
  { className: "left-[20%] w-[26%]", opacity: 0.12 },
  { className: "left-[46%] w-[16%]", opacity: 0.16 },
];

const RINGS = [
  { cx: 1010, cy: 96, r: 310, opacity: 0.16 },
  { cx: 1170, cy: 252, r: 208, opacity: 0.12 },
  { cx: 848, cy: 342, r: 132, opacity: 0.09 },
];

const FALLOFF = {
  maskImage: "radial-gradient(120% 108% at 60% 26%, #000000 16%, rgba(0,0,0,0) 78%)",
  WebkitMaskImage: "radial-gradient(120% 108% at 60% 26%, #000000 16%, rgba(0,0,0,0) 78%)",
};

export default function WellnessAtmosphere() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bandsY = useTransform(scrollYProgress, [0, 1], [0, 7]);
  const ringsY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div style={{ y: bandsY }} className="absolute inset-0">
        {BANDS.map((band) => (
          <div
            key={band.className}
            className={`absolute top-0 h-full ${band.className}`}
            style={{
              background: `linear-gradient(to right, rgba(139,142,149,0) 0%, rgba(139,142,149,${band.opacity}) 44%, rgba(139,142,149,0) 100%)`,
            }}
          />
        ))}
      </motion.div>

      <motion.svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        style={{ y: ringsY, ...FALLOFF }}
        aria-hidden="true"
      >
        {RINGS.map((ring) => (
          <circle
            key={ring.cx}
            cx={ring.cx}
            cy={ring.cy}
            r={ring.r}
            fill="none"
            stroke="#8B8E95"
            strokeOpacity={ring.opacity}
            strokeWidth="1"
          />
        ))}
      </motion.svg>
    </div>
  );
}