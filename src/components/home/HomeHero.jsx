import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import ValuesTicker from "@/components/site/ValuesTicker";
import NaluMark from "./NaluMark";
import { BRANDS } from "@/lib/brands";

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const STATS = [
  ["Companies", "08"],
  ["Phases", "04"],
  ["Phase I launch", "2027"],
];

export default function HomeHero({ hovered }) {
  return (
    <section className="relative overflow-hidden bg-[#0F0F12] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[130px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-12 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-20"
      >
        <div className="lg:col-span-7">
          <motion.p
            variants={rise}
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40"
          >
            Hafiz Group LLC · Honolulu, Hawaiʻi
          </motion.p>

          <motion.div variants={rise} className="mt-7">
            <BrandLogo brand={BRANDS.group} className="h-20 sm:h-24" />
          </motion.div>

          <motion.h1
            variants={rise}
            className="mt-8 max-w-3xl font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[1.0] tracking-[-0.04em]"
          >
            Disciplined growth across{" "}
            <span className="font-semibold">mission-critical</span> industries.
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/60"
          >
            A privately held parent holding company with reach across the Pacific and the U.S.
            mainland. We build, acquire and scale operating companies in federal contracting,
            fitness franchising, construction and real estate.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#divisions"
              className="group inline-flex items-center gap-2 bg-white px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F0F12] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              The eight companies
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
            >
              Start an inquiry
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            {STATS.map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  {label}
                </p>
                <p className="mt-2 font-display text-2xl font-light">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={rise} className="lg:col-span-5">
          <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              What we hold constant
            </p>
            <div className="mt-3">
              <ValuesTicker dark />
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Phase I
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  January 2027
                </p>
              </div>
              <ul className="mt-4 space-y-3">
                {[BRANDS.federal, BRANDS.wellness].map((brand) => (
                  <li key={brand.key} className="flex items-center gap-3">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: brand.dot }}
                    />
                    <span className="text-[13px] text-white/75">{brand.name}</span>
                    <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                      {brand.market}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <a
                href="#divisions"
                className="group flex items-center justify-between text-[13px] text-white/60 transition-colors hover:text-white"
              >
                Phase II, III and IV in development
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-8 border-t border-white/10 pt-8">
          <div className="w-full max-w-[920px]">
            <NaluMark hovered={hovered} />
          </div>
          <p className="hidden max-w-[210px] pb-1 text-right font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-white/30 sm:block">
            Nalu — the Pacific wave carried by all eight companies
          </p>
        </div>
      </div>
    </section>
  );
}