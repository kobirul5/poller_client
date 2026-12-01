"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard, { type ProjectItem } from "./ProjectCard";

const projects: ProjectItem[] = [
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
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
