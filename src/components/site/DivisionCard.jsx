import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function DivisionCard({ brand, index }) {
  return (
    <Link
      to={brand.path}
      className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#141419] p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-white/25 hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:p-8"
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(130% 90% at 50% 0%, ${brand.accent}66, transparent 70%)`,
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
        className="relative mt-8 h-16 w-36 transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 sm:h-20 sm:w-44"
      />

      <h3 className="relative mt-6 font-display text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
        {brand.name}
      </h3>
      <p className="relative mt-3 flex-1 text-[13.5px] leading-relaxed text-white/55">
        {brand.tagline}
      </p>

      <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
        <span
          className="block h-[2px] w-8 transition-all duration-500 group-hover:w-16"
          style={{ backgroundColor: brand.accent }}
        />
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 transition-colors group-hover:text-white">
          Enter
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}