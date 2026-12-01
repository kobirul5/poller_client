"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

interface TurbineSpec {
  id: string;
  hubX: number;
  hubY: number;
  baseY: number;
  bladeLength: number;
  towerTopHalfWidth: number;
  towerBottomHalfWidth: number;
  duration: number;
  initialAngle: number;
  opacity: number;
}

const TURBINES: TurbineSpec[] = [
  // Distant left ridge turbine
  {
    id: "turbine-left",
    hubX: 535,
    hubY: 268,
    baseY: 430,
    bladeLength: 68,
    towerTopHalfWidth: 2.2,
    towerBottomHalfWidth: 4.8,
    duration: 15,
    initialAngle: 28,
    opacity: 0.86,
  },
  // Secondary right ridge turbine
  {
    id: "turbine-right",
    hubX: 832,
    hubY: 252,
    baseY: 435,
    bladeLength: 78,
    towerTopHalfWidth: 2.5,
    towerBottomHalfWidth: 5.5,
    duration: 13,
    initialAngle: 74,
    opacity: 0.92,
  },
  // Primary hero center-valley turbine
  {
    id: "turbine-hero",
    hubX: 688,
    hubY: 178,
    baseY: 440,
    bladeLength: 152,
    towerTopHalfWidth: 4.6,
    towerBottomHalfWidth: 10.5,
    duration: 10.5,
    initialAngle: 12,
    opacity: 1,
  },
];

function WindTurbineSvg({
  spec,
  shouldReduceMotion,
}: {
  spec: TurbineSpec;
  shouldReduceMotion: boolean;
}) {
  const {
    id,
    hubX,
    hubY,
    baseY,
    bladeLength,
    towerTopHalfWidth,
    towerBottomHalfWidth,
    duration,
    initialAngle,
    opacity,
  } = spec;

  const nacelleScale = bladeLength / 152;
  const bladeWidth = 9.5 * nacelleScale;

  // Aerodynamic tapered blade pointing straight up from (0, 0) to (0, -bladeLength)
  const bladePath = `
    M ${-bladeWidth * 0.34} 0
    C ${-bladeWidth * 0.55} ${-bladeLength * 0.16}, ${-bladeWidth * 0.92} ${-bladeLength * 0.24}, ${-bladeWidth * 0.72} ${-bladeLength * 0.44}
    L ${-bladeWidth * 0.22} ${-bladeLength * 0.96}
    Q 0 ${-bladeLength * 1.01}, ${bladeWidth * 0.16} ${-bladeLength * 0.96}
    L ${bladeWidth * 0.36} ${-bladeLength * 0.22}
    C ${bladeWidth * 0.34} ${-bladeLength * 0.1}, ${bladeWidth * 0.28} ${-bladeLength * 0.04}, ${bladeWidth * 0.28} 0
    Z
  `;

  return (
    <g opacity={opacity}>
      {/* Tapered Cylindrical Tower */}
      <polygon
        points={`
          ${hubX - towerTopHalfWidth},${hubY}
          ${hubX + towerTopHalfWidth},${hubY}
          ${hubX + towerBottomHalfWidth},${baseY}
          ${hubX - towerBottomHalfWidth},${baseY}
        `}
        fill={`url(#tower-grad-${id})`}
      />

      {/* Aerodynamic Nacelle Housing */}
      <g transform={`translate(${hubX}, ${hubY}) scale(${nacelleScale})`}>
        <path
          d="M -6 -6.5 L 14 -5.5 Q 20 -5 20 0 Q 20 5.5 14 6 L -6 6.5 Z"
          fill={`url(#nacelle-grad-${id})`}
        />
      </g>

      {/* Spinning 3-Blade Rotor */}
      <g transform={`translate(${hubX}, ${hubY})`}>
        <motion.g
          initial={{ rotate: initialAngle }}
          animate={
            shouldReduceMotion ? undefined : { rotate: initialAngle + 360 }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration,
                  repeat: Infinity,
                  ease: "linear",
                }
          }
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        >
          {/* Invisible symmetric bounding circle so fill-box center is exactly (0, 0) */}
          <circle
            cx={0}
            cy={0}
            r={bladeLength + 4}
            fill="#000000"
            fillOpacity={0}
          />

          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d={bladePath} fill={`url(#blade-grad-${id})`} />
            </g>
          ))}

          {/* Aerodynamic Nose Spinner */}
          <circle
            cx={0}
            cy={0}
            r={7.8 * nacelleScale}
            fill={`url(#spinner-grad-${id})`}
          />
        </motion.g>
      </g>
    </g>
  );
}

export default function HeroTurbineBackground() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#1e60a8]">
      {/* Layer 1: Clean Blue Sky & Distant Horizon Backdrop */}
      <Image
        src="/images/hero-hills-sky.jpg"
        alt="Lush green rolling hills under bright blue sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Layer 2: Photorealistically Shaded Spinning Wind Turbines */}
      <svg
        viewBox="0 0 1376 768"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          {TURBINES.map((t) => (
            <g key={t.id}>
              <linearGradient
                id={`tower-grad-${t.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#f3f7fa" />
                <stop offset="75%" stopColor="#cdd8e3" />
                <stop offset="100%" stopColor="#b8c6d4" />
              </linearGradient>

              <linearGradient
                id={`nacelle-grad-${t.id}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e6edf3" />
                <stop offset="100%" stopColor="#b9c7d5" />
              </linearGradient>

              <linearGradient
                id={`blade-grad-${t.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="48%" stopColor="#eef4f9" />
                <stop offset="100%" stopColor="#c4d1de" />
              </linearGradient>

              <radialGradient
                id={`spinner-grad-${t.id}`}
                cx="35%"
                cy="30%"
                r="70%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#e5ecf2" />
                <stop offset="100%" stopColor="#b7c6d4" />
              </radialGradient>
            </g>
          ))}
        </defs>

        {TURBINES.map((spec) => (
          <WindTurbineSvg
            key={spec.id}
            spec={spec}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </svg>

      {/* Layer 3: Real Photographic Green Hills Foreground Occlusion */}
      <Image
        src="/images/hero-hills-foreground.png"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />

      {/* Layer 4: Cinematic Contrast Vignette for White Typography & Navbar */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
    </div>
  );
}
