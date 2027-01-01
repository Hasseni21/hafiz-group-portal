import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import NaluLines from "@/components/site/NaluLines";
import InquiryForm from "@/components/site/InquiryForm";
import CapabilityButton from "@/components/site/CapabilityButton";
import HeroAtmosphere from "@/components/division/HeroAtmosphere";
import { BRANDS } from "@/lib/brands";
import {
  BUYERS,
  COMPANY_DATA,
  CONTACT,
  COMPETENCIES,
  DIFFERENTIATORS,
  NAICS,
  PAST_PERFORMANCE,
  TEAMING,
} from "@/lib/federalData";

export const Route = createFileRoute("/federal")({
  head: () => ({
    meta: [
      { title: "Hafiz Federal LLC — Defense & civilian solutions, launching January 2027" },
      {
        name: "description",
        content:
          "Hafiz Federal LLC delivers agile technical program management, enterprise SaaS deployment and mission support for federal civilian, defense, and state and local agencies. Capability statement available for download.",
      },
    ],
  }),
  component: FederalPage,
});

function FederalPage() {
  const brand = BRANDS.federal;

  return (
    <SiteShell bg="#121215" fg="#FFFFFF" division={brand}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <HeroAtmosphere variant="federal" />

        <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.dot }} />
              {brand.phase}
            </span>

            <BrandLogo brand={brand} surface="dark" className="mt-8 h-20 w-52 sm:h-24 sm:w-64" />

            <h1 className="mt-8 font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-light leading-[1.0] tracking-[-0.035em]">
              Defense & civilian
              <br />
              <span className="font-semibold">program execution.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              Agile technical program management, enterprise SaaS deployment and mission support
              across the Indo-Pacific and the National Capital Region — for federal civilian,
              defense, and state and local agencies.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <CapabilityButton>Capability statement</CapabilityButton>
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Procurement inquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-[#8A4F94]/45 bg-[#211329]/90 p-6 backdrop-blur-sm sm:p-8 lg:sticky lg:top-24">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#8A4F94]"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Capability statement · PDF
              </p>
              <h2 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.02em]">
                One page. What a contracting officer needs.
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-white/55">
                Core competencies, differentiators, past performance, NAICS codes and procurement
                data — ready to attach to a sources-sought response.
              </p>

              <CapabilityButton className="mt-6 w-full">Download PDF</CapabilityButton>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.14em]">
                {[COMPANY_DATA[2], COMPANY_DATA[3], COMPANY_DATA[4]].map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4">
                    <span className="shrink-0 text-white/35">{key}</span>
                    <span className="text-right text-white/70">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <NaluLines
          className="absolute inset-x-0 bottom-0 h-20"
          stroke="#8A4F94"
          opacity={0.28}
        />
      </section>

      {/* BUYERS */}
      <section className="border-b border-white/10 bg-[#18181C]">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 lg:col-span-3">
            Buyers we serve
          </p>
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
            {BUYERS.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <p className="text-[13px] font-medium text-white">{title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/50">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMPETENCIES */}
      <section className="bg-[#121215]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              dark
              accent={brand.accent}
              kicker="Core competencies"
              title="Work we are built to perform."
              lede="Scoped, documented and delivered by a named program lead."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {COMPETENCIES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="h-full border-b border-white/10 py-8 sm:pr-8">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#A86BB3]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[15px] font-medium tracking-[-0.01em] text-white">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS + PAST PERFORMANCE */}
      <section
        className="border-t bg-[#18181C]"
        style={{ borderTopColor: "rgba(75,29,82,0.6)" }}
      >
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHead
                dark
                accent={brand.accent}
                kicker="Key differentiators"
                title="Small enough to answer. Structured enough to deliver."
              />
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {DIFFERENTIATORS.map(([title, body], index) => (
                <Reveal key={title} delay={index * 0.07}>
                  <div className="h-full border-l pl-6" style={{ borderColor: `${brand.dot}66` }}>
                    <h3 className="font-display text-[15px] font-medium text-white">{title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/55">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Past performance
              </p>
              <div className="mt-5 border-t border-white/10">
                {PAST_PERFORMANCE.map(([title, body]) => (
                  <div key={title} className="border-b border-white/10 py-5">
                    <p className="text-[14px] font-medium text-white">{title}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/50">{body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NAICS + PROCUREMENT DATA */}
      <section className="bg-[#121215]">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHead
                dark
                accent={brand.accent}
                kicker="Primary NAICS codes"
                title="Where we compete."
                size="sm"
              />
            </Reveal>
            <div className="mt-8 border-t border-white/10">
              {NAICS.map(([code, label], index) => (
                <Reveal key={code} delay={index * 0.04}>
                  <div className="flex items-baseline gap-5 border-b border-white/10 py-4">
                    <span className="border border-[#A86BB3]/40 px-2 py-0.5 font-mono text-[11px] tracking-[0.08em] text-[#A86BB3]">
                      {code}
                    </span>
                    <span className="text-[13.5px] text-white/55">{label}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Teaming vehicles
              </p>
              <ul className="mt-4 space-y-2.5">
                {TEAMING.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13.5px] text-white/60">
                    <span
                      className="h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: brand.dot }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Procurement data
              </p>
              <div className="mt-5 border-t border-white/10">
                {COMPANY_DATA.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-6 border-b border-white/10 py-3.5">
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                      {key}
                    </span>
                    <span className="text-right text-[13px] text-white/70">{value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[12.5px] leading-relaxed text-white/40">
                {CONTACT.poc.name}, {CONTACT.poc.title}. Honolulu, HI and Fairfax, VA (Washington,
                DC).
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`mailto:${CONTACT.procurement}`}
                  className="w-fit border-b border-white/20 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:border-white hover:text-white"
                >
                  {CONTACT.procurement} · Procurement
                </a>
                <a
                  href={`mailto:${CONTACT.poc.email}`}
                  className="w-fit border-b border-white/20 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:border-white hover:text-white"
                >
                  {CONTACT.poc.email} · Managing Principal
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="border-t border-white/10 bg-[#18181C]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            dark
            brand={brand}
            heading="Teaming and procurement."
            lede="Sources sought, teaming arrangements, pre-launch conversations and subcontracting questions all reach the same inbox — and the same person."
            interests={["Teaming", "Sources sought", "Subcontracting", "Capability brief"]}
          />
        </div>
      </section>
    </SiteShell>
  );
}