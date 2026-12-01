"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import CtaTurbineVisual from "./CtaTurbineVisual";

export default function CtaSection() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#bcf527] py-20 sm:py-28 text-neutral-950"
    >
      {/* Centered White Spinning Wind Turbine & Subtle Lime Halo */}
      <CtaTurbineVisual />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Eyebrow, Headline & Bottom Line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900/80 mb-4">
                Let&apos;s Create Together
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-neutral-950 leading-[1.06]">
                Ready to Go Solar? <br />
                Let&apos;s Get Started!
              </h2>
            </div>

            <div className="mt-12 sm:mt-20 h-px w-full max-w-md bg-neutral-950/35" />
          </motion.div>

          {/* Center Spacer for Turbine on Desktop */}
          <div className="hidden lg:block lg:col-span-2" />

          {/* Right Column: Copy & White Pill CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4 flex flex-col items-start justify-end lg:pt-24"
          >
            <p className="text-xs sm:text-[13px] font-medium text-neutral-900/85 max-w-sm leading-relaxed mb-6">
              Join the movement toward sustainability and energy independence
              today. Whether you&apos;re looking for expert solar, mechanical, or
              electrical solutions, we&apos;re here to power your future.
            </p>

            <Link
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-bold text-neutral-950 shadow-sm transition-all duration-200 hover:bg-neutral-100 hover:scale-105 active:scale-95"
            >
              <span>View All Work</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
