import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

/**
 * surface="light" → dark artwork on a light section (multiply drops the white plate)
 * surface="dark"  → white artwork on a dark section (screen drops the black plate)
 */
export default function BrandLogo({ brand, surface = "light", className }) {
  const src = surface === "light" ? brand.logoLight : brand.logoInverted;

  return (
    <Image
      src={src}
      alt={`${brand.name} logo`}
      fittingType="fit"
      className={cn(
        "block",
        surface === "light" ? "mix-blend-multiply" : "mix-blend-screen",
        className
      )}
    />
  );
}