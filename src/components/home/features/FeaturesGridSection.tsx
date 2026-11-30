"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function FeaturesGridSection() {
  return (
    <section className="w-full bg-[#fcfcfd] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-3">
            <span>Key Advantages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-950 leading-tight">
            Why travellers choose Poller
          </h2>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Left Tall Image Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative h-[380px] sm:h-[440px] overflow-hidden rounded-3xl bg-neutral-900 shadow-sm"
          >
            <Image
              src="/images/wind-clean.jpg"
              alt="Wind turbine"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
              <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                Wind Energy 24/7
              </h3>
              <p className="text-xs leading-relaxed text-neutral-300">
                Generating clean power consistently with state of the art turbine technology designed for extreme efficiency.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Center Stacked Cards */}
          <div className="flex flex-col gap-6">
            {/* Top Card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex-1 rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#c0f339]/25 text-neutral-900 mb-4">
                <ShieldCheck className="size-5 text-neutral-900" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-neutral-950 mb-2">
                Certified Green Solutions
              </h3>
              <p className="text-xs leading-relaxed text-neutral-600">
                All our systems adhere to global renewable energy benchmarks ensuring long-term safety, durability, and maximum output.
              </p>
            </motion.div>

            {/* Bottom Card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <h3 className="text-lg font-bold tracking-tight text-neutral-950 mb-3">
                Community & Partnership
              </h3>
              {/* Avatar stack */}
              <div className="flex items-center -space-x-2 mb-4">
                <div className="size-8 rounded-full border-2 border-white bg-neutral-200 overflow-hidden relative">
                  <Image src="/images/engineer.jpg" alt="Partner" fill className="object-cover" />
                </div>
                <div className="size-8 rounded-full border-2 border-white bg-neutral-300 overflow-hidden relative">
                  <Image src="/images/technician-solar.jpg" alt="Partner" fill className="object-cover" />
                </div>
                <div className="size-8 rounded-full border-2 border-white bg-[#c0f339] flex items-center justify-center text-[10px] font-bold text-neutral-950">
                  +4k
                </div>
              </div>
              <p className="text-xs leading-relaxed text-neutral-600">
                Collaborating with local initiatives to deploy clean, dependable power across diverse regional communities.
              </p>
            </motion.div>
          </div>

          {/* Card 3: Right Solar Roof Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative h-[380px] sm:h-[440px] overflow-hidden rounded-3xl bg-neutral-900 shadow-sm"
          >
            <Image
              src="/images/solar-roof.jpg"
              alt="Solar roof installation"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Bottom Glass Bar */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/20 bg-neutral-950/80 p-4 backdrop-blur-md text-white">
              <div>
                <p className="text-xs font-bold text-white">Solar Installation</p>
                <p className="text-[11px] text-neutral-400">Residential & Commercial</p>
              </div>
              <div className="flex size-9 items-center justify-center rounded-full bg-[#c0f339] text-neutral-950 transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
