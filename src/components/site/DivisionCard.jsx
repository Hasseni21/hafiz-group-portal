import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function DivisionCard({ brand, index, onHoverChange }) {
  return (
    <motion.div
      className="h-full"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => onHoverChange?.(true)}
      onHoverEnd={() => onHoverChange?.(false)}
    >
      <Link
        to={brand.path}
        onFocus={() => onHoverChange?.(true)}
        onBlur={() => onHoverChange?.(false)}
        style={{ "--accent": brand.dot }}
        className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#141419] p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-[color:var(--accent)] hover:shadow-[0_30px_70px_-40px_rgba(0,0,0,0.95)] focus-visible:border-[color:var(--accent)] focus-visible:outline-none sm:p-8"
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(130% 90% at 50% 0%, ${brand.accent}55, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {brand.phaseShort}
          </span>
          <span className="font-mono text-[10px] text-white/25">0{index + 1}</span>
        </div>

        <BrandLogo
          brand={brand}
          surface="dark"
          className="relative mt-8 h-16 w-36 sm:h-20 sm:w-44"
        />

        <h3 className="relative mt-6 font-display text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
          {brand.name}
        </h3>
        <p className="relative mt-3 flex-1 text-[13.5px] leading-relaxed text-white/55">
          {brand.tagline}
        </p>

        <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
          <span
            className="block h-[2px] w-8 transition-all duration-300 group-hover:w-16"
            style={{ backgroundColor: brand.dot }}
          />
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 transition-colors group-hover:text-white">
            Enter
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}