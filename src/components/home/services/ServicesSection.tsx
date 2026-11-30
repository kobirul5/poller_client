"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    category: "Solar Energy",
    title: "Solar PV Systems",
    description: "Utility-scale and rooftop photovoltaic installations delivering high conversion efficiency.",
    href: "#",
  },
  {
    category: "Wind Power",
    title: "Wind Farm Maintenance",
    description: "Lifecycle monitoring, aerodynamic optimization, and proactive maintenance for wind turbines.",
    href: "#",
  },
  {
    category: "Consulting",
    title: "Technical Consulting",
    description: "Grid integration studies, energy audits, and feasibility planning for enterprise clients.",
    href: "#",
  },
  {
    category: "Storage",
    title: "Battery Energy Storage",
    description: "Modular lithium-ion storage solutions stabilizing renewables during peak demand hours.",
    href: "#",
  },
  {
    category: "Eco Solutions",
    title: "Clean Transition Approach",
    description: "End-to-end decarbonization roadmaps engineered for corporations and municipalities.",
    href: "#",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative w-full bg-[#08080a] py-24 sm:py-32 text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Title & Turbine Art */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c0f339]/40 bg-[#c0f339]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#c0f339] mb-4">
                <span>Our Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Our Renewable <br className="hidden sm:block" /> Energy Services
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
                Empowering businesses with resilient, future-ready infrastructure engineered to decarbonize global industries.
              </p>
            </div>

            {/* Turbine Visual */}
            <div className="relative mt-12 h-64 sm:h-80 w-full overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/images/wind-dark.jpg"
                alt="Wind turbine at night"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center grayscale contrast-125 opacity-75 transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent" />
            </div>
          </div>

          {/* Right Column: Interactive Service Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/10">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 sm:py-8 transition-colors duration-200 hover:bg-white/[0.02] px-2 rounded-xl"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-block self-start rounded-full border border-[#c0f339]/30 bg-[#c0f339]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#c0f339]">
                      {service.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#c0f339] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 max-w-lg leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-0 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:bg-[#c0f339] group-hover:border-[#c0f339] group-hover:text-neutral-950 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
