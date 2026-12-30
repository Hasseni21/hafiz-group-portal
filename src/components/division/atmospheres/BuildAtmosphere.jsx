const GRID = {
  backgroundImage:
    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
};

const MARKS = ["left-4 top-4", "right-4 top-4 rotate-90", "right-4 bottom-4 rotate-180", "left-4 bottom-4 -rotate-90"];

export default function BuildAtmosphere() {
  return (
    <>
      <div className="absolute inset-0" style={GRID} />
      {MARKS.map((position) => (
        <svg
          key={position}
          className={`absolute h-7 w-7 ${position}`}
          viewBox="0 0 28 28"
          aria-hidden="true"
        >
          <path
            d="M0.5,27.5 L0.5,0.5 L27.5,0.5"
            fill="none"
            stroke="#E5A93B"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>
      ))}
    </>
  );
}