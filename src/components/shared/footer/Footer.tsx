"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import FooterLinks from "./FooterLinks";

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com" },
  { name: "Twitter", href: "https://twitter.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "Instagram", href: "https://instagram.com" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-white border-t border-neutral-100">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Brand & Newsletter Column */}
          <div className="flex flex-col gap-5 lg:col-span-2 max-w-sm">
            {/* Logo */}
            <Link href="#hero" className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-full bg-[#c0f339] text-neutral-950">
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-neutral-950">
                Marwa
              </span>
            </Link>

            {/* Newsletter */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">
                Join our newsletter
              </h3>
              <form onSubmit={handleSubscribe} className="relative flex items-center max-w-xs">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 pr-12 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 flex size-8 items-center justify-center rounded-full bg-[#c0f339] text-neutral-950 transition-all hover:bg-[#b0e828] active:scale-95"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </form>
              {isSubscribed && (
                <p className="mt-1.5 text-[11px] font-medium text-emerald-600">
                  Thank you for subscribing!
                </p>
              )}
              <p className="mt-2 text-[11px] text-neutral-400">
                We care about your data in our privacy policy.
              </p>
            </div>
          </div>

          {/* Links Grid */}
          <FooterLinks />
        </div>

        {/* Contact Info Row */}
        <div className="mt-12 pt-8 border-t border-neutral-100 grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs text-neutral-600">
          <div className="flex items-center gap-2">
            <Phone className="size-4 text-neutral-400" />
            <span>+1 (555) 234-5678</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-neutral-400" />
            <span>hello@marwaenergy.com</span>
          </div>
          <div className="flex items-center gap-2 sm:justify-end">
            <MapPin className="size-4 text-neutral-400" />
            <span>1200 Clean Energy Blvd, San Francisco, CA</span>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Footer Bar */}
      <div className="w-full bg-[#08080a] py-5 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          {/* Social Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-neutral-800 bg-neutral-900/80 px-3.5 py-1 text-[11px] text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white"
              >
                {s.name}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-neutral-500 text-[11px]">
            © 2025 Marwa. All rights reserved. Powered by Clean Energy.
          </p>
        </div>
      </div>
    </footer>
  );
}
