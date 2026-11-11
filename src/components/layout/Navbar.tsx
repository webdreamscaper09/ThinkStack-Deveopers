"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
  id: string;
  matchPath?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", id: "home", matchPath: "/" },
  { label: "About", href: "/about", id: "about", matchPath: "/about" },
  { label: "Services", href: "/services", id: "services", matchPath: "/services" },
  { label: "Our Work", href: "/work", id: "work", matchPath: "/work" },
  { label: "Industries", href: "/#industries", id: "industries" },
  { label: "Contact", href: "/contact", id: "contact", matchPath: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolledActiveId, setScrolledActiveId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Derive active navigation item from current route pathname or homepage scroll spy
  const activeNav = React.useMemo(() => {
    if (pathname === "/about") return "about";
    if (pathname.startsWith("/services")) return "services";
    if (pathname.startsWith("/industries")) return "industries";
    if (pathname === "/work") return "work";
    if (pathname === "/contact") return "contact";
    if (pathname === "/" && scrolledActiveId) return scrolledActiveId;
    return "home";
  }, [pathname, scrolledActiveId]);

  // Handle scroll elevation effect and homepage section detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (pathname === "/") {
        const industriesEl = document.getElementById("industries");
        const scrollPosition = window.scrollY + 180;
        if (
          industriesEl &&
          scrollPosition >= industriesEl.offsetTop &&
          scrollPosition < industriesEl.offsetTop + industriesEl.offsetHeight
        ) {
          setScrolledActiveId("industries");
        } else {
          setScrolledActiveId("home");
        }
      } else {
        setScrolledActiveId(null);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Close mobile menu on Escape key and lock body scroll when open
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback((id: string) => {
    if (id === "industries") {
      setScrolledActiveId("industries");
    } else {
      setScrolledActiveId(null);
    }
    setMobileMenuOpen(false);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-brand-navy/80 backdrop-blur-xl border-b border-brand-white/[0.08] shadow-[0_10px_35px_-10px_rgba(30,58,138,0.14)]"
          : "bg-brand-navy/40 backdrop-blur-md border-b border-brand-white/[0.05]"
      )}
    >
      {/* Top subtle ambient highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent"
      />

      <div className="container-shell">
        <nav
          aria-label="Primary Navigation"
          className="flex h-20 items-center justify-between gap-4"
        >
          {/* Brand Logo Mark + Wordmark */}
          <Link
            href="/"
            onClick={() => handleNavClick("home")}
            className="group relative flex items-center gap-3.5 rounded-xl py-1.5 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/70"
            aria-label="ThinkStack Developers — Home"
          >
            {/* Custom Isometric Stacked Architecture SVG Mark */}
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/30 bg-gradient-to-br from-[#111C35] via-[#080D19] to-[#111C35] shadow-[0_0_25px_-5px_rgba(59,130,246,0.45)] transition-all duration-300 group-hover:border-brand-cyan/60 group-hover:shadow-[0_0_30px_-4px_rgba(56,189,248,0.6)]">
              <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-brand-blue/15 via-transparent to-brand-cyan/20 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <svg
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:scale-105"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="thinkstack-top-layer"
                    x1="4"
                    y1="6"
                    x2="32"
                    y2="18"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#F8FAFC" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient
                    id="thinkstack-mid-layer"
                    x1="4"
                    y1="14"
                    x2="32"
                    y2="24"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient
                    id="thinkstack-bot-layer"
                    x1="6"
                    y1="20"
                    x2="30"
                    y2="31"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.5" />
                  </linearGradient>
                </defs>

                {/* Bottom Architecture Layer */}
                <path
                  d="M18 29.5L5.5 23.25L9.2 21.4L18 25.8L26.8 21.4L30.5 23.25L18 29.5Z"
                  fill="url(#thinkstack-bot-layer)"
                />
                {/* Middle Intelligence Layer */}
                <path
                  d="M18 23L5.5 16.75L9.2 14.9L18 19.3L26.8 14.9L30.5 16.75L18 23Z"
                  fill="url(#thinkstack-mid-layer)"
                />
                {/* Top Apex Layer with T-Core Cutout */}
                <path
                  d="M18 6.5L30.5 12.75L18 19L5.5 12.75L18 6.5Z"
                  stroke="url(#thinkstack-top-layer)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="rgba(56, 189, 248, 0.14)"
                />
                {/* Center Glowing Core Node */}
                <circle cx="18" cy="12.75" r="2.2" fill="#F8FAFC" />
              </svg>
            </div>

            {/* Company Name & DEVELOPERS Subtitle */}
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold tracking-tight text-brand-white leading-none transition-colors group-hover:text-brand-white">
                Think<span className="text-brand-cyan">Stack</span>
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.26em] uppercase text-brand-slate transition-colors group-hover:text-brand-cyan/90">
                DEVELOPERS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-brand-white/[0.08] bg-brand-deep/55 px-2 py-1.5 backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/70",
                    isActive
                      ? "text-brand-white"
                      : "text-brand-slate hover:text-brand-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-0 rounded-full border border-brand-blue/40 bg-gradient-to-r from-brand-blue/25 to-brand-cyan/15 shadow-[0_0_20px_-4px_rgba(59,130,246,0.5)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact#contact"
              onClick={() => handleNavClick("contact")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] transition-all duration-300 hover:shadow-[0_0_35px_-3px_rgba(56,189,248,0.85)] hover:scale-[1.02] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              <span className="relative z-10">Start a Project</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-white/10 bg-brand-deep/70 text-brand-white transition-colors hover:border-brand-blue/40 hover:text-brand-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-20 bottom-0 z-40 bg-brand-navy/80 backdrop-blur-md lg:hidden"
            />

            {/* Drawer Panel */}
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="fixed inset-x-0 top-20 z-50 border-b border-brand-blue/25 bg-brand-navy/95 backdrop-blur-2xl shadow-2xl lg:hidden"
            >
              <div className="container-shell py-6">
                <div className="flex flex-col space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeNav === item.id;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
                          isActive
                            ? "border border-brand-blue/35 bg-brand-deep/90 text-brand-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.4)]"
                            : "border border-transparent text-brand-slate hover:bg-brand-deep/40 hover:text-brand-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#38bdf8]" />
                        )}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile Drawer CTA Footer */}
                <div className="mt-6 pt-5 border-t border-brand-white/10 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs text-brand-slate px-1">
                    <Sparkles className="h-3.5 w-3.5 text-brand-cyan shrink-0" />
                    <span>Think Beyond. Build Beyond.</span>
                  </div>
                  <Link
                    href="/contact#contact"
                    onClick={() => handleNavClick("contact")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
