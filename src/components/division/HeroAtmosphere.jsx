import FederalAtmosphere from "./atmospheres/FederalAtmosphere";
import WellnessAtmosphere from "./atmospheres/WellnessAtmosphere";
import BuildAtmosphere from "./atmospheres/BuildAtmosphere";
import RealtyAtmosphere from "./atmospheres/RealtyAtmosphere";
import LivingAtmosphere from "./atmospheres/LivingAtmosphere";
import DiningAtmosphere from "./atmospheres/DiningAtmosphere";
import HospitalityAtmosphere from "./atmospheres/HospitalityAtmosphere";
import PropertiesAtmosphere from "./atmospheres/PropertiesAtmosphere";

const ATMOSPHERES = {
  federal: FederalAtmosphere,
  wellness: WellnessAtmosphere,
  build: BuildAtmosphere,
  realty: RealtyAtmosphere,
  living: LivingAtmosphere,
  dining: DiningAtmosphere,
  hospitality: HospitalityAtmosphere,
  properties: PropertiesAtmosphere,
};

export const ATMOSPHERE_BASE = {
  federal: "#1E0B24",
  wellness: "#141517",
  build: "#1C1C1E",
  realty: "#161F28",
  living: "#1A1817",
  dining: "#171413",
  hospitality: "#131817",
  properties: "#171614",
};

export default function HeroAtmosphere({ variant, bare = false, className = "" }) {
  const Atmosphere = ATMOSPHERES[variant];
  if (!Atmosphere) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
      style={bare ? undefined : { backgroundColor: ATMOSPHERE_BASE[variant] }}
    >
      <Atmosphere />
    </div>
  );
}