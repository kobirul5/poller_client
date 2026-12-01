"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ServicesTurbineVisual() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const hubX = 220;
  const hubY = 186;
  const baseY = 560;
  const bladeLength = 172;
  const bladeWidth = 12.5;

  const bladePath = `
    M ${-bladeWidth * 0.38} 0
    C ${-bladeWidth * 0.65} ${-bladeLength * 0.16}, ${-bladeWidth * 0.98} ${-bladeLength * 0.25}, ${-bladeWidth * 0.72} ${-bladeLength * 0.45}
    L ${-bladeWidth * 0.22} ${-bladeLength * 0.97}
    Q 0 ${-bladeLength * 1.015}, ${bladeWidth * 0.18} ${-bladeLength * 0.97}
    L ${bladeWidth * 0.42} ${-bladeLength * 0.22}
    C ${bladeWidth * 0.36} ${-bladeLength * 0.1}, ${bladeWidth * 0.3} ${-bladeLength * 0.04}, ${bladeWidth * 0.28} 0
    Z
  `;

  return (
    <div className="relative mt-8 sm:mt-10 h-[380px] sm:h-[460px] lg:h-[520px] w-full">
      {/* Subtle Studio Rim Backlight — closest-side guarantees zero hard edge clipping */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -inset-y-6"
        style={{
          background:
            "radial-gradient(closest-side at 48% 36%, rgba(255,255,255,0.11) 0%, rgba(192,243,57,0.045) 45%, rgba(8,8,10,0) 92%)",
        }}
      />

      {/* Studio-Lit Spinning Wind Turbine */}
      <svg
        viewBox="0 0 480 560"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Animated studio-lit wind turbine"
        className="relative z-10 h-full w-full"
      >
        <defs>
          <linearGradient id="studio-tower-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#202227" />
            <stop offset="18%" stopColor="#9aa3ae" />
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#6c737f" />
            <stop offset="100%" stopColor="#141519" />
          </linearGradient>

          <linearGradient id="studio-nacelle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#a9b1bc" />
            <stop offset="100%" stopColor="#1a1c21" />
          </linearGradient>

          <linearGradient id="studio-blade-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#e4e8ee" />
            <stop offset="72%" stopColor="#6f7682" />
            <stop offset="100%" stopColor="#262930" />
          </linearGradient>

          <radialGradient id="studio-spinner-grad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#cfd4dc" />
            <stop offset="100%" stopColor="#2c2f36" />
          </radialGradient>
        </defs>

        {/* Cylindrical Studio-Lit Tower */}
        <polygon
          points={`
            ${hubX - 5.5},${hubY}
            ${hubX + 5.5},${hubY}
            ${hubX + 14},${baseY}
            ${hubX - 14},${baseY}
          `}
          fill="url(#studio-tower-grad)"
        />

        {/* Sleek Angled Nacelle Housing */}
        <g transform={`translate(${hubX}, ${hubY}) rotate(20)`}>
          <path
            d="M -6 -7.5 L 22 -5.5 Q 29 -4 29 1.5 Q 29 7 22 7.5 L -6 8 Z"
            fill="url(#studio-nacelle-grad)"
          />
        </g>

        {/* Continuous Spinning Rotor */}
        <g transform={`translate(${hubX}, ${hubY})`}>
          <motion.g
            initial={{ rotate: 24 }}
            animate={shouldReduceMotion ? undefined : { rotate: 384 }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 9.5,
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          >
            {/* Symmetric bounding circle to guarantee zero rotation wobble */}
            <circle
              cx={0}
              cy={0}
              r={bladeLength + 4}
              fill="#000000"
              fillOpacity={0}
            />

            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path d={bladePath} fill="url(#studio-blade-grad)" />
              </g>
            ))}

            {/* Nose Cone Spinner */}
            <circle cx={0} cy={0} r={9.2} fill="url(#studio-spinner-grad)" />
          </motion.g>
        </g>
      </svg>

      {/* Bottom Fade to Blend Seamlessly into Dark Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#08080a] via-[#08080a]/75 to-transparent"
      />
    </div>
  );
}
