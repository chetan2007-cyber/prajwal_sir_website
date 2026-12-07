/**
 * Delicate artisanal botanical line-art ornaments for editorial framing.
 */
export function BotanicalOrnament({
  variant = "sprig",
  className = "",
}: {
  variant?: "sprig" | "ripple" | "canopy";
  className?: string;
}) {
  if (variant === "ripple") {
    return (
      <svg
        viewBox="0 0 180 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`text-moss/25 ${className}`}
        aria-hidden="true"
      >
        <ellipse cx="90" cy="34" rx="76" ry="16" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="90" cy="34" rx="48" ry="10" stroke="#D9B56C" strokeOpacity="0.65" strokeWidth="1.2" />
        <ellipse cx="90" cy="34" rx="20" ry="4" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === "canopy") {
    return (
      <svg
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`text-moss/20 ${className}`}
        aria-hidden="true"
      >
        <circle cx="110" cy="54" r="38" fill="#D9B56C" fillOpacity="0.16" />
        <path
          d="M30 105C58 76 92 60 152 46M82 70C78 50 86 34 102 22M116 58C128 40 144 30 166 24"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M102 22C94 34 96 46 108 50C114 38 112 28 102 22Z"
          fill="#8FAE8B"
          fillOpacity="0.35"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-moss/25 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M22 68C38 46 62 28 98 16M52 44C44 32 45 20 56 12C64 22 62 34 52 44ZM74 30C80 18 90 14 102 14C98 26 88 32 74 30Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="104" cy="14" r="2.5" fill="#D9B56C" />
    </svg>
  );
}
