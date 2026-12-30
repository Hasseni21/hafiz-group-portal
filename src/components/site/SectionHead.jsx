import { cn } from "@/lib/utils";

export default function SectionHead({ kicker, title, lede, dark = false, size = "default", className }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {kicker && (
        <p
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.24em]",
            dark ? "text-white/45" : "text-[#0F0F12]/45"
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "mt-5 font-display font-light leading-[1.05] tracking-[-0.03em]",
          size === "sm" ? "text-[clamp(1.45rem,2.6vw,2rem)]" : "text-[clamp(1.85rem,4vw,3.1rem)]",
          dark ? "text-white" : "text-[#0F0F12]"
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-5 max-w-xl text-[15px] leading-[1.7]",
            dark ? "text-white/60" : "text-[#0F0F12]/60"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}