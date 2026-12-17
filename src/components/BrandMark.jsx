export function BrandMark({ darkBg = false, size = "md" }) {
  const dim = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        className={`${dim} shrink-0`}
        aria-hidden="true"
      >
        <polygon
          points="32,3 58,18 58,46 32,61 6,46 6,18"
          fill="#161514"
          stroke={darkBg ? "#FAF7F2" : "#C81E24"}
          strokeWidth="3"
        />
        <path
          d="M19 20 V44 M19 32 H30 M30 20 V44"
          stroke="#FAF7F2"
          strokeWidth="4"
          strokeLinecap="square"
          fill="none"
        />
        <path
          d="M36 20 V44 H47"
          stroke="#C81E24"
          strokeWidth="4"
          strokeLinecap="square"
          fill="none"
        />
      </svg>
      <div className="leading-none">
        <span
          className={`block font-display text-xl sm:text-2xl font-semibold tracking-wide ${
            darkBg ? "text-[#FAF7F2]" : "text-[#161514]"
          }`}
        >
          HAIRLINE
        </span>
        <span
          className={`block text-[10px] uppercase tracking-[0.22em] font-medium ${
            darkBg ? "text-[#B8924A]" : "text-[#5C544D]"
          }`}
        >
          Family Salon &amp; Bridal
        </span>
      </div>
    </div>
  );
}
