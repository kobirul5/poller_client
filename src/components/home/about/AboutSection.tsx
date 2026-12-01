"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  ORBIT_IMAGES,
  getOrbitConfigForWidth,
  type OrbitBreakpointConfig,
} from "./aboutOrbitData";

type ImagePhase = "hidden" | "emerge" | "arrange";

const TEXT_EASE = [0.22, 1, 0.36, 1] as const;
const ARRANGE_EASE = [0.16, 1, 0.3, 1] as const;

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const shouldReduceMotion = useReducedMotion();

  const [config, setConfig] = useState<OrbitBreakpointConfig>(() =>
    getOrbitConfigForWidth(1280)
  );
  const [imagePhase, setImagePhase] = useState<ImagePhase>("hidden");
  const [isOrbiting, setIsOrbiting] = useState(false);

  const orbitAngle = useMotionValue(0);
  const counterAngle = useTransform(orbitAngle, (angle) => -angle);
  const speedRef = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const updateConfig = () => {
      setConfig(getOrbitConfigForWidth(window.innerWidth));
    };
    updateConfig();
    window.addEventListener("resize", updateConfig);
    return () => window.removeEventListener("resize", updateConfig);
  }, []);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;

    const emergeTimer = window.setTimeout(() => {
      setImagePhase("emerge");
    }, 820);

    const arrangeTimer = window.setTimeout(() => {
      setImagePhase("arrange");
    }, 1520);

    const orbitTimer = window.setTimeout(() => {
      setIsOrbiting(true);
    }, 2250);

    return () => {
      window.clearTimeout(emergeTimer);
      window.clearTimeout(arrangeTimer);
      window.clearTimeout(orbitTimer);
    };
  }, [isInView, shouldReduceMotion]);

  useAnimationFrame((_, delta) => {
    if (!isOrbiting || shouldReduceMotion) return;

    const safeDeltaSec = Math.min(delta, 50) / 1000;
    const targetSpeed = isHoveredRef.current ? 2.4 : 7.5;
    speedRef.current +=
      (targetSpeed - speedRef.current) * Math.min(1, safeDeltaSec * 1.8);

    orbitAngle.set((orbitAngle.get() + speedRef.current * safeDeltaSec) % 360);
  });

  const activeImagePhase: ImagePhase = shouldReduceMotion
    ? "arrange"
    : imagePhase;
  const textSettled = shouldReduceMotion || isInView;
  const totalImages = ORBIT_IMAGES.length;
  const centerIndex = (totalImages - 1) / 2;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16"
    >
      <div className="relative mx-auto flex min-h-[520px] sm:min-h-[680px] md:min-h-[760px] lg:min-h-[820px] xl:min-h-[880px] max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Stage Anchor centered slightly above midpoint so initial text sits at exact section center */}
        <div className="relative flex w-full items-center justify-center -translate-y-4 sm:-translate-y-7 lg:-translate-y-9">
          {/* Rotating Circular Orbit Layer (underneath central text z-index) */}
          <motion.div
            style={{ rotate: orbitAngle }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-0 w-0 will-change-transform"
          >
          {ORBIT_IMAGES.map((item, idx) => {
            const offsetFromCenter = idx - centerIndex;
            const orbitRadians =
              Math.PI / 2 - offsetFromCenter * ((2 * Math.PI) / totalImages);

            const targetCoords =
              activeImagePhase === "hidden"
                ? {
                    x: offsetFromCenter * 10,
                    y: config.emergeStartY,
                    scale: 0.48,
                    opacity: 0,
                  }
                : activeImagePhase === "emerge"
                  ? {
                      x: offsetFromCenter * config.spreadStep,
                      y: config.emergedArcY + Math.abs(offsetFromCenter) * 10,
                      scale: 0.86,
                      opacity: 1,
                    }
                  : {
                      x: Math.cos(orbitRadians) * config.radius,
                      y: Math.sin(orbitRadians) * config.radius,
                      scale: 1,
                      opacity: 1,
                    };

            const transition = shouldReduceMotion
              ? { duration: 0 }
              : activeImagePhase === "emerge"
                ? {
                    duration: 0.68,
                    delay: Math.abs(offsetFromCenter) * 0.045,
                    ease: TEXT_EASE,
                  }
                : activeImagePhase === "arrange"
                  ? {
                      duration: 0.95,
                      delay: Math.abs(offsetFromCenter) * 0.04,
                      ease: ARRANGE_EASE,
                    }
                  : { duration: 0.4 };

            return (
              <motion.div
                key={item.id}
                initial={{
                  x: offsetFromCenter * 10,
                  y: config.emergeStartY,
                  scale: 0.48,
                  opacity: 0,
                }}
                animate={targetCoords}
                transition={transition}
                style={{
                  width: config.cardSize,
                  height: config.cardSize,
                  marginLeft: -config.cardSize / 2,
                  marginTop: -config.cardSize / 2,
                }}
                className="pointer-events-auto absolute left-0 top-0 will-change-transform"
                onMouseEnter={() => {
                  isHoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false;
                }}
              >
                <motion.div
                  style={{ rotate: counterAngle }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="relative h-full w-full overflow-hidden rounded-xl border-2 border-white bg-neutral-100 shadow-[0_14px_38px_rgba(0,0,0,0.13)] sm:rounded-2xl xl:rounded-3xl will-change-transform"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 60px, (max-width: 1024px) 100px, 140px"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Central Dominant Content — always 100% opacity */}
        <motion.div
          initial={{
            y: config.textInitialY,
            scale: 0.96,
            opacity: 1,
          }}
          animate={{
            y: textSettled ? 0 : config.textInitialY,
            scale: textSettled ? 1 : 0.96,
            opacity: 1,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.9,
                  ease: TEXT_EASE,
                }
          }
          className="relative z-20 mx-auto max-w-[186px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[420px] xl:max-w-[460px] text-center will-change-transform"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950">
            About us
          </h2>
          <p className="mt-2.5 sm:mt-5 text-[10.5px] sm:text-sm lg:text-base leading-[1.45] sm:leading-relaxed text-neutral-600">
            We&apos;re energized by a vision of a cleaner, greener future. As
            innovators in sustainable energy, our dedicated team harnesses
            natural power to drive transition towards eco-friendly solutions.
            Through cutting-edge solar and wind implementations, we empower
            businesses and communities to thrive while protecting our planet.
          </p>

          <div className="mt-3.5 sm:mt-7 flex justify-center">
            <Link
              href="#services"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#c0f339] px-4 py-2 sm:px-6 sm:py-3 text-[11px] sm:text-xs font-bold text-neutral-950 shadow-md transition-all duration-200 hover:bg-[#b0e828] hover:shadow-[0_0_25px_rgba(192,243,57,0.5)] active:scale-95"
            >
              <span>Explore More</span>
              <ArrowRight className="size-3 sm:size-3.5" />
            </Link>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
