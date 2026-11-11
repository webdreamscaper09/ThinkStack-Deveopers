"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        " flex flex-col",
        align === "center"
          ? "mx-auto max-w-3xl items-center text-center"
          : "max-w-2xl items-start text-left",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-brand-deep/80 px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_20px_-6px_rgba(59,130,246,0.4)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#38bdf8]" />
        <span className="font-heading text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-cyan">
          {eyebrow}
        </span>
      </motion.div>

      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
        className="font-heading text-3xl font-bold tracking-tight text-brand-white sm:text-4xl lg:text-[2.65rem] leading-[1.15]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
          className="mt-4 text-base sm:text-lg leading-relaxed text-brand-slate"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
