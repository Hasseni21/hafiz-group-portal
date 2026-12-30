import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import DivisionCard from "@/components/site/DivisionCard";
import ValuesTicker from "@/components/site/ValuesTicker";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import { BRANDS, DIVISIONS } from "@/lib/brands";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hafiz Group LLC — Four companies, one standard" },
      {
        name: "description",
        content:
          "Hafiz Group LLC is a holding company in Honolulu, Hawaiʻi, building and operating companies across federal services, wellness, construction and real estate. New here? Start with the short version.",
      },
    ],
  }),
  component: HomePage,
});

const ORIENTATION = [
  [
    "What we are",
    "A holding company. We own and operate companies rather than sell one single service.",
  ],
  [
    "What we run",
    "Four companies across federal services, wellness, construction and real estate.",
  ],
  [
    "Where we are",
    "Honolulu, Hawaiʻi. Two companies launch January 2027; two follow in Phase II.",
  ],
];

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

const PHASE_ONE = [BRANDS.federal, BRANDS.wellness];
const PHASE_TWO = [BRANDS.build, BRANDS.realty];

function scrollTo(id) {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView();
}

function HomePage() {
  return (
    <SiteShell active="/" bg="#F8F9FA" fg="#0F0F12">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F0F12]/45">
              Hafiz Group LLC · Honolulu, Hawaiʻi
            </p>

            <h1 className="mt-8 font-display leading-[0.82] tracking-[-0.05em]">
              <span className="block text-[clamp(4rem,15vw,11rem)] font-light">HAFIZ</span>
              <span className="block text-[clamp(4rem,15vw,11rem)] font-semibold">GROUP</span>
            </h1>

            <p className="mt-8 max-w-lg text-[15px] leading-[1.75] text-[#0F0F12]/65">
              A holding company that builds and stewards operating businesses — federal services,
              wellness, construction and real estate — under one standard of execution.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("divisions")}
                className="group inline-flex items-center gap-2 bg-[#0F0F12] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                The companies
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("inquiry")}
                className="inline-flex items-center gap-2 border border-[#0F0F12]/20 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F0F12] transition-colors hover:border-[#0F0F12]"
              >
                Start an inquiry
              </button>
            </div>

            <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#0F0F12]/10 pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F0F12]/40">
                  Companies
                </p>
                <p className="mt-2 font-display text-2xl font-light">04</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F0F12]/40">
                  Phases
                </p>
                <p className="mt-2 font-display text-2xl font-light">02</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F0F12]/40">
                  Phase I launch
                </p>
                <p className="mt-2 font-display text-2xl font-light">2027</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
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
                    Hafiz Federal and Hafiz Wellness launch January 2027. Hafiz Build and Hafiz
                    Realty follow in Phase II.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ORIENTATION */}
      <section className="border-y border-[#0F0F12]/10 bg-white">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F0F12]/40 lg:col-span-3">
            New to Hafiz Group?
          </p>
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
            {ORIENTATION.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <p className="text-[13px] font-medium text-[#0F0F12]">{title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#0F0F12]/55">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
                  Hafiz Group LLC was formed to hold and grow companies that share the same
                  operating standard: clear scope, documented delivery and direct access to the
                  people doing the work. Each company has its own market, its own name and its own
                  accountability — but it does not start from zero.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="text-[14.5px] leading-[1.75] text-[#0F0F12]/60">
                  That means one finance function, one insurance posture, one hiring standard and one
                  principal who knows every engagement. Clients and contracting officers get the
                  attention of a small firm with the structure of a larger one — which is the whole
                  point.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section id="divisions" className="bg-[#0F0F12] text-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHead
                dark
                kicker="The companies"
                title="Four companies. One standard."
                lede="Two launch in Phase I. Two are in development. Each has its own market and its own accountable lead."
              />
            </Reveal>
            <div className="flex shrink-0 gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/70" /> Phase I
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" /> Phase II
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {DIVISIONS.map((brand, index) => (
              <Reveal key={brand.key} delay={index * 0.07} className="h-full">
                <DivisionCard brand={brand} index={index} />
              </Reveal>
            ))}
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
                    January 2027
                  </p>
                </div>
                <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.02em]">
                  Launching
                </h3>
                <ul className="mt-8 space-y-6">
                  {PHASE_ONE.map((brand) => (
                    <li key={brand.key} className="flex items-center gap-4">
                      <BrandLogo brand={brand} surface="light" className="h-10 w-24 shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-medium text-[#0F0F12]">{brand.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-[#0F0F12]/50">
                          {brand.key === "federal"
                            ? "Federal services"
                            : "Fitness franchising"}
                        </p>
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
                    Future state
                  </p>
                </div>
                <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.02em]">
                  In development
                </h3>
                <ul className="mt-8 space-y-6">
                  {PHASE_TWO.map((brand) => (
                    <li key={brand.key} className="flex items-center gap-4">
                      <BrandLogo brand={brand} surface="dark" className="h-10 w-24 shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-medium text-white">{brand.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-white/45">
                          {brand.key === "build" ? "Commercial construction" : "Brokerage and assets"}
                        </p>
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