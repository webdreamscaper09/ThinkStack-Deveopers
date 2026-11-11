"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";
import { FAQS_DATA, type FaqItem } from "@/data/faqs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS_DATA[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-spacing relative overflow-hidden border-t border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/95 to-[#FFFFFF]"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-brand-blue/8 blur-[140px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="faq-heading"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title={
            <>
              Clear Answers on Scope,{" "}
              <span className="text-gradient-brand">
                Architecture &amp; Delivery.
              </span>
            </>
          }
          description="Everything you need to know about partnering with ThinkStack Developers—from custom software engineering and pricing models to full code ownership."
        />

        {/* Accordion List */}
        <div className="mx-auto mt-14 max-w-4xl space-y-3.5">
          {FAQS_DATA.map((item, idx) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              index={idx}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>

        {/* Bottom Support Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mx-auto mt-10 max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-brand-white/[0.08] bg-[#E8F1FE]/80 px-6 py-5 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-brand-white">
                Have a specific technical question?
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate">
                Use our interactive Project Enquiry Wizard below to share your requirements.
              </p>
            </div>
          </div>

          <Link
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 text-xs sm:text-sm font-semibold text-brand-cyan hover:text-brand-white transition-colors"
          >
            <span>Start Your Enquiry</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

interface FaqAccordionItemProps {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const buttonId = `${item.id}-trigger`;
  const panelId = `${item.id}-panel`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.35,
        delay: (index % 5) * 0.04,
        ease: "easeOut",
      }}
      className={cn(
        "overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-xl",
        isOpen
          ? "border-brand-cyan/45 bg-[#E8F1FE]/90 shadow-[0_14px_40px_-15px_rgba(56,189,248,0.22)]"
          : "border-brand-white/[0.08] bg-[#FFFFFF]/75 hover:border-brand-blue/35 hover:bg-[#E8F1FE]/85"
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan cursor-pointer"
        >
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors",
                isOpen
                  ? "border-brand-cyan/45 bg-brand-cyan/15 text-brand-cyan"
                  : "border-brand-white/[0.08] bg-brand-navy/70 text-brand-slate"
              )}
            >
              {item.number}
            </span>

            <span
              className={cn(
                "font-heading text-base sm:text-lg font-bold tracking-tight transition-colors",
                isOpen ? "text-brand-cyan" : "text-brand-white"
              )}
            >
              {item.question}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline-flex rounded-full border border-brand-white/[0.07] bg-brand-navy/60 px-2.5 py-0.5 font-mono text-[10px] text-brand-slate">
              {item.category}
            </span>

            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-xl border transition-colors",
                isOpen
                  ? "border-brand-cyan/45 bg-brand-cyan text-brand-navy"
                  : "border-brand-white/10 bg-brand-navy/70 text-brand-slate"
              )}
            >
              {isOpen ? (
                <Minus className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </div>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="px-5 pb-6 pt-1 sm:px-7 sm:pl-[4.75rem] border-t border-brand-white/[0.06]">
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-slate">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
