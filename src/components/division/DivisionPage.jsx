import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import NaluDivider from "@/components/site/NaluDivider";
import ExperiencePromise from "./ExperiencePromise";
import HeroAtmosphere from "./HeroAtmosphere";
import { BRANDS, IMAGES } from "@/lib/brands";
import { DIVISION_CONTENT } from "@/lib/divisionContent";

export default function DivisionPage({ divisionKey }) {
  const content = DIVISION_CONTENT[divisionKey];
  const brand = BRANDS[divisionKey];
  const isLight = ["#FFFFFF", "#F8F9FA"].includes(brand.surface);
  const surface = isLight ? "#F8F9FA" : brand.surface;
  const text = isLight ? "#0F0F12" : "#FFFFFF";

  return (
    <SiteShell bg={surface} fg={text} division={brand}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <HeroAtmosphere variant={divisionKey} />
        <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: brand.dot }}
                aria-hidden="true"
              />
              {brand.phase}
            </span>

            <BrandLogo brand={brand} surface="dark" className="mt-8 h-20 w-52 sm:h-24 sm:w-64" />

            <h1 className="mt-8 font-display text-[clamp(2.2rem,5.2vw,4.2rem)] font-light leading-[1.02] tracking-[-0.035em]">
              {content.titleLines[0]}
              <br />
              <span className="font-semibold" style={{ color: brand.accent }}>
                {content.titleLines[1]}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              {content.lede}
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

            <p
              className="mt-8 border-l pl-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/40"
              style={{ borderColor: `${brand.accent}66` }}
            >
              {brand.phase} · Not yet open for client work
            </p>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-14 -top-14 h-40 w-40 rounded-full"
                  style={{ background: `radial-gradient(circle, ${brand.accent}14 0%, transparent 70%)` }}
                />
                <Image
                  src={IMAGES[divisionKey]}
                  alt={content.imageAlt}
                  fittingType="fill"
                  className="block h-[280px] w-full sm:h-[360px] lg:h-[440px]"
                />
                <div
                  className="absolute inset-0 border"
                  style={{ borderColor: `${brand.accent}55` }}
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 px-5 py-4"
                  style={{ backgroundColor: brand.accent, color: brand.ctaText }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                    {brand.phaseShort}
                  </p>
                  <p className="mt-1 font-display text-sm font-medium">In development</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40 lg:col-span-3">
            Overview
          </p>
          <div className="lg:col-span-9">
            <div className="grid gap-6 sm:grid-cols-2">
              {content.overview.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <p className="text-[14.5px] leading-[1.75] text-white/60">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {content.distinction && (
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-2xl border-l pl-5 text-[13.5px] leading-relaxed text-white/50" style={{ borderColor: `${brand.accent}66` }}>
                  {content.distinction}
                </p>
              </Reveal>
            )}

            <Reveal delay={0.16}>
              <div className="relative mt-10 overflow-hidden border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/25 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full"
                  style={{ background: `radial-gradient(circle, ${brand.accent}14 0%, transparent 70%)` }}
                />
                <p
                  className="relative font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: brand.accent }}
                >
                  {content.focus.label}
                </p>
                <p className="relative mt-3 max-w-2xl text-[14px] leading-[1.7] text-white/60">
                  {content.focus.body}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <NaluDivider top={surface} bottom={surface} accent={brand.accent} />

      {/* SCOPE */}
      <section id="scope" className="bg-white/[0.02]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              dark
              accent={brand.accent}
              kicker="Planned scope"
              title="Three lines of work."
              lede="Defined now, delivered when the company opens."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border-t border-white/10 sm:grid-cols-3">
            {content.items.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="h-full border-b border-white/10 py-8 transition-colors duration-300 hover:border-white/30 sm:pr-8">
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
      <section style={{ backgroundColor: brand.accent }} className="text-[#171614]">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#171614]/60">
              How we will work
            </p>
            <h2 className="mt-5 max-w-sm font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-light leading-[1.1] tracking-[-0.03em]">
              The standard does not change with the market.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {content.standards.map((item, index) => (
                <Reveal key={item} delay={index * 0.06}>
                  <li className="flex items-start gap-4 border-b border-[#171614]/20 pb-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#171614]/50">
                      0{index + 1}
                    </span>
                    <p className="text-[14px] leading-relaxed text-[#171614]/80">{item}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal>
              <p
                className="font-mono text-[10px] uppercase tracking-[0.24em]"
                style={{ color: brand.accent }}
              >
                The experience
              </p>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-light leading-[1.1] tracking-[-0.03em]">
                {content.experience.title}
              </h2>
              <div className="mt-6 space-y-4">
                {content.experience.body.map((paragraph, index) => (
                  <p key={index} className="text-[14px] leading-[1.75] text-white/55">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {content.experience.points.map(([label, body], index) => (
              <Reveal key={label} delay={index * 0.07}>
                <div className="border-t border-white/10 py-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                    {label}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-white/70">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ExperiencePromise accent={brand.accent} />

      {/* INQUIRY */}
      <section id="inquiry" style={{ backgroundColor: surface }}>
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            dark
            brand={brand}
            heading={content.inquiry.heading}
            lede={content.inquiry.lede}
            interests={content.inquiry.interests}
          />
        </div>
      </section>
    </SiteShell>
  );
}