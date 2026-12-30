import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import HeroAtmosphere from "@/components/division/HeroAtmosphere";
import RealtyLedger from "@/components/division/RealtyLedger";
import { BRANDS, IMAGES } from "@/lib/brands";

export const Route = createFileRoute("/realty")({
  head: () => ({
    meta: [
      { title: "Hafiz Realty — Brokerage and asset stewardship (Phase II)" },
      {
        name: "description",
        content:
          "Hafiz Realty is the group's planned brokerage and asset stewardship company — representing buyers, sellers and the group's own real estate interests. Phase II.",
      },
    ],
  }),
  component: RealtyPage,
});

const SERVICES = [
  [
    "Brokerage",
    "Representation for buyers and sellers of residential and small commercial property, with one point of contact from listing to close.",
  ],
  [
    "Asset stewardship",
    "Long-horizon management of the group's own holdings — leasing, maintenance planning and capital decisions.",
  ],
  [
    "Portfolio reporting",
    "Clear, written reporting on value, performance and risk across a property portfolio.",
  ],
];

function RealtyPage() {
  const brand = BRANDS.realty;

  return (
    <SiteShell active="/realty" bg="#FFFFFF" fg="#0F0F12" division={brand}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <HeroAtmosphere variant="realty" />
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

            <h1 className="mt-8 font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-light leading-[1.0] tracking-[-0.035em] text-white">
              Property, held to
              <br />
              <span className="font-semibold">a longer horizon.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              Hafiz Realty will handle brokerage and asset stewardship across the group's real
              estate interests — and for a small number of clients who want the same discipline.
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
                href="#services"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Planned services
              </a>
            </div>

            <p className="mt-8 border-l pl-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/40" style={{ borderColor: `${brand.accent}88` }}>
              Phase II · Not yet licensed for client work
            </p>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <Image
                  src={IMAGES.realty}
                  alt="A modern interior at blue hour with floor to ceiling glass"
                  fittingType="fill"
                  className="block h-[280px] w-full sm:h-[360px] lg:h-[440px]"
                />
                <div
                  className="absolute inset-0 border"
                  style={{ borderColor: `${brand.accent}33` }}
                />
                <div className="absolute bottom-0 left-0 px-5 py-4" style={{ backgroundColor: brand.accent }}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                    Phase II
                  </p>
                  <p className="mt-1 font-display text-sm font-medium text-white">In development</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <RealtyLedger />

      {/* SERVICES */}
      <section id="services" className="bg-[#F4F5F6]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              accent={brand.accent}
              kicker="Planned services"
              title="Three lines of work."
              lede="Defined now, opened when the company is licensed and ready in Phase II."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 border-t border-[#0F0F12]/10 pt-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-[#0F0F12]/10">
            {SERVICES.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07} className="lg:px-8 lg:first:pl-0">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#0F0F12]/35">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#0F0F12]/60">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DARK BAND */}
      <section style={{ backgroundColor: brand.accent }} className="text-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">
                  The approach
                </p>
                <h2 className="mt-5 max-w-xl font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-light leading-[1.1] tracking-[-0.03em]">
                  Fewer listings, more attention.
                </h2>
                <p className="mt-5 max-w-lg text-[14.5px] leading-[1.7] text-white/70">
                  Hafiz Realty will be built the same way as the rest of the group: a small number
                  of relationships handled directly by the principal, rather than a volume book
                  passed between agents. When it opens, you will know exactly who is accountable.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <BrandLogo brand={brand} surface="dark" className="h-16 w-40 lg:ml-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            brand={brand}
            heading="Register interest."
            lede="Hafiz Realty is not yet open for client work. If you have a property question coming up, tell us now and we will come back to you as the company opens."
            interests={["Buying", "Selling", "Asset management", "General"]}
          />
        </div>
      </section>
    </SiteShell>
  );
}