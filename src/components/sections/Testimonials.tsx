"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  Award,
  ShieldCheck,
  ExternalLink,
  MessageSquareCheck,
  Code2,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FiverrReviewsReel } from "@/components/ui/FiverrReviewsReel";
import { FIVERR_SUMMARY_STATS } from "@/data/fiverrReviews";

interface FeedbackPillar {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  icon: React.ElementType;
}

const VERIFIED_FEEDBACK_PILLARS: FeedbackPillar[] = [
  {
    id: "engineering-quality",
    title: "Custom Architecture & Code Quality",
    badge: "VERIFIED DELIVERY PILLAR",
    description:
      "Evaluated across custom web platforms, database systems, and full-stack applications built by AR Rehman for international buyers on Fiverr.",
    highlights: [
      "5.0 / 5.0 Quality of delivery rating",
      "Clean, maintainable full-stack implementation",
      "Cross-device and cross-platform stability",
    ],
    icon: Code2,
  },
  {
    id: "communication-clarity",
    title: "Responsive Technical Communication",
    badge: "VERIFIED COLLABORATION PILLAR",
    description:
      "Consistent client ratings reflecting transparent milestone updates, requirement consultation, and direct engineer communication.",
    highlights: [
      "4.9 / 5.0 Seller communication rating",
      "Proactive progress updates & ERD/staging demos",
      "Collaborative problem-solving throughout delivery",
    ],
    icon: MessageSquareCheck,
  },
  {
    id: "reliability-timelines",
    title: "Dependable Execution & Handover",
    badge: "VERIFIED RELIABILITY PILLAR",
    description:
      "Level 2 Seller standing earned through sustained on-time project completions, structured testing, and post-delivery support.",
    highlights: [
      `${FIVERR_SUMMARY_STATS.totalReviews} documented client reviews (${FIVERR_SUMMARY_STATS.fiveStarCount} five-star)`,
      `${FIVERR_SUMMARY_STATS.overallRating} / 5.0 cumulative rating benchmark`,
      `${FIVERR_SUMMARY_STATS.valueRating} / 5.0 Value of delivery rating`,
    ],
    icon: Clock,
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-spacing relative overflow-hidden border-t border-brand-white/[0.07]"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-cyan/8 blur-[145px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="testimonials-heading"
          eyebrow="VERIFIED CLIENT FEEDBACK"
          title={
            <>
              Backed by{" "}
              <span className="text-gradient-brand">
                {FIVERR_SUMMARY_STATS.totalReviews} Verified Client Reviews.
              </span>
            </>
          }
          description={`Authentic client testimonials for founder AR Rehman (${FIVERR_SUMMARY_STATS.handle})—featuring verified Fiverr client usernames, ratings, and project categories.`}
        />

        {/* Primary Verified Fiverr Profile Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-14 relative overflow-hidden rounded-3xl border border-brand-cyan/40 bg-gradient-to-br from-[#E8F1FE]/95 via-[#E8F1FE]/95 to-[#FFFFFF]/98 p-7 sm:p-10 shadow-[0_22px_60px_-15px_rgba(30,58,138,0.14),0_0_40px_-10px_rgba(56,189,248,0.22)] backdrop-blur-2xl"
        >
          {/* Top Highlight Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Side: Verified Rating & Credentials */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-cyan/10 px-3.5 py-1 text-xs font-semibold text-brand-cyan">
                <ShieldCheck className="h-4 w-4" />
                <span>
                  AR Rehman • Verified Founder Profile (
                  {FIVERR_SUMMARY_STATS.handle})
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white">
                {FIVERR_SUMMARY_STATS.overallRating} / 5.0 Rating Across{" "}
                {FIVERR_SUMMARY_STATS.totalReviews} Verified Fiverr Reviews
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-slate">
                Real, timestamped buyer reviews from clients across the United
                States, United Kingdom, Europe, Singapore, Australia, and
                more—covering database architecture, full-stack web apps, and
                custom software engineering.
              </p>

              {/* Verified Metric Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-brand-white/10 bg-brand-navy/75 px-3.5 py-2 text-xs font-semibold text-brand-white">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span>
                    {FIVERR_SUMMARY_STATS.overallRating} / 5 (
                    {FIVERR_SUMMARY_STATS.fiveStarCount} Five-Star)
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-brand-white/10 bg-brand-navy/75 px-3.5 py-2 text-xs font-semibold text-brand-white">
                  <Award className="h-4 w-4 text-brand-cyan" />
                  <span>Level 2 Seller</span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-brand-white/10 bg-brand-navy/75 px-3.5 py-2 text-xs font-semibold text-brand-white">
                  <MessageSquareCheck className="h-4 w-4 text-brand-blue" />
                  <span>
                    {FIVERR_SUMMARY_STATS.qualityRating} Quality •{" "}
                    {FIVERR_SUMMARY_STATS.communicationRating} Communication
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Direct Verification Card & External Link */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-brand-white/10 bg-[#FFFFFF]/90 p-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-brand-white/[0.08] pb-3.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                    Official Verification Link
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand-slate">
                    <span className="h-2 w-2 rounded-full bg-[#1dbf73]" />
                    fiverr.com/webdreamscape
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-brand-slate">
                  Inspect all {FIVERR_SUMMARY_STATS.totalReviews} project
                  ratings, buyer countries, delivery feedback, and historical
                  orders directly on Fiverr.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={FIVERR_SUMMARY_STATS.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-xl border border-brand-cyan/45 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] transition-all duration-300 hover:shadow-[0_0_35px_-4px_rgba(56,189,248,0.85)] hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                >
                  <span>
                    Read All {FIVERR_SUMMARY_STATS.totalReviews} Reviews on
                    Fiverr
                  </span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Single-Line Left-to-Right Moving Fiverr Client Review Reel */}
        <FiverrReviewsReel className="mt-8" />

        {/* Three Evaluation Pillar Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VERIFIED_FEEDBACK_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 sm:p-7 transition-all duration-300 backdrop-blur-xl hover:border-brand-blue/45 hover:bg-[#E8F1FE]/90"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-brand-white/[0.08] bg-brand-navy/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                      {pillar.badge}
                    </span>
                  </div>

                  <h4 className="mt-5 font-heading text-lg font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
                    {pillar.title}
                  </h4>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                    {pillar.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-brand-white/[0.07] pt-4">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-brand-white/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-white/[0.06]">
                  <a
                    href={FIVERR_SUMMARY_STATS.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-brand-white transition-colors"
                  >
                    <span>Verify on Fiverr Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
