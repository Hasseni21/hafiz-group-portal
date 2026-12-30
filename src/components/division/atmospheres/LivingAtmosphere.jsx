const SHAFTS = [
  { left: "3%", width: "9%", opacity: 0.14 },
  { left: "16%", width: "5%", opacity: 0.1 },
  { left: "27%", width: "13%", opacity: 0.14 },
  { left: "45%", width: "6%", opacity: 0.08 },
];

export default function LivingAtmosphere() {
  return (
    <>
      {SHAFTS.map((shaft) => (
        <div
          key={shaft.left}
          className="absolute -top-[12%] h-[124%]"
          style={{
            left: shaft.left,
            width: shaft.width,
            transform: "skewX(-14deg)",
            background: `linear-gradient(to bottom, rgba(200,182,166,${shaft.opacity}) 0%, rgba(200,182,166,${shaft.opacity * 0.32}) 56%, rgba(200,182,166,0) 100%)`,
          }}
        />
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-[0.03]" aria-hidden="true">
        <filter id="hafiz-living-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hafiz-living-grain)" />
      </svg>
    </>
  );
}