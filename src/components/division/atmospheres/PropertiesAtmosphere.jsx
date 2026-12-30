const LEDGER = {
  backgroundImage:
    "repeating-linear-gradient(48deg, rgba(168,148,126,0.12) 0px, rgba(168,148,126,0.12) 1px, transparent 1px, transparent 26px)",
  maskImage: "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 94%)",
  WebkitMaskImage: "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 94%)",
};

export default function PropertiesAtmosphere() {
  return <div className="absolute inset-0" style={LEDGER} />;
}