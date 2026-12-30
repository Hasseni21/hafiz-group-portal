import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import HomeHero from "@/components/home/HomeHero";
import OrientationStrip from "@/components/home/OrientationStrip";
import DivisionDirectory from "@/components/home/DivisionDirectory";
import ScrollProgress from "@/components/home/ScrollProgress";
import { BRANDS } from "@/lib/brands";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hafiz Group LLC — Disciplined Growth Across Mission-Critical Industries" },
      {
        name: "description",
        content:
          "Hafiz Group LLC is a privately held parent holding company in Honolulu, Hawaiʻi, building and scaling operating companies in federal contracting, fitness franchising, construction and real estate.",
      },
    ],
  }),
  component: HomePage,
});

const MODEL = [
  [
    "Capital with patience",
    "Each company is funded to reach a standard, not a quarter. We build for the decade the business will actually need.",
  ],
  [
    "Shared services",
    "Finance, insurance, legal, hiring and back office run once, at group level, so each operator stays on delivery.",
  ],
  [
    "Operator-led",
    "Every company is run by the person accountable for it, with direct access to the group's principals.",
  ],
];

const PRINCIPLES = [
  [
    "Hands-on attention",
    "The person who answers your call is the person accountable for the work. No account layer, no handoff.",
  ],
  [
    "Documented delivery",
    "Written scope, written reporting, written follow-through — on every engagement, from day one.",
  ],
  [
    "Built to hold",
    "We take on work we can still stand behind in ten years, and we say no to the rest.",
  ],
  [
    "Local by design",
    "Hawaiʻi-based, island-logistics fluent, and accountable to the community we operate in.",
  ],
];

const PHASE_ONE = [
  [BRANDS.federal, "Federal contracting"],
  [BRANDS.wellness, "Fitness franchising"],
];
const PHASE_TWO = [
  [BRANDS.build, "General contracting & development"],
  [BRANDS.realty, "Acquisitions & asset management"],
];

function HomePage() {
  return (
    <SiteShell bg="#F8F9FA" fg="#0F0F12">
      <ScrollProgress />
      <HomeHero />
      <OrientationStrip />
      <DivisionDirectory />

      {/* THE GROUP */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F0F12]/45">
              The group
            </p>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="max-w-3xl font-display text-[clamp(1.8rem,3.6vw,3rem)] font-light leading-[1.08] tracking-[-0.03em]">
                We are not a portfolio of unrelated bets. We are one company that happens to
                operate four.
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Reveal delay={0.08}>
                <p className="text-[14.5px] leading-[1.75] text-[#0F0F12]/60">
                  Hafiz Group LLC is a privately held parent company headquartered in Honolulu,
                  with strategic reach across the Pacific and the United States mainland. We build,
                  acquire and scale operating companies that share one operating standard: clear
                  scope, documented delivery and direct access to the people doing the work.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="text-[14.5px] leading-[1.75] text-[#0F0F12]/60">
                  That means one finance function, one insurance posture, one hiring standard and
                  one principal who knows every engagement. Clients and contracting officers get
                  the attention of a small firm with the structure of a larger one — which is the
                  whole point.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* OPERATING MODEL */}
      <section className="bg-[#F8F9FA]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              kicker="How the group works"
              title="Shared strength. Separate accountability."
              lede="The group exists so each company can stay small where it matters — in the relationship with the client."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 border-t border-[#0F0F12]/10 pt-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#0F0F12]/10">
            {MODEL.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.08} className="sm:px-8 sm:first:pl-0">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#0F0F12]/35">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-[#0F0F12]/60">
                  {body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PHASES */}
      <section className="border-t border-[#0F0F12]/10 bg-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              kicker="Timeline"
              title="Two phases, in sequence on purpose."
              lede="We open companies when they are ready to be held to the same standard as the ones already running."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-2 lg:gap-5">
            <Reveal>
              <div className="h-full border border-[#0F0F12]/10 bg-[#F8F9FA] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F0F12]/45">
                    Phase I
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F0F12]/45">
                    Active & launching
                  </p>
                </div>
                <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.02em]">
                  Launching January 2027
                </h3>
                <ul className="mt-8 space-y-6">
                  {PHASE_ONE.map(([brand, label]) => (
                    <li key={brand.key} className="flex items-center gap-4">
                      <BrandLogo brand={brand} surface="light" className="h-10 w-24 shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-medium text-[#0F0F12]">{brand.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-[#0F0F12]/50">{label}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full border border-white/10 bg-[#0F0F12] p-6 text-white sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Phase II
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Future-state expansion
                  </p>
                </div>
                <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.02em]">
                  In development
                </h3>
                <ul className="mt-8 space-y-6">
                  {PHASE_TWO.map(([brand, label]) => (
                    <li key={brand.key} className="flex items-center gap-4">
                      <BrandLogo brand={brand} surface="dark" className="h-10 w-24 shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-medium text-white">{brand.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-white/45">{label}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-[#0F0F12] text-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              dark
              kicker="What clients can count on"
              title="The advantage is attention."
              lede="Four commitments that hold across every company in the group."
            />
          </Reveal>
          <div className="mt-12 grid gap-px border-t border-white/10 sm:grid-cols-2">
            {PRINCIPLES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="h-full border-b border-white/10 py-8 sm:pr-10">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-lg font-medium tracking-[-0.02em]">{title}</h3>
                  </div>
                  <p className="mt-3 max-w-md pl-9 text-[13.5px] leading-relaxed text-white/55">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="bg-[#F8F9FA]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            brand={BRANDS.group}
            heading="Tell us what you need."
            lede="Whether you are a contracting officer, a prospective franchisee, or someone who wants to know what Hafiz Group actually does — this reaches the principals directly."
            interests={["Federal services", "Franchising", "Construction", "Real estate", "General"]}
          />
        </div>
      </section>
    </SiteShell>
  );
}