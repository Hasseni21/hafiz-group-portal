import { cn } from "@/lib/utils";

const WAVE =
  "M0,80 C120,42 240,42 360,80 C480,118 600,118 720,80 C840,42 960,42 1080,80 C1200,118 1320,118 1440,80";

export default function NaluLines({ className, stroke = "#B98BD4", opacity = 1 }) {
  return (
    <div
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
      style={{ opacity }}
    >
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-full w-full">
        <path
          className="nalu-flow"
          d={WAVE}
          fill="none"
          stroke={stroke}
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeDasharray="7 15"
        />
        <path
          className="nalu-flow"
          d={WAVE}
          transform="translate(0,22)"
          fill="none"
          stroke={stroke}
          strokeOpacity="0.32"
          strokeWidth="1.1"
          strokeDasharray="5 19"
          style={{ animationDuration: "46s" }}
        />
        <path
          className="nalu-flow"
          d={WAVE}
          transform="translate(0,-22)"
          fill="none"
          stroke={stroke}
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="4 22"
          style={{ animationDuration: "58s", animationDirection: "reverse" }}
        />
      </svg>
    </div>
  );
}