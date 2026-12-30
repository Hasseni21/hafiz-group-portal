import { motion } from "motion/react";

const PILLARS = [
  [
    "Studio footprint",
    "1,800–3,200 sq ft of neighborhood retail: strength floor, recovery room, showers and a quiet room in one plan.",
  ],
  [
    "Member recovery & coaching tech",
    "Recovery space and coaching tools built into the membership — never sold back as an upgrade or a premium tier.",
  ],
  [
    "Multi-unit playbook",
    "Written standards for opening, staffing, cleaning and member communication, so studio two runs like studio one.",
  ],
];

const CADENCE = [
  "M-10,120 C50,86 104,86 168,120 C232,154 286,154 350,120",
  "M-10,154 C64,122 122,122 190,154 C258,186 316,186 384,154",
  "M-10,188 C78,160 140,160 212,188 C284,216 344,216 414,188",
];
const SEAFOAM = "M-10,86 C60,58 120,58 186,86 C252,114 310,114 378,86";
const EASE = [0.22, 1, 0.36, 1];

export default function PerformanceArchitecture() {
  return (
    <section className="border-y border-white/10 bg-[#18181C] text-white">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
            Performance &amp; franchise architecture
          </p>
          <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-light leading-[1.1] tracking-[-0.03em]">
            The cadence is designed before the doors open.
          </h2>
          <p className="mt-5 max-w-md text-[14px] leading-[1.75] text-white/55">
            A studio only repeats well when the rhythm of the week is written down: the floor
            schedule, the coaching blocks, the recovery hours, the review cadence.
          </p>

          <svg
            viewBox="0 0 400 240"
            aria-hidden="true"
            className="mt-10 block h-auto w-full max-w-[420px]"
          >
            {CADENCE.map((d, index) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke="#8B8E95"
                strokeWidth={index === 1 ? 2 : 1.25}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, delay: index * 0.18, ease: EASE }}
              />
            ))}
            <motion.path
              d={SEAFOAM}
              fill="none"
              stroke="#2DD4BF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
            />
          </svg>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {PILLARS.map(([title, body], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
              className="border-t pt-5"
              style={{ borderTopColor: index === 1 ? "#2DD4BF" : "#8B8E95" }}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                0{index + 1}
              </p>
              <h3 className="mt-3 font-display text-[15px] font-medium tracking-[-0.01em] text-white">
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