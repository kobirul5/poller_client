"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Solar PV Systems",
    category: "Clean Solar Installation",
    image: "/images/solar-panel-blue.jpg",
    capacity: "45 MW Capacity",
  },
  {
    title: "Wind Turbine Park",
    category: "Desert Wind Infrastructure",
    image: "/images/wind-desert.jpg",
    capacity: "120 MW Generated",
  },
  {
    title: "Hybrid Energy Grid",
    category: "Lush Hills Energy Farm",
    image: "/images/wind-turbine-field.jpg",
    capacity: "85 MW Hybrid Storage",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-3">
              <span>Selected Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-950 leading-tight">
              Why travellers choose Poller
            </h2>
          </div>

          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#c0f339] px-5 py-2.5 text-xs font-bold text-neutral-950 shadow-sm transition-all duration-200 hover:bg-[#b0e828] hover:shadow-[0_0_20px_rgba(192,243,57,0.45)] self-start sm:self-auto active:scale-95"
          >
            <span>All Projects</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Floating Action Button */}
                <div className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-[#c0f339] text-neutral-950 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </div>
              </div>

              {/* Text Info */}
              <div className="mt-4 flex flex-col">
                <h3 className="text-lg font-bold tracking-tight text-neutral-950 group-hover:text-emerald-800 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-neutral-500 mt-1">
                  <span>{project.category}</span>
                  <span className="font-medium text-neutral-700">{project.capacity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
