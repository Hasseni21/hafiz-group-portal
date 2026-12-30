import { motion } from "motion/react";

const STAGES = [
  [
    "01",
    "Pre-construction",
    "Scope, budget and schedule written down before a shovel moves, with every trade priced against the same drawings.",
  ],
  [
    "02",
    "Build",
    "One principal on the job from mobilization to punch list, holding schedule, safety and quality to the group standard.",
  ],
  [
    "03",
    "Closeout",
    "Punch list, closeout documentation and warranties delivered as a package — not chased for months afterwards.",
  ],
];

const TICKS = [
  "-left-px -top-px border-l border-t",
  "-right-px -top-px border-r border-t",
  "-bottom-px -left-px border-b border-l",
  "-bottom-px -right-px border-b border-r",
];

export default function BuildPipeline() {
  return (
    <section className="border-b border-white/10 bg-[#141418]">
      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            Development &amp; delivery pipeline
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/25">
            Phase II · Trades-led
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {STAGES.map(([step, title, body], index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative border border-white/10 p-6 transition-colors duration-300 hover:border-[#E5A93B]/40"
            >
              {TICKS.map((tick) => (
                <span
                  key={tick}
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-3 w-3 border-[#E5A93B] ${tick}`}
                />
              ))}
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#E5A93B]">{step}</p>
              <h3 className="mt-4 font-display text-base font-medium tracking-[-0.01em] text-white">
                {title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/55">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}