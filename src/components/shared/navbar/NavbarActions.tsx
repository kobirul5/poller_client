"use client";

import Link from "next/link";
import { Search } from "lucide-react";

interface NavbarActionsProps {
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export default function NavbarActions({
  onToggleMobileMenu,
  isMobileMenuOpen,
}: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-2.5">
      {/* Search / Icon Button */}
      <button
        type="button"
        aria-label="Search"
        className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:scale-105 active:scale-95"
      >
        <Search className="size-4 text-white" />
      </button>

      {/* Primary CTA Button */}
      <Link
        href="/#contact"
        className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#c0f339] px-5 py-2.5 text-xs font-semibold tracking-wide text-neutral-950 transition-all duration-200 hover:bg-[#b0e828] hover:shadow-[0_0_20px_rgba(192,243,57,0.45)] active:scale-95"
      >
        Contact Us
      </Link>

      {/* Mobile Menu Button */}
      {onToggleMobileMenu && (
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle Menu"
          className="flex size-10 md:hidden items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20"
        >
          <div className="flex flex-col gap-1 items-center justify-center w-4">
            <span
              className={`h-0.5 w-full bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </div>
        </button>
      )}
    </div>
  );
}
