import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import DivisionCard from "@/components/site/DivisionCard";
import { PHASES } from "@/lib/brands";

export default function DivisionDirectory({ hovered, setHovered }) {
  return (
    <section id="divisions" className="border-t border-white/10 bg-[#0F0F12] text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHead
            dark
            kicker="The companies"
            title="Eight companies. Four phases. One standard."
            lede="Two divisions open in each phase. Hover a company to trace its line in the wave above."
          />
        </Reveal>

        <div className="mt-14 space-y-12 lg:space-y-14">
          {PHASES.map((phase) => (
            <div key={phase.key} className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3">
                <Reveal>
                  <div className="flex items-baseline gap-3 border-t border-white/15 pt-4 lg:flex-col lg:items-start lg:gap-1.5">
                    <p className="font-display text-lg font-medium tracking-[-0.01em] text-white">
                      {phase.label}
                    </p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35">
                      {phase.status}
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:gap-5">
                {phase.items.map((brand, index) => (
                  <Reveal key={brand.key} delay={index * 0.07} className="h-full">
                    <DivisionCard
                      brand={brand}
                      index={index}
                      onHoverChange={(active) =>
                        setHovered((current) =>
                          active ? brand.key : current === brand.key ? null : current
                        )
                      }
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-md text-[12.5px] leading-relaxed text-white/30">
          Hovered state is shared with the nalu wave in the hero — each company keeps its own
          contour line.
        </p>
      </div>
    </section>
  );
}