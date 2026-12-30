import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import ValuesTicker from "@/components/site/ValuesTicker";
import { BRANDS } from "@/lib/brands";

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const mask = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

function HeadlineWord({ children, weight }) {
  return (
    <span className="-my-[0.05em] block overflow-hidden py-[0.05em]">
      <motion.span variants={mask} className={`block text-[clamp(4rem,15vw,11rem)] ${weight}`}>
        {children}
      </motion.span>
    </span>
  );
}

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-[1600px] gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20"
      >
        <div className="lg:col-span-7">
          <motion.p
            variants={rise}
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F0F12]/45"
          >
            Hafiz Group LLC · Honolulu, Hawaiʻi
          </motion.p>

          <h1 className="mt-8 font-display leading-[0.82] tracking-[-0.05em]">
            <HeadlineWord weight="font-light">HAFIZ</HeadlineWord>
            <HeadlineWord weight="font-semibold">GROUP</HeadlineWord>
          </h1>

          <motion.p
            variants={rise}
            className="mt-8 max-w-xl font-display text-[clamp(1.2rem,2.2vw,1.65rem)] font-light leading-[1.25] tracking-[-0.02em]"
          >
            Disciplined Growth Across Mission-Critical Industries.
          </motion.p>

          <motion.p
            variants={rise}
            className="mt-5 max-w-lg text-[15px] leading-[1.75] text-[#0F0F12]/65"
          >
            A privately held parent holding company headquartered in Honolulu, with reach across
            the Pacific and the U.S. mainland. We build, acquire and scale operating companies in
            federal contracting, fitness franchising, construction and real estate.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#divisions"
              className="group inline-flex items-center gap-2 bg-[#0F0F12] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              The companies
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 border border-[#0F0F12]/20 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F0F12] transition-colors hover:border-[#0F0F12]"
            >
              Start an inquiry
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#0F0F12]/10 pt-6"
          >
            {[
              ["Companies", "04"],
              ["Phases", "02"],
              ["Phase I launch", "2027"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F0F12]/40">
                  {label}
                </p>
                <p className="mt-2 font-display text-2xl font-light">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={rise} className="lg:col-span-5">
          <div className="border border-[#0F0F12]/10 bg-white p-6 sm:p-8">
            <BrandLogo brand={BRANDS.group} surface="light" className="h-16 w-40" />
            <div className="mt-8 border-t border-[#0F0F12]/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F0F12]/40">
                What we hold constant
              </p>
              <div className="mt-3">
                <ValuesTicker />
              </div>
            </div>
            <div className="mt-8 border-t border-[#0F0F12]/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F0F12]/40">
                Phase I
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#0F0F12]/60">
                Hafiz Federal and Hafiz Wellness launch January 2027. Hafiz Build and Hafiz Realty
                follow in Phase II.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}