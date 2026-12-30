import { Link } from "@tanstack/react-router";
import { BRANDS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, SWITCHER } from "@/lib/brands";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0F0F12] text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo brand={BRANDS.group} surface="dark" className="h-16 w-40" />
            <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-white/50">
              A holding company building operating businesses with patience, shared standards and
              one accountable team.
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              Honolulu, Hawaiʻi
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              Companies
            </p>
            <ul className="mt-5 space-y-3">
              {SWITCHER.map((brand) => (
                <li key={brand.path}>
                  <Link
                    to={brand.path}
                    className="text-[13.5px] text-white/65 transition-colors hover:text-white"
                  >
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              Contact
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-block border-b border-white/20 pb-1 text-[13.5px] text-white/70 transition-colors hover:border-white hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="mt-4 block text-[13.5px] text-white/65 transition-colors hover:text-white"
            >
              {CONTACT_PHONE}
            </a>
            <p className="mt-8 max-w-xs text-[13px] leading-relaxed text-white/40">
              Phase I companies launch January 2027. Phase II companies are in development and not
              yet open for contracts or clients.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            © 2026 Hafiz Group LLC
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            A Hafiz Group Company
          </p>
        </div>
      </div>
    </footer>
  );
}