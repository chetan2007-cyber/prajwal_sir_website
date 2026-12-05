/**
 * Calm static botanical fallback rendered when WebGL is unavailable,
 * during initial lazy-load, or as an accessible non-3D visual anchor.
 */
export function StaticTreeFallback({
  breathing = false,
  stageLabel = "Morning Clearing",
}: {
  breathing?: boolean;
  stageLabel?: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-moss/15 bg-gradient-to-b from-sky/55 via-mist to-sand/75 p-6 text-center">
      <svg
        viewBox="0 0 320 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full max-h-[340px] w-auto transition-transform duration-1000 ${
          breathing ? "scale-105" : "animate-breathe"
        }`}
        aria-hidden="true"
      >
        <circle cx="160" cy="128" r="88" fill="#D9B56C" fillOpacity="0.22" />
        <circle cx="160" cy="142" r="68" fill="#8FAE8B" fillOpacity="0.35" />
        <circle cx="118" cy="158" r="46" fill="#8FAE8B" fillOpacity="0.45" />
        <circle cx="204" cy="158" r="44" fill="#8FAE8B" fillOpacity="0.42" />
        <circle cx="160" cy="112" r="52" fill="#2F4A3A" fillOpacity="0.25" />
        {/* Trunk & Roots */}
        <path
          d="M160 148 C158 205 156 260 156 305 M160 220 C142 195 125 182 110 172 M160 202 C182 184 198 172 212 162 M156 305 C140 318 118 326 98 330 M158 305 C178 320 198 326 220 330 M157 305 C158 322 156 334 150 342"
          stroke="#2F4A3A"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Water ripple at base */}
        <ellipse
          cx="160"
          cy="340"
          rx="96"
          ry="14"
          stroke="#BFD8D6"
          strokeWidth="2.5"
        />
        <ellipse
          cx="160"
          cy="340"
          rx="58"
          ry="8"
          stroke="#2F4A3A"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
      </svg>
      <p className="mt-2 font-serif text-sm text-moss/85">{stageLabel}</p>
    </div>
  );
}
