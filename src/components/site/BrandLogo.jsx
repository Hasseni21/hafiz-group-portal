import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

/**
 * Every brand ships the same white SVG lockup (viewBox 565 × 390), so one file
 * works on all of the site's dark surfaces. The caller sets the height; the
 * width follows the artwork's own ratio and the internal fills are left as drawn.
 */
export default function BrandLogo({ brand, className }) {
  return (
    <Image
      src={brand.logo}
      alt={`${brand.name} logo`}
      style={{ width: "auto" }}
      className={cn("block object-contain", className)}
    />
  );
}