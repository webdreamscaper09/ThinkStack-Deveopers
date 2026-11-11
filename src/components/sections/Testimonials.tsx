"use client";

import React, { useState } from "react";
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
  Globe,
  Pause,
  Play,
  Quote,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  FIVERR_REVIEWS_TRACK_ONE,
  FIVERR_REVIEWS_TRACK_TWO,
  FIVERR_SUMMARY_STATS,
  type FiverrReview,
} from "@/data/fiverrReviews";
import { cn } from "@/lib/utils";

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
      "Evaluated across custom web platforms, database systems, and full-stack applications built by our founder for international buyers on Fiverr.",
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

function ReviewCard({ review }: { review: FiverrReview }) {
  const initial = review.clientName.charAt(0).toUpperCase();

  return (
    <article className="group/card relative flex w-[315px] sm:w-[375px] shrink-0 flex-col justify-between rounded-2xl border border-brand-white/[0.09] bg-[#FFFFFF]/95 p-5 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-cyan/50 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.2)]">
      {/* Subtle Top Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-brand-cyan/45 to-transparent opacity-60 transition-opacity group-hover/card:opacity-100"
      />

      {/* Top Client Header + Rating */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-cyan/35 bg-gradient-to-br from-brand-blue/15 to-brand-cyan/20 font-heading text-sm font-bold text-brand-blue">
              {initial}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="truncate font-heading text-sm font-bold text-brand-white">
                  {review.clientName}
                </h4>
                <span
                  title="Verified Fiverr Review"
                  className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#1dbf73]"
                />
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-brand-slate">
                <Globe className="h-3 w-3 shrink-0 text-brand-cyan" />
                <span className="truncate">{review.country}</span>
                <span aria-hidden="true">•</span>
                <span className="shrink-0 text-brand-muted">
                  {review.dateLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-full border border-amber-400/35 bg-amber-50 px-2 py-0.5">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="h-3 w-3 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="font-mono text-[11px] font-bold text-amber-700">
              {review.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Client Quote */}
        <div className="mt-3.5 relative">
          <Quote
            aria-hidden="true"
            className="mb-1 h-4 w-4 text-brand-cyan/45"
          />
          <p className="line-clamp-4 text-xs sm:text-[13px] leading-relaxed text-brand-white/90">
            {review.quote}
          </p>
        </div>
      </div>

      {/* Bottom Order Meta + Link */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-brand-white/[0.07] pt-3">
        <span className="truncate rounded-full border border-brand-blue/20 bg-[#E8F1FE] px-2.5 py-0.5 text-[10px] font-semibold text-brand-blue">
          {review.service}
        </span>

        <a
          href={review.gigUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold text-brand-slate transition-colors hover:text-brand-cyan"
        >
          <span>{review.duration} delivery</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </article>
  );
}

function MarqueeTrack({
  reviews,
  speedClass,
  isPaused,
  ariaHiddenCopy = false,
}: {
  reviews: FiverrReview[];
  speedClass: "animate-marquee-ltr" | "animate-marquee-ltr-slow";
  isPaused: boolean;
  ariaHiddenCopy?: boolean;
}) {
  return (
    <div className="overflow-hidden py-1.5">
      <div
        className={cn(
          "flex w-max group-hover/reel:[animation-play-state:paused]",
          speedClass,
          isPaused && "[animation-play-state:paused]"
        )}
      >
        {/* First Seamless Set */}
        <div className="flex shrink-0 gap-5 pr-5">
          {reviews.map((review) => (
            <ReviewCard key={`a-${review.id}`} review={review} />
          ))}
        </div>

        {/* Duplicate Set for Seamless Left-to-Right Loop */}
        <div
          aria-hidden={ariaHiddenCopy}
          className="flex shrink-0 gap-5 pr-5"
        >
          {reviews.map((review) => (
            <ReviewCard key={`b-${review.id}`} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [isReelPaused, setIsReelPaused] = useState(false);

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
          description={`Authentic client testimonials from international buyers on Fiverr (${FIVERR_SUMMARY_STATS.handle})—featuring verified client usernames, ratings, and project categories.`}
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
                  Publicly Verifiable Founder Profile •{" "}
                  {FIVERR_SUMMARY_STATS.handle}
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
                  <span>Read All {FIVERR_SUMMARY_STATS.totalReviews} Reviews on Fiverr</span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Left-to-Right Sliding Fiverr Review Train Reel Window */}
        <div className="mt-8 relative rounded-3xl border border-brand-cyan/30 bg-gradient-to-b from-[#FFFFFF]/85 to-[#E8F1FE]/65 py-6 shadow-[0_18px_48px_-18px_rgba(30,58,138,0.12)] backdrop-blur-xl overflow-hidden">
          {/* Reel Window Header Bar */}
          <div className="px-5 sm:px-7 pb-4 mb-2 flex flex-wrap items-center justify-between gap-3 border-b border-brand-white/[0.07]">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1dbf73] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1dbf73]" />
              </span>
              <span className="font-heading text-xs sm:text-sm font-bold text-brand-white">
                Verified Fiverr Client Review Reel
              </span>
              <span className="hidden sm:inline-flex rounded-full border border-brand-white/[0.09] bg-brand-navy px-2.5 py-0.5 font-mono text-[10px] font-medium text-brand-slate">
                Showing 24 Featured Client Reviews • Hover to Pause
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsReelPaused((prev) => !prev)}
              aria-label={isReelPaused ? "Play review reel" : "Pause review reel"}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-white/15 bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-brand-white shadow-xs transition-colors hover:border-brand-cyan/50 hover:text-brand-cyan cursor-pointer"
            >
              {isReelPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Resume Reel</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Reel</span>
                </>
              )}
            </button>
          </div>

          {/* Left-to-Right Train Tracks Container */}
          <div className="group/reel relative space-y-4 py-2">
            {/* Soft Left & Right Window Edge Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F4F7FD] via-[#F4F7FD]/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F4F7FD] via-[#F4F7FD]/80 to-transparent"
            />

            {/* Track 1: Smooth Left-to-Right Train */}
            <MarqueeTrack
              reviews={FIVERR_REVIEWS_TRACK_ONE}
              speedClass="animate-marquee-ltr"
              isPaused={isReelPaused}
              ariaHiddenCopy
            />

            {/* Track 2: Staggered Left-to-Right Train */}
            <MarqueeTrack
              reviews={FIVERR_REVIEWS_TRACK_TWO}
              speedClass="animate-marquee-ltr-slow"
              isPaused={isReelPaused}
              ariaHiddenCopy
            />
          </div>
        </div>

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
