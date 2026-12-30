import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const PARCELS = [
  { className: "right-[6%] top-[8%] h-[46%] w-[36%]", shift: 6 },
  { className: "right-[16%] top-[24%] h-[42%] w-[32%]", shift: 12 },
  { className: "right-[26%] top-[40%] h-[34%] w-[28%]", shift: 18 },
];

export default function RealtyAtmosphere() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  return (
    <div ref={ref} className="absolute inset-0">
      {PARCELS.map((parcel, index) => (
        <Parcel key={parcel.className} parcel={parcel} progress={scrollYProgress} index={index} />
      ))}
    </div>
  );
}

function Parcel({ parcel, progress, index }) {
  const y = useTransform(progress, [0, 1], [0, parcel.shift]);

  return (
    <motion.div
      style={{ y, borderColor: "rgba(100,126,150,0.18)", backgroundColor: "rgba(100,126,150,0.03)" }}
      className={`absolute border ${parcel.className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}