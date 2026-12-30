import { motion } from "motion/react";

const LEDGER = [
  [
    "Capital planning",
    "Hold, refinance or sell — written analysis and reserves decided before the market asks the question.",
  ],
  [
    "Advisory & representation",
    "Buyer and seller representation with one accountable point of contact from listing through close.",
  ],
  [
    "Portfolio reporting",
    "Value, performance and risk reported in plain writing, on a fixed cadence, for every holding.",
  ],
];

const STEPS = ["", "sm:mt-6", "sm:mt-12"];

export default function RealtyLedger() {
  return (
    <section className="border-b border-white/10 bg-[#161F28] text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            Capital &amp; advisory scope
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/25">
            Phase II · Not yet licensed
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {LEDGER.map(([title, body], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`border border-white/10 border-t-2 border-t-[#647E96] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/25 hover:border-t-[#647E96] ${STEPS[index]}`}
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8FA7BC]">0{index + 1}</p>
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