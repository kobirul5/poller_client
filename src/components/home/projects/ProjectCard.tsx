"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface ProjectItem {
  title: string;
  category: string;
  image: string;
  capacity: string;
  href?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.14 }}
    >
      <Link href={project.href ?? "#projects"} className="group flex flex-col">
        {/* Image Frame with Inverted Corner Cutout */}
        <div className="relative aspect-[1/0.94] w-full overflow-hidden rounded-[20px] bg-neutral-100">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Top-right convex fillet bridging card right edge into pocket */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-[60px] z-10 size-[18px]"
            style={{
              background:
                "radial-gradient(circle at 0 0, transparent 18px, #ffffff 18.5px)",
            }}
          />

          {/* Bottom-left convex fillet bridging card bottom edge into pocket */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[60px] bottom-0 z-10 size-[18px]"
            style={{
              background:
                "radial-gradient(circle at 0 0, transparent 18px, #ffffff 18.5px)",
            }}
          />

          {/* White Corner Cutout Pocket */}
          <div className="absolute right-0 bottom-0 z-10 flex size-[60px] items-end justify-end rounded-tl-[32px] bg-white">
            {/* Circular Lime Action Button */}
            <span className="flex size-[50px] items-center justify-center rounded-full bg-[#c6f436] text-neutral-950 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b8eb24]">
              <ArrowUpRight className="size-5 stroke-[1.85] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>

        {/* Project Title & Meta */}
        <div className="mt-4 flex flex-col">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-emerald-800">
            {project.title}
          </h3>
          <div className="mt-1 flex items-center justify-between text-xs text-neutral-500">
            <span>{project.category}</span>
            <span className="font-medium text-neutral-700">
              {project.capacity}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
