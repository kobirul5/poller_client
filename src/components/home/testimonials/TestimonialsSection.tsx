"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { Star } from "lucide-react";
import TestimonialCard, { type TestimonialItem } from "./TestimonialCard";

const testimonials: TestimonialItem[] = [
  {
    id: "t-software",
    company: "Software",
    brandType: "software",
    rating: "4.9/5",
    quote:
      "I was skeptical about solar savings, but now I'm saving over $200/month! Poller's installation was smooth and they handled all the paperwork.",
    author: "Elena Rostova",
    location: "San Diego, CA",
    avatar: "/images/engineer.jpg",
  },
  {
    id: "t-logoipsum",
    company: "Logoipsum",
    brandType: "logoipsum",
    rating: "4.9/5",
    quote:
      "Poller revolutionized our manufacturing facility energy costs. We transitioned 80% of our daytime load to solar in just three months.",
    author: "Janifa Rivera",
    location: "Austin, TX",
    avatar: "/images/technician-solar.jpg",
  },
  {
    id: "t-cloudly",
    company: "Cloudly",
    brandType: "cloudly",
    rating: "4.9/5",
    quote:
      "Their wind turbine engineering and maintenance support is world-class. Uptime has consistently hovered at 99.4% all year round.",
    author: "David Chen",
    location: "San Francisco, CA",
    avatar: "/images/engineer.jpg",
  },
  {
    id: "t-ecoventure",
    company: "EcoVenture",
    brandType: "ecoventure",
    rating: "4.9/5",
    quote:
      "Reliable battery storage integration helped our regional community overcome brownouts during extreme summer heatwaves.",
    author: "Marcus Vance",
    location: "Denver, CO",
    avatar: "/images/technician-solar.jpg",
  },
  {
    id: "t-solaria",
    company: "Solaria",
    brandType: "solaria",
    rating: "4.9/5",
    quote:
      "From feasibility planning through EPC execution, Poller delivered exactly on budget with remarkable professionalism.",
    author: "Sophia Alvarez",
    location: "Seattle, WA",
    avatar: "/images/engineer.jpg",
  },
];

export default function TestimonialsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const groupRef = useRef<HTMLDivElement>(null);
  const groupWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const speedRef = useRef(48);
  const trackX = useMotionValue(0);

  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;

    const measure = () => {
      groupWidthRef.current = el.getBoundingClientRect().width;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const width = groupWidthRef.current;
    if (width <= 0) return;

    const safeDeltaSec = Math.min(delta, 50) / 1000;
    const targetSpeed = isHoveredRef.current ? 0 : 48;
    speedRef.current +=
      (targetSpeed - speedRef.current) * Math.min(1, safeDeltaSec * 5);

    const nextOffset =
      (Math.abs(trackX.get()) + speedRef.current * safeDeltaSec) % width;
    trackX.set(-nextOffset);
  });

  return (
    <section className="w-full bg-[#08080a] py-24 sm:py-32 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Rating Badge */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c0f339]/40 bg-[#c0f339]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#c0f339] mb-3">
              <span>Client Voices</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
              Why travellers choose Poller
            </h2>
          </div>

          {/* Social Proof & Rating Badge */}
          <div className="flex items-center gap-3.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md self-start sm:self-auto">
            <div className="flex -space-x-2">
              <div className="size-7 rounded-full border-2 border-neutral-900 overflow-hidden relative">
                <Image
                  src="/images/engineer.jpg"
                  alt="Reviewer"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="size-7 rounded-full border-2 border-neutral-900 overflow-hidden relative">
                <Image
                  src="/images/technician-solar.jpg"
                  alt="Reviewer"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="size-3 fill-[#c0f339] text-[#c0f339]"
                  />
                ))}
              </div>
              <p className="text-[10px] text-neutral-400 mt-0.5">
                <strong className="text-white font-semibold">4.9/5</strong> from
                1,200+ reviews
              </p>
            </div>
          </div>
        </div>

        {/* Continuous Right-to-Left White Strip Marquee */}
        <div
          className={`w-full bg-white ${
            shouldReduceMotion ? "overflow-x-auto" : "overflow-hidden"
          }`}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
        >
          <motion.div
            style={{ x: shouldReduceMotion ? 0 : trackX }}
            className="flex w-max will-change-transform"
          >
            {/* Primary Set */}
            <div ref={groupRef} className="flex shrink-0">
              {testimonials.map((item) => (
                <TestimonialCard key={item.id} item={item} />
              ))}
            </div>

            {/* Duplicate Set for Seamless Infinite Right-to-Left Loop */}
            {!shouldReduceMotion && (
              <div aria-hidden="true" className="flex shrink-0">
                {testimonials.map((item) => (
                  <TestimonialCard key={`${item.id}-dup`} item={item} />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
