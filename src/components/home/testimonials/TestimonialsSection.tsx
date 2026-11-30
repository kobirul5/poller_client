"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    company: "EcoVenture",
    logoColor: "text-emerald-600",
    quote:
      "Poller revolutionized our manufacturing facility energy costs. We transitioned 80% of our daytime load to solar in just three months.",
    author: "Elena Rostova",
    role: "VP of Operations",
    avatar: "/images/engineer.jpg",
  },
  {
    company: "Skyline Power",
    logoColor: "text-blue-600",
    quote:
      "Their wind turbine engineering and maintenance support is world-class. Uptime has consistently hovered at 99.4% all year round.",
    author: "David Chen",
    role: "Chief Technical Officer",
    avatar: "/images/technician-solar.jpg",
  },
  {
    company: "Verde Grid",
    logoColor: "text-teal-600",
    quote:
      "Reliable battery storage integration helped our regional community overcome brownouts during extreme summer heatwaves.",
    author: "Marcus Vance",
    role: "Municipal Energy Director",
    avatar: "/images/engineer.jpg",
  },
  {
    company: "Solaria Corp",
    logoColor: "text-amber-600",
    quote:
      "From feasibility planning through EPC execution, Poller delivered exactly on budget with remarkable professionalism.",
    author: "Sophia Alvarez",
    role: "Sustainability Lead",
    avatar: "/images/technician-solar.jpg",
  },
];

export default function TestimonialsSection() {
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
                <Image src="/images/engineer.jpg" alt="Reviewer" fill className="object-cover" />
              </div>
              <div className="size-7 rounded-full border-2 border-neutral-900 overflow-hidden relative">
                <Image src="/images/technician-solar.jpg" alt="Reviewer" fill className="object-cover" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3 fill-[#c0f339] text-[#c0f339]" />
                ))}
              </div>
              <p className="text-[10px] text-neutral-400 mt-0.5">
                <strong className="text-white font-semibold">4.9/5</strong> from 1,200+ reviews
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials 4-Column Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 text-neutral-900 shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Company Logo tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-black tracking-tight uppercase ${t.logoColor}`}>
                    {t.company}
                  </span>
                  <span className="text-neutral-300 text-xl font-serif leading-none">&ldquo;</span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 mb-6 font-normal">
                  {t.quote}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                <div className="relative size-9 shrink-0 overflow-hidden rounded-full bg-neutral-100 border border-neutral-200">
                  <Image src={t.avatar} alt={t.author} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-neutral-950 truncate">
                    {t.author}
                  </h4>
                  <p className="text-[11px] text-neutral-500 truncate">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
