import { motion } from "motion/react";
import { Download } from "lucide-react";
import { BRANDS, CAPABILITY_PDF_URL } from "@/lib/brands";
import { cn } from "@/lib/utils";

export default function CapabilityButton({ children, className }) {
  const brand = BRANDS.federal;

  return (
    <motion.a
      href={CAPABILITY_PDF_URL}
      download="hafiz-federal-capability-statement.pdf"
      target="_blank"
      rel="noopener noreferrer"
      style={{ backgroundColor: brand.cta, color: brand.ctaText }}
      whileHover={{ y: -2, scale: 1.02, boxShadow: "0 14px 32px -12px rgba(185,139,212,0.6)" }}
      whileTap={{ y: 0, scale: 0.98, boxShadow: "0 0 0 0 rgba(185,139,212,0)" }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em]",
        className
      )}
    >
      <Download className="h-3.5 w-3.5" />
      {children}
    </motion.a>
  );
}