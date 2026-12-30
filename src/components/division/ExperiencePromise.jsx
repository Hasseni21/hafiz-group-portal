import Reveal from "@/components/site/Reveal";

const PRINCIPLES = [
  [
    "No shortcuts",
    "The work is done to a standard, not to a price. If it is not right, it does not go out the door.",
  ],
  [
    "Human focused",
    "Every decision starts with how it makes a person feel, not how it reads on a spreadsheet.",
  ],
  [
    "Worth recommending",
    "We measure success by whether a customer comes back — and tells a friend without being asked.",
  ],
];

export default function ExperiencePromise({ accent = "#FFFFFF" }) {
  return (
    <section className="relative overflow-hidden bg-[#0F0F12] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full"
        style={{ background: `radial-gradient(circle, ${accent}14 0%, transparent 70%)` }}
      />
      <div className="relative mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                Our promise
              </p>
              <h2 className="mt-5 max-w-xl font-display text-[clamp(1.8rem,3.6vw,2.9rem)] font-light leading-[1.08] tracking-[-0.03em]">
                We would rather be trusted than fast.
              </h2>
              <p className="mt-6 max-w-lg text-[14.5px] leading-[1.75] text-white/55">
                A lot of business today treats a customer as a transaction to be maximized — a fee
                that appears later, value that quietly shrinks, an exit that is easier than joining.
                We are building the opposite.
              </p>
              <p className="mt-4 max-w-lg text-[14.5px] leading-[1.75] text-white/55">
                Not profit-first. Not product-first. Human first: ventures that are generous with
                value, safe to trust, and worth coming back to — the kind you recommend to a friend
                without being asked.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            {PRINCIPLES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="border-t border-white/10 py-6">
                  <div className="flex items-baseline gap-4">
                    <span
                      className="font-mono text-[10px] tracking-[0.2em]"
                      style={{ color: accent }}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-base font-medium tracking-[-0.01em]">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-9 text-[13.5px] leading-relaxed text-white/55">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}