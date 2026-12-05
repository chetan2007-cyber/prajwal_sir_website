/**
 * Gentle organic horizon divider reminiscent of mist settling over hills.
 */
export function OrganicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden py-4 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-full text-moss/20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C210 8 390 40 600 22C810 4 990 36 1200 18"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="600" cy="22" r="3" fill="#D9B56C" />
      </svg>
    </div>
  );
}
