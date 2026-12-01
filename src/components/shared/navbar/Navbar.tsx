"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import NavbarActions from "./NavbarActions";

const navLinks = [
  { name: "Home", href: "/#hero", active: true },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/#projects" },
  { name: "Blog", href: "/#blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
          <Link href="/#hero" className="flex items-center group">
            <Image
              src="/logo/logo.png"
              alt="Poller Logo"
              width={116}
              height={42}
              priority
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav Links Pill Container */}
          <nav className="hidden md:flex items-center rounded-full bg-white/10 border border-white/15 px-1.5 py-1 backdrop-blur-md shadow-inner">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs font-medium transition-all duration-200 rounded-full ${
                  link.active && isHome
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
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10 px-2">
              <Image
                src="/logo/logo.png"
                alt="Poller Logo"
                width={100}
                height={36}
                className="h-6 w-auto object-contain"
              />
              <span className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">Menu</span>
            </div>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    link.active && isHome
                      ? "bg-[#c0f339] text-neutral-950 font-semibold"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10 mt-1">
                <Link
                  href="/#contact"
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
