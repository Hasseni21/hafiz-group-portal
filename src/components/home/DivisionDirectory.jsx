import { useState } from "react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import DivisionCard from "@/components/site/DivisionCard";
import WaveDivider from "./WaveDivider";
import { DIVISIONS } from "@/lib/brands";

export default function DivisionDirectory() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <WaveDivider hovered={hovered} />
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
      </section>
    </>
  );
}