"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import NavbarActions from "./NavbarActions";

const navLinks = [
  { name: "Home", href: "#hero", active: true },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 ${
            isScrolled
              ? "bg-black/60 shadow-[0_8px_32px_rgba(0,0,0,0.37)] backdrop-blur-xl border border-white/15"
              : "bg-black/20 backdrop-blur-md border border-white/10"
          }`}
        >
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2.5 group">
            <div className="flex size-8 sm:size-9 items-center justify-center rounded-full bg-[#c0f339] text-neutral-950 shadow-sm transition-transform duration-300 group-hover:rotate-12">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4 sm:size-5"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </div>
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">
              Marwa
            </span>
          </Link>

          {/* Desktop Nav Links Pill Container */}
          <nav className="hidden md:flex items-center rounded-full bg-white/10 border border-white/15 px-1.5 py-1 backdrop-blur-md shadow-inner">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs font-medium transition-all duration-200 rounded-full ${
                  link.active
                    ? "bg-white text-neutral-950 font-semibold shadow-sm"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions & Mobile Toggle */}
          <NavbarActions
            onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
            isMobileMenuOpen={isMobileMenuOpen}
          />
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 overflow-hidden rounded-3xl border border-white/20 bg-neutral-900/95 p-5 backdrop-blur-2xl shadow-2xl text-white"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    link.active
                      ? "bg-[#c0f339] text-neutral-950 font-semibold"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10 mt-1">
                <Link
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-[#c0f339] py-3 text-xs font-bold text-neutral-950 transition-colors hover:bg-[#b0e828]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
