import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { Image } from "@/components/ui/image";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import NaluLines from "@/components/site/NaluLines";
import NaluDivider from "@/components/site/NaluDivider";
import InquiryForm from "@/components/site/InquiryForm";
import { BRANDS, IMAGES } from "@/lib/brands";
import { downloadCapabilityStatement } from "@/lib/capabilityStatement";

export const Route = createFileRoute("/federal")({
  head: () => ({
    meta: [
      { title: "Hafiz Federal LLC — Federal services, launching January 2027" },
      {
        name: "description",
        content:
          "Hafiz Federal LLC delivers facilities, program and administrative support to federal civilian, defense, and state and local agencies. Capability statement available for download. Launching January 2027.",
      },
    ],
  }),
  component: FederalPage,
});

const COMPETENCIES = [
  [
    "Facilities support",
    "Base operations, custodial, grounds and maintenance coordination delivered against a written quality control plan.",
  ],
  [
    "Program management",
    "Scheduling, reporting, risk tracking and stakeholder communication for multi-site programs.",
  ],
  [
    "Administrative services",
    "Records, correspondence, data entry, meeting support and workflow administration.",
  ],
  [
    "Logistics support",
    "Receiving, warehousing, inventory accountability and distribution — built for island freight.",
  ],
  [
    "Construction support",
    "Renovation, repair and minor construction delivered with vetted trade partners.",
  ],
  [
    "Workforce support",
    "Recruiting, onboarding, training records and staffing support for recurring requirements.",
  ],
];

const DIFFERENTIATORS = [
  [
    "Hands-on client attention",
    "The person who answers your call is the person accountable for delivery. One program manager, no account layer.",
  ],
  [
    "Compliance from day one",
    "Quality control, safety and reporting documentation are in place before the first task order, not after.",
  ],
  [
    "Island logistics fluency",
    "Hawaiʻi-based and built for freight timelines, vendor lead times and the realities of delivering off the mainland.",
  ],
];

const NAICS = [
  ["561210", "Facilities Support Services"],
  ["541611", "Administrative Management Consulting"],
  ["561720", "Janitorial Services"],
  ["236220", "Commercial and Institutional Building Construction"],
  ["561110", "Office Administrative Services"],
];

const COMPANY_DATA = [
  ["Legal entity", "Hafiz Federal LLC"],
  ["Structure", "Limited liability company — State of Hawaiʻi"],
  ["Parent", "Hafiz Group LLC"],
  ["Launch", "January 2027"],
  ["UEI / CAGE", "Available on request"],
  ["Socioeconomic status", "Available on request"],
];

const BUYERS = [
  [
    "Federal civilian",
    "Department and agency facilities, administrative and program support requirements.",
  ],
  [
    "Defense agencies",
    "Facilities operations, logistics and construction support on and around installations.",
  ],
  [
    "State and local",
    "County, municipal and state-level facilities and administrative services.",
  ],
];

function FederalPage() {
  const brand = BRANDS.federal;
  const [busy, setBusy] = useState(false);

  const handleDownload = () => {
    setBusy(true);
    try {
      downloadCapabilityStatement();
    } finally {
      window.setTimeout(() => setBusy(false), 800);
    }
  };

  return (
    <SiteShell active="/federal" bg="#1E0B24" fg="#FFFFFF">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={IMAGES.federal}
            alt=""
            fittingType="fill"
            className="h-full w-full opacity-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E0B24]/75 via-[#1E0B24]/90 to-[#1E0B24]" />
        </div>

        <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: brand.dot }}
              />
              {brand.phase}
            </span>

            <BrandLogo brand={brand} surface="dark" className="mt-8 h-20 w-52 sm:h-24 sm:w-64" />

            <h1 className="mt-8 font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-light leading-[1.0] tracking-[-0.035em]">
              Federal capability,
              <br />
              <span className="font-semibold">built to specification.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              Hafiz Federal LLC delivers facilities, program and administrative support to federal
              civilian, defense, and state and local agencies — structured for documentation and
              accountability from the first day of performance.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                style={{ backgroundColor: brand.cta, color: brand.ctaText }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                <Download className="h-3.5 w-3.5" />
                {busy ? "Preparing" : "Capability statement"}
              </button>
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Procurement inquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8 lg:sticky lg:top-24">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Capability statement
              </p>
              <h2 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.02em]">
                One page. What a contracting officer needs.
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-white/55">
                Core competencies, differentiators, target NAICS codes and company data — generated
                as a PDF, ready to attach to a sources-sought response.
              </p>

              <button
                type="button"
                onClick={handleDownload}
                style={{ backgroundColor: brand.cta, color: brand.ctaText }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                <Download className="h-3.5 w-3.5" />
                {busy ? "Preparing PDF" : "Download PDF"}
              </button>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.14em]">
                {COMPANY_DATA.slice(2, 5).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4">
                    <span className="text-white/35">{key}</span>
                    <span className="text-right text-white/70">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <NaluLines className="absolute inset-x-0 bottom-0 h-20" opacity={0.7} />
      </section>

      {/* BUYERS */}
      <section className="border-b border-white/10 bg-[#1E0B24]">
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
      <section className="bg-[#1E0B24]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              dark
              kicker="Core competencies"
              title="Work we are built to perform."
              lede="Scoped, documented and delivered by a named program lead."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="h-full border-b border-white/10 py-8 sm:pr-8">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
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

      <NaluDivider top="#1E0B24" bottom="#25102C" />

      {/* DIFFERENTIATORS */}
      <section className="bg-[#25102C]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHead
                  dark
                  kicker="Differentiators"
                  title="Small enough to answer. Structured enough to deliver."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-10">
                {DIFFERENTIATORS.map(([title, body], index) => (
                  <Reveal key={title} delay={index * 0.08}>
                    <div className="border-l pl-6" style={{ borderColor: `${brand.dot}66` }}>
                      <h3 className="font-display text-[15px] font-medium text-white">{title}</h3>
                      <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-white/55">
                        {body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <NaluDivider top="#25102C" bottom="#1E0B24" />

      {/* NAICS + DATA */}
      <section className="bg-[#1E0B24]">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHead
                dark
                kicker="Target NAICS"
                title="Where we intend to compete."
                size="sm"
                lede="Primary and supporting codes for facilities, administrative and construction support requirements."
              />
            </Reveal>
            <div className="mt-8 border-t border-white/10">
              {NAICS.map(([code, label], index) => (
                <Reveal key={code} delay={index * 0.05}>
                  <div className="flex items-baseline gap-5 border-b border-white/10 py-4">
                    <span className="font-mono text-[11px] tracking-[0.08em] text-white/80">
                      {code}
                    </span>
                    <span className="text-[13.5px] text-white/55">{label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Company data
              </p>
              <div className="mt-5 border-t border-white/10">
                {COMPANY_DATA.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-6 border-b border-white/10 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                      {key}
                    </span>
                    <span className="text-right text-[13px] text-white/70">{value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[12.5px] leading-relaxed text-white/40">
                Registration details are shared directly with contracting officers and teaming
                partners during pre-launch discussions.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="border-t border-white/10 bg-[#1E0B24]">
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