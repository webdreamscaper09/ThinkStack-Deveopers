"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, ExternalLink, ShieldCheck, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface DeveloperPortraitProps {
  size?: "sm" | "md" | "lg";
  showFiverrCta?: boolean;
  className?: string;
  imageSrc?: string;
  alt?: string;
  topBadgeText?: string | null;
  showTopStar?: boolean;
  bottomBadgeText?: string;
  eyebrowText?: string;
  fiverrUrl?: string;
  fiverrCtaLabel?: string;
}

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "h-36 w-36 sm:h-40 sm:w-40",
  md: "h-44 w-44 sm:h-52 sm:w-52",
  lg: "h-56 w-56 sm:h-72 sm:w-72",
};

const IMAGE_SIZES: Record<"sm" | "md" | "lg", string> = {
  sm: "(max-width: 640px) 136px, 152px",
  md: "(max-width: 640px) 168px, 196px",
  lg: "(max-width: 640px) 240px, 276px",
};

export function DeveloperPortrait({
  size = "lg",
  showFiverrCta = true,
  className,
  imageSrc = "/images/dev.jpeg",
  alt = "AR Rehman — Founder & Full Stack Developer at ThinkStack Developers",
  topBadgeText = "4.9★ Fiverr",
  showTopStar = true,
  bottomBadgeText = "Full Stack Developer",
  eyebrowText = "AR Rehman • Founder & Lead Engineer",
  fiverrUrl = "https://www.fiverr.com/webdreamscape",
  fiverrCtaLabel = "Fiverr Portfolio: @webdreamscape",
}: DeveloperPortraitProps) {
  const isSm = size === "sm";

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {/* Animated Circular Frame Container */}
      <div
        className={cn(
          "relative flex items-center justify-center",
          SIZE_CLASSES[size]
        )}
      >
        {/* Soft Pulsing Ambient Halo */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-brand-blue/35 via-brand-cyan/30 to-brand-blue/25 blur-2xl"
        />

        {/* Outer Orbital Dashed Ring (Counter-Clockwise) */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-brand-cyan/45"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-cyan shadow-[0_0_12px_rgba(2,132,199,0.9)]" />
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand-blue shadow-[0_0_10px_rgba(37,99,235,0.9)]" />
        </motion.div>

        {/* Primary Spinning Conic Gradient Ring (Clockwise) */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 rounded-full p-[4px]"
          style={{
            background:
              "conic-gradient(from 0deg, #2563EB, #0284C7, #38BDF8, rgba(37,99,235,0.15), #2563EB)",
          }}
        >
          <div className="h-full w-full rounded-full bg-white" />
        </motion.div>

        {/* Inner Crisp White Ring + Portrait Image */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative z-10 h-[calc(100%-12px)] w-[calc(100%-12px)] overflow-hidden rounded-full border-4 border-white bg-gradient-to-b from-[#E8F1FE] to-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.28)]"
        >
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes={IMAGE_SIZES[size]}
            className="object-cover object-top"
            priority={size === "lg"}
          />

          {/* Subtle Glass Sheen Sweep */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-130%", "150%"] }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        </motion.div>

        {/* Floating Top-Right Verification Pill */}
        {topBadgeText && (
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "absolute right-0 sm:-right-2 top-2 z-20 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-cyan/40 bg-white/95 font-bold text-brand-white shadow-lg backdrop-blur-md",
              isSm ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-[11px]"
            )}
          >
            {showTopStar ? (
              <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
            ) : (
              <ShieldCheck className="h-3.5 w-3.5 text-brand-cyan" />
            )}
            <span>{topBadgeText}</span>
          </motion.div>
        )}

        {/* Floating Bottom-Left Role Badge */}
        {bottomBadgeText && (
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
            className={cn(
              "absolute left-0 sm:-left-3 bottom-2.5 z-20 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-blue/35 bg-gradient-to-r from-brand-blue to-brand-cyan font-semibold text-white shadow-lg",
              isSm ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-[11px]"
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>{bottomBadgeText}</span>
          </motion.div>
        )}
      </div>

      {/* Caption & Direct Fiverr Portfolio Link */}
      {showFiverrCta && (
        <div className="mt-6 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eyebrowText}</span>
          </div>
          <a
            href={fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-white/90 px-4 py-2 text-xs font-semibold text-brand-white shadow-sm transition-all hover:border-brand-cyan hover:text-brand-blue hover:shadow-md"
          >
            <ShieldCheck className="h-4 w-4 text-brand-cyan" />
            <span>{fiverrCtaLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 text-brand-slate" />
          </a>
        </div>
      )}
    </div>
  );
}
