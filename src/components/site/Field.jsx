import { cn } from "@/lib/utils";

export default function Field({ id, label, error, dark = false, children }) {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className={cn(
          "block font-mono text-[10px] uppercase tracking-[0.2em]",
          dark ? "text-white/40" : "text-[#0F0F12]/40"
        )}
      >
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      <p
        className={cn(
          "mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity",
          error ? "text-[#C25B48] opacity-100" : "opacity-0"
        )}
      >
        {error || "—"}
      </p>
    </div>
  );
}