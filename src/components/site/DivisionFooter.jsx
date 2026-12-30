import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import HeroAtmosphere, { ATMOSPHERE_BASE } from "@/components/division/HeroAtmosphere";
import {
  BRANDS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  DIVISIONS,
} from "@/lib/brands";

const MOTIF_MASK = {
  maskImage: "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 100%)",
  WebkitMaskImage: "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 100%)",
};

const KICKER = "font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35";

export default function DivisionFooter({ brand }) {
  const index = DIVISIONS.findIndex((item) => item.key === brand.key);
  const prev = DIVISIONS[(index - 1 + DIVISIONS.length) % DIVISIONS.length];
  const next = DIVISIONS[(index + 1) % DIVISIONS.length];

  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{ backgroundColor: ATMOSPHERE_BASE[brand.key] }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ backgroundColor: brand.accent }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-40"
        style={MOTIF_MASK}
        aria-hidden="true"
      >
        <HeroAtmosphere variant={brand.key} bare />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BrandLogo brand={brand} surface="dark" className="h-9 w-32" />
            <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">
              {brand.phase}
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-white/45">
              Honolulu, Hawaiʻi — a division of Hafiz Group LLC.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className={KICKER}>Portfolio order</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to={prev.path}
                className="group border border-white/10 px-3 py-3 transition-colors hover:border-white/30"
              >
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                  <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                  Prev
                </span>
                <span className="mt-1.5 block text-[12.5px] font-medium text-white/80 group-hover:text-white">
                  {prev.short}
                </span>
              </Link>
              <Link
                to={next.path}
                className="group border border-white/10 px-3 py-3 text-right transition-colors hover:border-white/30"
              >
                <span className="flex items-center justify-end gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                  Next
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1.5 block text-[12.5px] font-medium text-white/80 group-hover:text-white">
                  {next.short}
                </span>
              </Link>
            </div>

            <Link
              to="/"
              className="group mt-3 flex items-center gap-3 border border-white/10 px-3 py-2.5 transition-colors hover:border-white/30"
            >
              <BrandLogo brand={BRANDS.group} surface="dark" className="h-5 w-24" />
              <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.16em] text-white/30 group-hover:text-white/60">
                Back to group
              </span>
            </Link>
          </div>

          <div className="lg:col-span-3">
            <p className={KICKER}>Direct contact</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 block border-b border-white/10 pb-2 text-[13px] text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="mt-3 block border-b border-white/10 pb-2 text-[13px] text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              {CONTACT_PHONE}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/25">
            © Hafiz Group LLC · {brand.name}
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/25">
            {brand.phaseShort} · A Hafiz Group Company
          </p>
        </div>
      </div>
    </footer>
  );
}