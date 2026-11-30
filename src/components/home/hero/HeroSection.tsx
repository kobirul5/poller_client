"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Sparkles, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[92vh] sm:min-h-screen w-full overflow-hidden bg-neutral-950 flex flex-col justify-end pb-12 sm:pb-16 pt-32">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-wind-turbine.jpg"
          alt="Wind turbines on green hills"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft Vignette and Gradient Overlay for contrast and visual fidelity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/30 pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 sm:gap-12">
          {/* Left: Headline & Badge */}
          <div className="max-w-2xl">
            {/* Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-white backdrop-blur-md mb-4 sm:mb-6"
            >
              <Sparkles className="size-3.5 text-[#c0f339]" />
              <span>Next-Gen Renewable Energy</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Eco-Friendly Energy Solutions For A Sustainable Future
            </motion.h1>
          </div>

          {/* Right Bottom: Floating Metric Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="w-full sm:w-auto min-w-[240px] rounded-3xl border border-white/25 bg-white/15 p-6 backdrop-blur-xl shadow-2xl text-white"
          >
            <p className="text-xs font-medium text-white/80 uppercase tracking-wider mb-2">
              Clean Power Delivered
            </p>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-1.5">
              254M+
            </div>
            <p className="text-xs text-white/85">
              kWh clean energy offset globally
            </p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12 hidden sm:flex items-center gap-2 text-white/70 text-xs font-medium"
        >
          <a
            href="#about"
            className="flex items-center gap-2 transition-colors hover:text-white group"
          >
            <span className="flex size-7 items-center justify-center rounded-full border border-white/20 bg-white/10 group-hover:border-white/50 transition-colors">
              <ArrowDown className="size-3.5 animate-bounce" />
            </span>
            <span>Scroll to discover</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
