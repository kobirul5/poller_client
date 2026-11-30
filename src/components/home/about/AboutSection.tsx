"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const floatingCards = [
  {
    src: "/images/turbine-aerial.jpg",
    alt: "Wind turbine aerial",
    className: "hidden lg:block top-6 left-12 w-28 h-28 xl:w-32 xl:h-32",
    delay: 0.1,
  },
  {
    src: "/images/wind-clean.jpg",
    alt: "Clean wind turbine",
    className: "hidden lg:block -top-4 left-1/2 -translate-x-1/2 w-28 h-28 xl:w-32 xl:h-32",
    delay: 0.2,
  },
  {
    src: "/images/wind-desert.jpg",
    alt: "Wind turbine over desert",
    className: "hidden lg:block top-8 right-16 w-32 h-32 xl:w-36 xl:h-36",
    delay: 0.15,
  },
  {
    src: "/images/wind-turbine-field.jpg",
    alt: "Turbines in meadow",
    className: "hidden lg:block top-1/2 -translate-y-1/2 left-6 w-24 h-24 xl:w-28 xl:h-28",
    delay: 0.25,
  },
  {
    src: "/images/solar-panel-blue.jpg",
    alt: "Solar panel array",
    className: "hidden lg:block top-1/2 -translate-y-1/2 right-8 w-28 h-28 xl:w-32 xl:h-32",
    delay: 0.3,
  },
  {
    src: "/images/technician-solar.jpg",
    alt: "Solar technician",
    className: "hidden lg:block bottom-6 left-28 w-36 h-36 xl:w-44 xl:h-44",
    delay: 0.35,
  },
  {
    src: "/images/eco-house.jpg",
    alt: "Eco home with solar roof",
    className: "hidden lg:block bottom-4 right-32 w-36 h-36 xl:w-44 xl:h-44",
    delay: 0.4,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full overflow-hidden bg-white py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating image cards for large desktop layout */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: card.delay, ease: "easeOut" }}
              className={`absolute overflow-hidden rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.12)] border-2 border-white pointer-events-auto transition-transform hover:scale-105 duration-300 ${card.className}`}
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 1200px) 150px, 200px"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Central Content */}
        <div className="relative z-10 mx-auto max-w-2xl text-center py-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-950">
              About us
            </h2>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-neutral-600">
              We&apos;re energized by a vision of a cleaner, greener future. As innovators
              in sustainable energy, our dedicated team harnesses natural power to
              drive transition towards eco-friendly solutions. Through cutting-edge
              solar and wind implementations, we empower businesses and communities
              to thrive while protecting our planet.
            </p>

            <div className="mt-8 flex justify-center">
              <Link
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-[#c0f339] px-6 py-3 text-xs font-bold text-neutral-950 shadow-md transition-all duration-200 hover:bg-[#b0e828] hover:shadow-[0_0_25px_rgba(192,243,57,0.5)] active:scale-95"
              >
                <span>Explore More</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Mobile/Tablet image thumbnail row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:hidden mt-8">
          {floatingCards.slice(0, 4).map((card, idx) => (
            <div
              key={idx}
              className="relative aspect-square overflow-hidden rounded-xl shadow-md border border-neutral-100"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
