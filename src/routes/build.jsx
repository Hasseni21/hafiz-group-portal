import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import HeroAtmosphere from "@/components/division/HeroAtmosphere";
import BuildPipeline from "@/components/division/BuildPipeline";
import { BRANDS, IMAGES } from "@/lib/brands";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Hafiz Build — Commercial construction (Phase II)" },
      {
        name: "description",
        content:
          "Hafiz Build is the group's planned commercial construction and renovation arm — a trades-led general contracting company in development for Phase II.",
      },
    ],
  }),
  component: BuildPage,
});

const SERVICES = [
  [
    "Commercial construction",
    "Ground-up build for small commercial, retail and light industrial projects.",
  ],
  [
    "Renovation and tenant improvement",
    "Interior build-outs, system upgrades and occupied-space renovation.",
  ],
  [
    "Design-build coordination",
    "One contract from drawings through closeout, with the trades held to the same standard.",
  ],
];

const STANDARDS = [
  "One principal on every job, from pre-construction through punch list",
  "Written scopes, schedules and change orders — no verbal variations",
  "Vetted trade partners held to the group's insurance and safety requirements",
  "Closeout documentation delivered as a package, not an afterthought",
];

function BuildPage() {
  const brand = BRANDS.build;

  return (
    <SiteShell active="/build" bg="#0F0F12" fg="#FFFFFF" division={brand}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <HeroAtmosphere variant="build" />
        <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: brand.accent }}
              />
              {brand.phase}
            </span>

            <BrandLogo brand={brand} surface="dark" className="mt-8 h-20 w-52 sm:h-24 sm:w-64" />

            <h1 className="mt-8 font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-light leading-[1.0] tracking-[-0.035em]">
              Built to last,
              <br />
              <span className="font-semibold" style={{ color: brand.accent }}>
                finished to standard.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              Hafiz Build will deliver commercial construction and renovation — a trades-led general
              contracting arm serving the group's own portfolio and outside clients.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#inquiry"
                style={{ backgroundColor: brand.cta, color: brand.ctaText }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Register interest
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#scope"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Planned scope
              </a>
            </div>

            <p className="mt-8 border-l pl-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/40" style={{ borderColor: `${brand.accent}66` }}>
              Phase II · Not yet accepting contracts
            </p>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <Image
                  src={IMAGES.build}
                  alt="Steel framing of a commercial building at golden hour"
                  fittingType="fill"
                  className="block h-[280px] w-full sm:h-[360px] lg:h-[440px]"
                />
                <div
                  className="absolute inset-0 border"
                  style={{ borderColor: `${brand.accent}55` }}
                />
                <div
                  className="absolute bottom-0 left-0 px-5 py-4"
                  style={{ backgroundColor: brand.accent, color: brand.ctaText }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                    Phase II
                  </p>
                  <p className="mt-1 font-display text-sm font-medium">In development</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BuildPipeline />

      {/* SCOPE */}
      <section id="scope" className="bg-[#141418]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              dark
              accent={brand.accent}
              kicker="Planned scope"
              title="Three ways we intend to build."
              lede="Defined now, delivered when the company opens in Phase II."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border-t border-white/10 sm:grid-cols-3">
            {SERVICES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="h-full border-b border-white/10 py-8 sm:pr-8">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.02em] text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/50">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STANDARDS BAND */}
      <section style={{ backgroundColor: brand.accent }} className="text-[#0F0F12]">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F0F12]/60">
              How we will work
            </p>
            <h2 className="mt-5 max-w-sm font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-light leading-[1.1] tracking-[-0.03em]">
              The standard does not change with the market.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {STANDARDS.map((item, index) => (
                <Reveal key={item} delay={index * 0.06}>
                  <li className="flex items-start gap-4 border-b border-[#0F0F12]/20 pb-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#0F0F12]/50">
                      0{index + 1}
                    </span>
                    <p className="text-[14px] leading-relaxed text-[#0F0F12]/80">{item}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="bg-[#0F0F12]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            dark
            brand={brand}
            heading="Register interest."
            lede="Hafiz Build is not open for contracts yet. If you have a project coming up, tell us now and we will come back to you as the company opens."
            interests={["Upcoming project", "Trade partnership", "Group portfolio", "General"]}
          />
        </div>
      </section>
    </SiteShell>
  );
}