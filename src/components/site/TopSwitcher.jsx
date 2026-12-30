import { Link } from "@tanstack/react-router";
import { SWITCHER } from "@/lib/brands";
import { cn } from "@/lib/utils";

export default function TopSwitcher({ active }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-11 border-b border-white/10 bg-[#0F0F12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40 md:hidden">
          Hafiz Group Co.
        </span>
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 md:inline">
          A Hafiz Group Company
        </span>

        <nav className="ml-auto flex items-center gap-4 overflow-x-auto no-scrollbar sm:gap-6">
          {SWITCHER.map((brand) => {
            const isActive = brand.path === active;
            return (
              <Link
                key={brand.path}
                to={brand.path}
                className={cn(
                  "group relative flex shrink-0 items-center gap-1.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                  isActive ? "text-white" : "text-white/45 hover:text-white/80"
                )}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full transition-opacity"
                  style={{ backgroundColor: brand.dot, opacity: isActive ? 1 : 0.5 }}
                />
                {brand.short}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-white transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}