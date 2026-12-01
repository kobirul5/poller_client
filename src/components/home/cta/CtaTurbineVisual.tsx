"use client";

import { motion, useReducedMotion } from "motion/react";

export default function CtaTurbineVisual() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const hubX = 240;
  const hubY = 205;
  const baseY = 500;
  const bladeLength = 215;
  const bladeWidth = 17;

  const bladePath = `
    M ${-bladeWidth * 0.36} 0
    C ${-bladeWidth * 0.62} ${-bladeLength * 0.14}, ${-bladeWidth * 0.96} ${-bladeLength * 0.24}, ${-bladeWidth * 0.7} ${-bladeLength * 0.44}
    L ${-bladeWidth * 0.2} ${-bladeLength * 0.96}
    Q 0 ${-bladeLength * 1.01}, ${bladeWidth * 0.18} ${-bladeLength * 0.96}
    L ${bladeWidth * 0.4} ${-bladeLength * 0.22}
    C ${bladeWidth * 0.34} ${-bladeLength * 0.1}, ${bladeWidth * 0.28} ${-bladeLength * 0.04}, ${bladeWidth * 0.26} 0
    Z
  `;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-[-10%] sm:right-[4%] lg:left-[44%] lg:right-auto z-0 flex w-[340px] sm:w-[440px] lg:w-[480px] items-end justify-center opacity-45 sm:opacity-75 lg:opacity-100 select-none"
    >
      {/* Soft Lighter-Lime Circular Glow Disc Behind Turbine */}
      <div className="absolute left-1/2 top-1/2 size-[380px] sm:size-[480px] lg:size-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15" />

      <svg
        viewBox="0 0 480 500"
        preserveAspectRatio="xMidYMax meet"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="cta-tower-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d9e2ea" />
            <stop offset="35%" stopColor="#ffffff" />
            <stop offset="72%" stopColor="#eef3f7" />
            <stop offset="100%" stopColor="#c8d3de" />
          </linearGradient>

          <linearGradient id="cta-nacelle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e8eef3" />
            <stop offset="100%" stopColor="#c5d0dc" />
          </linearGradient>

          <linearGradient id="cta-blade-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="52%" stopColor="#f5f8fa" />
            <stop offset="100%" stopColor="#cfd8e2" />
          </linearGradient>

          <radialGradient id="cta-spinner-grad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#edf2f7" />
            <stop offset="100%" stopColor="#c3ceda" />
          </radialGradient>

          <filter id="cta-turbine-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#65880d" floodOpacity="0.16" />
          </filter>
        </defs>

        <g filter="url(#cta-turbine-shadow)">
          {/* Tapered White Tower */}
          <polygon
            points={`
              ${hubX - 7.5},${hubY}
              ${hubX + 7.5},${hubY}
              ${hubX + 16},${baseY}
              ${hubX - 16},${baseY}
            `}
            fill="url(#cta-tower-grad)"
          />

          {/* 3/4 Angled Nacelle Housing */}
          <g transform={`translate(${hubX}, ${hubY}) rotate(-22)`}>
            <path
              d="M -26 -9.5 L 10 -10.5 Q 18 -9.5 18 0 Q 18 9.5 10 10.5 L -26 9.5 Q -32 9 -32 0 Q -32 -9 -26 -9.5 Z"
              fill="url(#cta-nacelle-grad)"
            />
          </g>

          {/* Continuously Rotating 3-Blade Rotor */}
          <g transform={`translate(${hubX}, ${hubY})`}>
            <motion.g
              initial={{ rotate: -28 }}
              animate={shouldReduceMotion ? undefined : { rotate: 332 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 11,
                      repeat: Infinity,
                      ease: "linear",
                    }
              }
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
              }}
            >
              {/* Symmetric bounding circle for zero rotation wobble */}
              <circle
                cx={0}
                cy={0}
                r={bladeLength + 4}
                fill="#000000"
                fillOpacity={0}
              />

              {[0, 120, 240].map((angle) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path d={bladePath} fill="url(#cta-blade-grad)" />
                </g>
              ))}

              {/* Nose Cone Spinner */}
              <circle cx={0} cy={0} r={13} fill="url(#cta-spinner-grad)" />
            </motion.g>
          </g>
        </g>
      </svg>
    </div>
  );
}
