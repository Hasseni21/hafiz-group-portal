import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHead from "@/components/site/SectionHead";
import { BRANDS } from "@/lib/brands";

const MILESTONES = [
  {
    key: "I",
    label: "Phase I",
    status: "Active & Launching",
    note: "Hafiz Federal opens in January 2027, alongside the first Hafiz Wellness territories.",
    items: [BRANDS.federal, BRANDS.wellness],
  },
  {
    key: "II",
    label: "Phase II",
    status: "Development & Assets",
    note: "Construction and real estate come online once the first two companies are stable.",
    items: [BRANDS.build, BRANDS.realty],
  },
  {
    key: "III",
    label: "Phase III",
    status: "Expansion",
    note: "Residential communities and restaurants extend the group into daily life.",
    items: [BRANDS.living, BRANDS.dining],
  },
  {
    key: "IV",
    label: "Phase IV",
    status: "Horizon",
    note: "The long-horizon divisions: guest experience and the group's held portfolio.",
    items: [BRANDS.hospitality, BRANDS.properties],
  },
];

const SPINE =
  "linear-gradient(to bottom, #FFFFFF 0%, #8A4F94 16%, #8B8E95 30%, #E5A93B 44%, #647E96 58%, #C8B6A6 70%, #C96A4B 82%, #7BA39C 92%, #A8947E 100%)";

const EASE = [0.22, 1, 0.36, 1];

export default function PortfolioTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 62%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="border-t border-white/10 bg-[#0F0F12] text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHead
          dark
          kicker="Portfolio timeline"
          title="Four phases, opened in order."
          lede="Each phase adds two companies. The spine fills as you move through the portfolio."
        />

        <div ref={ref} className="relative mt-14">
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/10" aria-hidden="true" />
          <motion.div
            className="absolute left-[7px] top-0 h-full w-px origin-top"
            style={{ scaleY, background: SPINE }}
            aria-hidden="true"
          />

          <ol className="space-y-12 sm:space-y-14">
            {MILESTONES.map((milestone, index) => (
              <li key={milestone.key} className="relative pl-10 sm:pl-14">
                <span
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border bg-[#0F0F12]"
                  style={{ borderColor: `${milestone.items[0].wave}99` }}
                  aria-hidden="true"
                >
                  <span
                    className="h-[5px] w-[5px] rounded-full"
                    style={{ backgroundColor: milestone.items[0].wave }}
                  />
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: EASE }}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                      {milestone.label}
                    </h3>
                    <span
                      className="border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em]"
                      style={{
                        borderColor: `${milestone.items[0].wave}55`,
                        color: milestone.items[0].wave,
                      }}
                    >
                      {milestone.status}
                    </span>
                  </div>

                  <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/40">
                    {milestone.note}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {milestone.items.map((brand) => (
                      <Link
                        key={brand.key}
                        to={brand.path}
                        className="group inline-flex items-center gap-3 border border-white/12 px-4 py-3 transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: brand.wave }}
                          aria-hidden="true"
                        />
                        <span className="text-[13px] font-medium text-white/85 group-hover:text-white">
                          {brand.name}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                          {brand.market}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}