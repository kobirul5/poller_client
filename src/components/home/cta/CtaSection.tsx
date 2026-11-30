"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="contact" className="relative w-full bg-[#c0f339] py-20 sm:py-28 overflow-hidden text-neutral-950">
      {/* Decorative concentric wave circles */}
      <div className="absolute -top-24 -right-24 size-[600px] rounded-full border border-neutral-950/10 pointer-events-none" />
      <div className="absolute -top-48 -right-48 size-[840px] rounded-full border border-neutral-950/10 pointer-events-none" />
      <div className="absolute -top-72 -right-72 size-[1080px] rounded-full border border-neutral-950/5 pointer-events-none" />

      {/* Modern SVG Wind Turbine Silhouette graphic in background */}
      <div className="absolute right-6 sm:right-24 bottom-0 opacity-20 pointer-events-none select-none">
        <svg
          width="320"
          height="420"
          viewBox="0 0 100 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tower */}
          <path d="M48 150 L50 40 L52 150 Z" fill="currentColor" />
          {/* Center Hub */}
          <circle cx="50" cy="40" r="4" fill="currentColor" />
          {/* Blade 1 */}
          <path d="M50 40 Q48 10 50 0 Q52 10 50 40 Z" fill="currentColor" />
          {/* Blade 2 */}
          <path d="M50 40 Q75 55 85 62 Q72 50 50 40 Z" fill="currentColor" />
          {/* Blade 3 */}
          <path d="M50 40 Q25 55 15 62 Q28 50 50 40 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Headline on Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-950/20 bg-neutral-950/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-950 mb-3">
              <span>Clean Energy Transition</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-neutral-950 leading-[1.08]">
              Ready to Go Solar? <br className="hidden sm:block" />
              Let&apos;s Get Started!
            </h2>
          </motion.div>

          {/* Copy and Button on Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right"
          >
            <p className="text-sm sm:text-base font-medium text-neutral-900/80 max-w-md leading-relaxed mb-6">
              Join thousands of homes and enterprises cutting emissions and energy
              bills with our premier renewable energy infrastructure.
            </p>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs sm:text-sm font-bold text-neutral-950 shadow-xl transition-all duration-200 hover:bg-neutral-100 hover:scale-105 active:scale-95"
            >
              <span>Get in touch</span>
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
