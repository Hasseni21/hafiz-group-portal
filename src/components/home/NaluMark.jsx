import { motion, useReducedMotion } from "motion/react";
import { Image } from "@/components/ui/image";

const WAVE_IMAGE = "https://base44.app/api/apps/6b34c71c83c89d6316fece94/files/mp/public/6b34c71c83c89d6316fece94/ac189a49acad911ed68ccc712687a00b_hafiz-group-wave-emblem.png";

export default function NaluMark() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none mix-blend-lighten"
      initial={false}
      animate={{ y: reduceMotion ? 0 : [0, -5, 0] }}
      transition={reduceMotion
        ? { duration: 0 }
        : { duration: 10, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Show only the wave; the original artwork's wordmark stays below the crop. */}
      <div className="relative aspect-[1024/274] overflow-hidden">
        <div className="absolute inset-x-0 top-0 aspect-[8/3]">
          <Image
            src={WAVE_IMAGE}
            alt="Hafiz Group wave emblem with interwoven colored currents"
            width={2048}
            height={768}
            fittingType="fit"
            loading="eager"
            decoding="async"
            className="block h-full w-full"
          />
        </div>
      </div>
    </motion.div>
  );
}