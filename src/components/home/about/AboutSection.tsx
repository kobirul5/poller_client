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

const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;
const EXPAND_EASE = [0.16, 1, 0.3, 1] as const;

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const shouldReduceMotion = useReducedMotion();

  const [config, setConfig] = useState<OrbitBreakpointConfig>(() =>
    getOrbitConfigForWidth(1280)
  );
  const [imagesExpanded, setImagesExpanded] = useState(false);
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

    // Step 3: After text emerges upward & scales up, images expand outward from center
    const expandTimer = window.setTimeout(() => {
      setImagesExpanded(true);
    }, 760);

    // Step 4: Once images reach their circular positions, begin continuous orbit
    const orbitTimer = window.setTimeout(() => {
      setIsOrbiting(true);
    }, 1720);

    return () => {
      window.clearTimeout(expandTimer);
      window.clearTimeout(orbitTimer);
    };
  }, [isInView, shouldReduceMotion]);

  useAnimationFrame((_, delta) => {
    if (!isOrbiting || shouldReduceMotion) return;

    const safeDeltaSec = Math.min(delta, 50) / 1000;
    const targetSpeed = isHoveredRef.current ? 3.5 : 12;
    speedRef.current +=
      (targetSpeed - speedRef.current) * Math.min(1, safeDeltaSec * 1.6);

    orbitAngle.set((orbitAngle.get() + speedRef.current * safeDeltaSec) % 360);
  });

  const textSettled = shouldReduceMotion || isInView;
  const areImagesOut = shouldReduceMotion || imagesExpanded;
  const totalImages = ORBIT_IMAGES.length;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16"
    >
      <div className="relative mx-auto flex min-h-[440px] sm:min-h-[630px] md:min-h-[740px] lg:min-h-[850px] xl:min-h-[960px] max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Stage Anchor */}
        <div className="relative flex w-full items-center justify-center -translate-y-3 sm:-translate-y-6 lg:-translate-y-8">
          {/* Subtle Orbital Track Ring */}
          <motion.div
            aria-hidden="true"
            initial={{
              y: config.textInitialY,
              width: config.initialClusterRadius * 2,
              height: config.initialClusterRadius * 2,
              opacity: 0.35,
            }}
            animate={{
              y: areImagesOut ? 0 : config.textInitialY,
              width: areImagesOut
                ? config.orbitRadius * 2
                : config.initialClusterRadius * 2,
              height: areImagesOut
                ? config.orbitRadius * 2
                : config.initialClusterRadius * 2,
              opacity: areImagesOut ? 0.55 : 0.25,
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 1.05, ease: EXPAND_EASE }
            }
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-200/70"
          />

          {/* Orbiting Images Container */}
          <motion.div
            style={{ rotate: orbitAngle }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-0 w-0 will-change-transform"
          >
            {ORBIT_IMAGES.map((item, idx) => {
              // Evenly distribute images around full 360° circle starting from top (-90°)
              const angle = -Math.PI / 2 + (idx / totalImages) * Math.PI * 2;

              const initialX = Math.cos(angle) * config.initialClusterRadius;
              const initialY =
                config.textInitialY +
                Math.sin(angle) * config.initialClusterRadius;

              const finalX = Math.cos(angle) * config.orbitRadius;
              const finalY = Math.sin(angle) * config.orbitRadius;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    x: initialX,
                    y: initialY,
                    scale: config.imageInitialScale,
                    opacity: 1,
                  }}
                  animate={{
                    x: areImagesOut ? finalX : initialX,
                    y: areImagesOut ? finalY : initialY,
                    scale: areImagesOut ? 1 : config.imageInitialScale,
                    opacity: 1,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.98,
                          delay: areImagesOut ? idx * 0.045 : 0,
                          ease: EXPAND_EASE,
                        }
                  }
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
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.09 }}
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

          {/* Central Dominant Content — 100% opacity throughout, emerges & scales from center */}
          <motion.div
            initial={{
              y: config.textInitialY,
              scale: config.textInitialScale,
              opacity: 1,
            }}
            animate={{
              y: textSettled ? 0 : config.textInitialY,
              scale: textSettled ? 1 : config.textInitialScale,
              opacity: 1,
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.88,
                    ease: CINEMATIC_EASE,
                  }
            }
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,255,255,0.98) 70%, rgba(255,255,255,0.88) 86%, rgba(255,255,255,0) 100%)",
            }}
            className="relative z-20 mx-auto max-w-[186px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[420px] xl:max-w-[460px] px-4 py-5 sm:px-6 sm:py-6 text-center will-change-transform"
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
