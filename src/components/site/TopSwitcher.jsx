import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, X } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import { BRANDS, PHASES, SWITCHER } from "@/lib/brands";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];

function MenuLink({ brand, isActive }) {
  return (
    <Link
      to={brand.path}
      className={cn(
        "relative flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12.5px] transition-colors",
        isActive ? "text-white" : "text-white/55 hover:text-white"
      )}
    >
      {isActive && (
        <motion.span
          layoutId="switcher-pill"
          aria-hidden="true"
          className="absolute inset-0 rounded-md border border-white/15 bg-white/10"
          transition={{ type: "tween", duration: 0.3, ease: EASE }}
        />
      )}
      <span
        className="relative h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: brand.dot }}
      />
      <span className="relative">{brand.name}</span>
    </Link>
  );
}

export default function TopSwitcher() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const active = SWITCHER.find((brand) => brand.path === pathname) ?? BRANDS.group;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-11 border-b border-white/10 bg-[#0F0F12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <BrandLogo brand={BRANDS.group} className="h-6 sm:h-7" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-white/80 md:hidden">
            Hafiz Group Co.
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-white/80 md:inline">
            A Hafiz Group Company
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Company menu"
          className="ml-auto flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: active.dot }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">{active.short}</span>
          <ChevronDown
            className={cn("h-3 w-3 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close company menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-11 z-40 cursor-default bg-[#0F0F12]/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.div
              className="fixed inset-x-0 top-11 z-50 max-h-[calc(100dvh-2.75rem)] overflow-y-auto border-b border-white/10 bg-[#0F0F12] px-4 pb-8 pt-5 sm:px-6 lg:absolute lg:inset-x-auto lg:right-4 lg:top-full lg:mt-2 lg:w-[780px] lg:border lg:border-white/10 lg:px-6 lg:shadow-2xl"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/35">
                  Eight companies · four phases
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="text-white/45 transition-colors hover:text-white lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <MenuLink brand={BRANDS.group} isActive={pathname === "/"} />

              <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {PHASES.map((phase) => (
                  <div key={phase.key}>
                    <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">
                        {phase.label}
                      </p>
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/25">
                        {phase.status}
                      </p>
                    </div>
                    <ul className="mt-2 space-y-0.5">
                      {phase.items.map((brand) => (
                        <li key={brand.key}>
                          <MenuLink brand={brand} isActive={pathname === brand.path} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}