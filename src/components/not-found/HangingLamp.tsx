"use client";

export default function HangingLamp() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[700px] justify-center overflow-visible">
      {/* 
        Single Unified Pendulum Assembly:
        Swings smoothly from left to right and right to left from ceiling pivot.
      */}
      <div className="lamp-pendulum-assembly relative flex flex-col items-center">
        {/* Top ceiling wire */}
        <div className="h-20 w-[1.5px] bg-gradient-to-b from-neutral-800 via-neutral-500 to-neutral-400 sm:h-24" />

        {/* Lamp Fixture matching reference image */}
        <div className="relative -mt-0.5 z-10 flex flex-col items-center">
          {/* Top socket cap */}
          <div className="h-2.5 w-4 rounded-t-sm bg-gradient-to-r from-neutral-700 via-neutral-400 to-neutral-800" />

          {/* Lamp cone shade */}
          <div className="relative">
            <svg
              className="h-20 w-36 drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)] sm:h-24 sm:w-44"
              viewBox="0 0 160 85"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Outer shade realistic metallic finish */}
                <linearGradient id="shade-metal" x1="20" y1="0" x2="140" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#484a4d" />
                  <stop offset="25%" stopColor="#2c2d30" />
                  <stop offset="50%" stopColor="#1e1f21" />
                  <stop offset="75%" stopColor="#2a2b2e" />
                  <stop offset="100%" stopColor="#151617" />
                </linearGradient>

                {/* Subtle highlight sheen across the cone */}
                <linearGradient id="shade-sheen" x1="70" y1="0" x2="95" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>

                {/* Inner illuminated reflector mouth */}
                <linearGradient id="inner-mouth-glow" x1="80" y1="62" x2="80" y2="82" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fff8e8" />
                  <stop offset="50%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#fdeed0" />
                </linearGradient>

                {/* Bulb warm glow */}
                <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#fff7e0" />
                  <stop offset="85%" stopColor="#e2b96f" />
                  <stop offset="100%" stopColor="#7a5518" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Conical Lamp Shade */}
              <path
                d="M 68 8 L 92 8 L 152 72 Q 80 82 8 72 Z"
                fill="url(#shade-metal)"
              />
              <path
                d="M 68 8 L 92 8 L 152 72 Q 80 82 8 72 Z"
                fill="url(#shade-sheen)"
              />

              {/* Lower Oval Opening: Illuminated inner reflector */}
              <ellipse
                cx="80"
                cy="72"
                rx="71"
                ry="10"
                fill="url(#inner-mouth-glow)"
                stroke="#2a2a2e"
                strokeWidth="1.2"
              />

              {/* Inner glowing lip highlight matching reference */}
              <path
                d="M 12 73 Q 80 83 148 73 Q 80 80 12 73 Z"
                fill="#ffffff"
                opacity="0.98"
              />

              {/* Central incandescent bulb element */}
              <ellipse
                cx="80"
                cy="71"
                rx="14"
                ry="5"
                fill="#ffffff"
              />
            </svg>

            {/* Glowing aperture bulb bloom */}
            <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2">
              <div className="h-2 w-14 rounded-full bg-white opacity-95 blur-[2px]" />
              <div className="absolute -inset-1 rounded-full bg-amber-100/40 blur-[4px]" />
            </div>
          </div>
        </div>

        {/* 
          Single Realistic Volumetric Light Beam:
          - Originates directly from the illuminated mouth of the hanging lamp.
          - Single, continuous downward conical light shaft with soft feathered edges.
          - Moves and swings in 100% lockstep with the lamp assembly.
          - Fades smoothly into the background with zero upward spill.
        */}
        <div className="relative -mt-1 pointer-events-none flex flex-col items-center">
          <svg
            className="pointer-events-none"
            width="780"
            height="560"
            viewBox="0 0 780 560"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ mixBlendMode: "screen", overflow: "visible" }}
          >
            <defs>
              <linearGradient id="lamp-beam-grad" x1="390" y1="0" x2="390" y2="540" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
                <stop offset="12%" stopColor="#fffaf0" stopOpacity="0.5" />
                <stop offset="35%" stopColor="#f5f0e6" stopOpacity="0.25" />
                <stop offset="65%" stopColor="#e8e2d5" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#111113" stopOpacity="0" />
              </linearGradient>

              <filter id="beam-soft-edge" x="-30%" y="-10%" width="160%" height="130%">
                <feGaussianBlur stdDeviation="16" />
              </filter>

              <clipPath id="lamp-bottom-clip">
                <rect x="-150" y="0" width="1080" height="650" />
              </clipPath>
            </defs>

            <g clipPath="url(#lamp-bottom-clip)">
              {/* Volumetric light cone: starts narrow at the lamp aperture and spreads widely downward */}
              <polygon
                points="355,1 425,1 710,540 70,540"
                fill="url(#lamp-beam-grad)"
                filter="url(#beam-soft-edge)"
              />

              {/* Soft aperture emission hotspot at lamp mouth */}
              <ellipse
                cx="390"
                cy="1"
                rx="36"
                ry="4"
                fill="#ffffff"
                opacity="0.9"
                filter="url(#beam-soft-edge)"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
