import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function SectionHead({ kicker, title, lede, dark = false, size = "default", accent, className }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {accent && (
        <motion.span
          aria-hidden="true"
          className="mb-5 block h-[2px] w-10 origin-left"
          style={{ backgroundColor: accent }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {kicker && (
        <p
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.24em]",
            dark ? "text-white/45" : "text-[#0F0F12]/45"
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "mt-5 font-display font-light leading-[1.05] tracking-[-0.03em]",
          size === "sm" ? "text-[clamp(1.45rem,2.6vw,2rem)]" : "text-[clamp(1.85rem,4vw,3.1rem)]",
          dark ? "text-white" : "text-[#0F0F12]"
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-5 max-w-xl text-[15px] leading-[1.7]",
            dark ? "text-white/60" : "text-[#0F0F12]/60"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}