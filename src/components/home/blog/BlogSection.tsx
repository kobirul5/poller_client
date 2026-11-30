"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    title: "Harnessing the Sun: The Future of Clean Residential Power",
    date: "Nov 14, 2024",
    category: "Solar Energy",
    image: "/images/technician-solar.jpg",
    readTime: "5 min read",
    href: "#",
  },
  {
    title: "Expanding Offshore Wind Energy: Global Trends & Milestones",
    date: "Nov 10, 2024",
    category: "Wind Power",
    image: "/images/wind-clean.jpg",
    readTime: "4 min read",
    href: "#",
  },
  {
    title: "Next-Gen Energy Storage Systems for Commercial Grids",
    date: "Nov 05, 2024",
    category: "Innovation",
    image: "/images/engineer.jpg",
    readTime: "6 min read",
    href: "#",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="w-full bg-[#fcfcfd] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-3">
              <span>Latest News</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-950 leading-tight">
              Why travellers choose Poller
            </h2>
          </div>

          <Link
            href="#blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#c0f339] px-5 py-2.5 text-xs font-bold text-neutral-950 shadow-sm transition-all duration-200 hover:bg-[#b0e828] hover:shadow-[0_0_20px_rgba(192,243,57,0.45)] self-start sm:self-auto active:scale-95"
          >
            <span>View All Articles</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group flex flex-col"
            >
              <Link href={article.href} className="flex flex-col">
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-sm">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-neutral-900 backdrop-blur-sm shadow-sm">
                    {article.category}
                  </div>
                </div>

                {/* Metadata & Title */}
                <div className="mt-4 flex flex-col">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-1.5">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 leading-snug group-hover:text-emerald-700 transition-colors">
                    {article.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
