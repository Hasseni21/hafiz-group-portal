import { motion } from "motion/react";
import { Download } from "lucide-react";
import { CAPABILITY_PDF_URL } from "@/lib/brands";
import { cn } from "@/lib/utils";

export default function CapabilityButton({ children, className }) {
  return (
    <motion.a
      href={CAPABILITY_PDF_URL}
      download="hafiz-federal-capability-statement.pdf"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2, scale: 1.02, boxShadow: "0 14px 32px -12px rgba(75,29,82,0.65)" }}
      whileTap={{ y: 0, scale: 0.98, boxShadow: "0 0 0 0 rgba(75,29,82,0)" }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "inline-flex items-center justify-center gap-2 border border-[#8A4F94]/60 bg-[#4B1D52] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#5E2568]",
        className
      )}
    >
      <Download className="h-3.5 w-3.5" />
      {children}
    </motion.a>
  );
}