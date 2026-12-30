export default function NaluDivider({ top = "#1E0B24", bottom = "#25102C", flip = false }) {
  return (
    <div style={{ backgroundColor: top }}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={
          flip
            ? "block h-[56px] w-full rotate-180 sm:h-[100px]"
            : "block h-[56px] w-full sm:h-[100px]"
        }
      >
        <path
          d="M0,70 C160,24 320,104 480,78 C640,52 800,6 960,30 C1120,54 1300,96 1440,64 L1440,120 L0,120 Z"
          fill={bottom}
        />
      </svg>
    </div>
  );
}