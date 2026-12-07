/**
 * Serene full-bleed static botanical backdrop rendered when WebGL is unavailable,
 * during idle-deferred hydration, or in reduced-motion / non-GL environments.
 */
export function StaticTreeFallback({
  breathing = false,
  stageLabel = "Morning Clearing",
}: {
  breathing?: boolean;
  stageLabel?: string;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-end overflow-hidden bg-gradient-to-b from-sky/60 via-mist to-sand/75 pr-4 sm:pr-12">
      {/* Dawn sun halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-[10%] top-[12%] h-72 w-72 rounded-full bg-gold/25 blur-3xl ${
          breathing ? "scale-110 opacity-85" : "animate-dawn-glow"
        }`}
      />
      <svg
        viewBox="0 0 420 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 h-[82%] max-h-[520px] w-auto transition-transform duration-1000 ${
          breathing ? "scale-105" : "animate-breathe"
        }`}
        aria-hidden="true"
      >
        <circle cx="225" cy="145" r="115" fill="#D9B56C" fillOpacity="0.18" />
        <circle cx="225" cy="162" r="92" fill="#8FAE8B" fillOpacity="0.32" />
        <circle cx="165" cy="184" r="64" fill="#8FAE8B" fillOpacity="0.42" />
        <circle cx="282" cy="180" r="62" fill="#8FAE8B" fillOpacity="0.38" />
        <circle cx="225" cy="128" r="68" fill="#2F4A3A" fillOpacity="0.22" />
        <path
          d="M225 170 C222 245 219 315 219 368 M225 262 C196 228 172 210 150 196 M225 236 C256 212 278 196 298 182 M219 368 C194 386 164 396 132 402 M221 368 C248 388 278 396 308 402 M220 368 C222 390 218 406 210 418"
          stroke="#2F4A3A"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="222"
          cy="414"
          rx="132"
          ry="18"
          stroke="#BFD8D6"
          strokeWidth="2.5"
        />
        <ellipse
          cx="222"
          cy="414"
          rx="80"
          ry="10"
          stroke="#2F4A3A"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
      </svg>
      <span className="sr-only">{stageLabel}</span>
    </div>
  );
}
