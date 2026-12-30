import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import SiteShell from "@/components/site/SiteShell";
import Reveal from "@/components/site/Reveal";
import BrandLogo from "@/components/site/BrandLogo";
import SectionHead from "@/components/site/SectionHead";
import InquiryForm from "@/components/site/InquiryForm";
import ExperiencePromise from "@/components/division/ExperiencePromise";
import PerformanceArchitecture from "@/components/division/PerformanceArchitecture";
import HeroAtmosphere from "@/components/division/HeroAtmosphere";
import { BRANDS, IMAGES } from "@/lib/brands";

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: "Hafiz Wellness LLC — Fitness franchising" },
      {
        name: "description",
        content:
          "Hafiz Wellness LLC is building a franchised fitness model: a compact studio format, a defined operating playbook and owner-level support for every franchisee.",
      },
    ],
  }),
  component: WellnessPage,
});

const MODEL = [
  [
    "The studio",
    "A compact strength and conditioning floor — sized to fit neighborhood retail rather than big-box space.",
  ],
  [
    "The membership",
    "Simple, month-to-month access with coached sessions and open-floor training in the same room.",
  ],
  [
    "The playbook",
    "Written standards for opening, staffing, cleaning, programming and member communication.",
  ],
  [
    "The support",
    "Owner-level reviews with the group's principals — not a distant franchise help desk.",
  ],
];

const FRANCHISEE_SUPPORT = [
  "Territory review and site selection criteria",
  "Build-out and equipment standards",
  "Pre-opening training for the owner and first hires",
  "Operating playbook and membership systems",
  "Brand, marketing and launch support",
  "Ongoing performance reviews with the group",
];

const STUDIOS = [
  [
    "Amenity rich, not exclusive",
    "Recovery space, showers, a quiet room, childcare hours and real coaching included in the membership — not sold back to you as an upgrade. Comfort should never be a premium tier.",
  ],
  [
    "Inclusive by design",
    "Every age, every body, every starting point. No mirror-wall intimidation, no dress code, no minimum fitness required to belong here.",
  ],
  [
    "Comfortable, not 'luxury'",
    "We are wary of that word; it usually means expensive and exclusive. We want the other thing: a place that feels genuinely good to walk into and that anyone in the neighborhood can join.",
  ],
  [
    "The way out is as good as the way in",
    "Month-to-month, no retention tricks, no fees invented at cancellation. If someone leaves, they should leave feeling well treated.",
  ],
];

function WellnessPage() {
  const brand = BRANDS.wellness;

  return (
    <SiteShell active="/wellness" bg="#FFFFFF" fg="#0F0F12" division={brand}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <HeroAtmosphere variant="wellness" />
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
              Strength,
              <br />
              <span className="font-semibold">standardized.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/65">
              Hafiz Wellness LLC is building a franchised fitness model: a compact studio, a defined
              operating playbook, and a brand a franchisee can actually run. The group will also
              open studios of its own — amenity-rich, inclusive, and built around how members feel
              walking out.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#inquiry"
                style={{ backgroundColor: brand.cta, color: brand.ctaText }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Request franchise information
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#model"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                See the model
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <Image
                  src={IMAGES.wellness}
                  alt="A Hafiz Wellness studio floor with strength equipment and daylight"
                  fittingType="fill"
                  className="block h-[280px] w-full sm:h-[360px] lg:h-[440px]"
                />
                <div
                  className="absolute inset-0 border"
                  style={{ borderColor: `${brand.accent}33` }}
                />
                <div className="absolute bottom-0 left-0 bg-white px-5 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F0F12]/40">
                    Phase I
                  </p>
                  <p className="mt-1 font-display text-sm font-medium">Franchise development</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PerformanceArchitecture />

      {/* MODEL */}
      <section id="model" className="bg-[#F6F5F2]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHead
              accent={brand.accent}
              kicker="The model"
              title="Four parts, deliberately simple."
              lede="A studio small enough to run well, with standards clear enough to repeat."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 border-t border-[#0F0F12]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0F0F12]/10">
            {MODEL.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07} className="lg:px-7 lg:first:pl-0">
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

      {/* FRANCHISEE SUPPORT */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHead
                accent={brand.accent}
                kicker="For franchisees"
                title="You get the playbook. You also get us."
                lede="Franchise support is not a portal and a quarterly call. Every owner has direct access to the people who wrote the standards."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 border-l-2 pl-5 text-[13.5px] leading-relaxed text-[#0F0F12]/55" style={{ borderColor: brand.accent }}>
                Investment ranges, fees and territory availability are shared during the franchise
                disclosure process — not before.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {FRANCHISEE_SUPPORT.map((item, index) => (
                <Reveal key={item} delay={index * 0.05}>
                  <div className="flex h-full items-start gap-3 border border-[#0F0F12]/10 p-5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center"
                      style={{ backgroundColor: `${brand.accent}14`, color: brand.accent }}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <p className="text-[13px] leading-relaxed text-[#0F0F12]/70">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY-OWNED STUDIOS */}
      <section id="studios" className="bg-[#F6F5F2]">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHead
                accent={brand.accent}
                kicker="Beyond franchising"
                title="We are opening our own studios, too."
                lede="Franchising is how the model scales. It is not the whole plan — the group intends to open and operate company-owned studios, the rooms where the standard gets set before anyone else is asked to follow it."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p
                className="mt-8 border-l-2 pl-5 text-[13.5px] leading-relaxed text-[#0F0F12]/55"
                style={{ borderColor: brand.accent }}
              >
                Company-owned studios will run on the same playbook as franchisees — same
                standards, same training, no exceptions for the flagship.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {STUDIOS.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="border-t border-[#0F0F12]/10 py-6">
                  <h3 className="font-display text-base font-medium tracking-[-0.01em]">{title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#0F0F12]/60">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DARK BAND */}
      <section className="bg-[#0E4A45] text-white">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                  Phase I
                </p>
                <h2 className="mt-5 max-w-xl font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-light leading-[1.1] tracking-[-0.03em]">
                  The first territories open with the brand in 2027.
                </h2>
                <p className="mt-5 max-w-lg text-[14.5px] leading-[1.7] text-white/60">
                  Hafiz Wellness launches alongside Hafiz Federal in January 2027. Owners who
                  inquire now are part of the first territory conversations, with the operating
                  standards still being shaped by the founding team.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <BrandLogo brand={brand} surface="dark" className="h-16 w-40 lg:ml-auto" />
            </div>
          </div>
        </div>
      </section>

      <ExperiencePromise accent={brand.accent} />

      {/* INQUIRY */}
      <section id="inquiry" className="bg-[#F6F5F2]">
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <InquiryForm
            brand={brand}
            heading="Franchise inquiry."
            lede="Tell us about your market and your timeline. We will send the model overview and where territories stand."
            interests={["Franchise ownership", "Site / territory", "Investment details", "General"]}
          />
        </div>
      </section>
    </SiteShell>
  );
}