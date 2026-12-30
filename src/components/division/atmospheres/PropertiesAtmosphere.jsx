const FADE_LEFT = {
  maskImage: "linear-gradient(to left, #000000 0%, #000000 24%, rgba(0,0,0,0) 92%)",
  WebkitMaskImage: "linear-gradient(to left, #000000 0%, #000000 24%, rgba(0,0,0,0) 92%)",
};

const TICKS = Array.from({ length: 15 }, (_, index) => index);

export default function PropertiesAtmosphere() {
  return (
    <svg
      className="absolute right-0 top-0 h-full w-[64%]"
      viewBox="0 0 900 520"
      preserveAspectRatio="xMaxYMax meet"
      style={FADE_LEFT}
      aria-hidden="true"
    >
      <g fill="none" stroke="#A8947E" strokeOpacity="0.22" strokeWidth="1">
        <rect x="486" y="248" width="152" height="204" />
        <rect x="510" y="192" width="104" height="56" />
        <rect x="668" y="312" width="144" height="140" />
        <rect x="692" y="262" width="96" height="50" />
        <rect x="842" y="368" width="58" height="84" />
        <line x1="0" y1="452" x2="900" y2="452" />
      </g>

      <g stroke="#A8947E" strokeOpacity="0.14" strokeWidth="1">
        {TICKS.map((index) => (
          <line
            key={index}
            x1={30 + index * 60}
            y1="452"
            x2={30 + index * 60}
            y2={index % 3 === 0 ? 436 : 444}
          />
        ))}
      </g>
    </svg>
  );
}