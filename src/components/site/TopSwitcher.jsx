import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SWITCHER } from "@/lib/brands";
import { cn } from "@/lib/utils";

export default function TopSwitcher() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-11 border-b border-white/10 bg-[#0F0F12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40 md:hidden">
          Hafiz Group Co.
        </span>
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 md:inline">
          A Hafiz Group Company
        </span>

        <nav className="ml-auto flex items-center gap-1 overflow-x-auto no-scrollbar">
          {SWITCHER.map((brand) => {
            const isActive = brand.path === pathname;
            return (
              <Link
                key={brand.path}
                to={brand.path}
                className={cn(
                  "relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200",
                  isActive ? "text-white" : "text-white/45 hover:text-white/80"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="switcher-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                    transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <span
                  className="relative h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: brand.dot, opacity: isActive ? 1 : 0.5 }}
                />
                <span className="relative">{brand.short}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}