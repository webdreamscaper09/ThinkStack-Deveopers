"use client";

import React, { useState } from "react";
import { ArrowUpRight, Globe, Pause, Play, Quote, Star } from "lucide-react";
import {
  ALL_FEATURED_FIVERR_REVIEWS,
  FIVERR_SUMMARY_STATS,
  type FiverrReview,
} from "@/data/fiverrReviews";
import { cn } from "@/lib/utils";

function ReviewCard({ review }: { review: FiverrReview }) {
  const initial = review.clientName.charAt(0).toUpperCase();

  return (
    <article className="group/card relative flex w-[265px] sm:w-[355px] shrink-0 flex-col justify-between rounded-2xl border border-brand-white/[0.09] bg-[#FFFFFF]/95 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-cyan/50 hover:shadow-[0_14px_30px_-12px_rgba(37,99,235,0.2)]">
      {/* Subtle Top Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-brand-cyan/45 to-transparent opacity-60 transition-opacity group-hover/card:opacity-100"
      />

      {/* Top Client Header + Rating */}
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-cyan/35 bg-gradient-to-br from-brand-blue/15 to-brand-cyan/20 font-heading text-xs font-bold text-brand-blue">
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
                  className="h-2.5 w-2.5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="font-mono text-[10px] font-bold text-amber-700">
              {review.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Client Quote */}
        <div className="mt-3 relative">
          <Quote
            aria-hidden="true"
            className="mb-1 h-3.5 w-3.5 text-brand-cyan/45"
          />
          <p className="line-clamp-3 text-xs sm:text-[13px] leading-relaxed text-brand-white/90">
            {review.quote}
          </p>
        </div>
      </div>

      {/* Bottom Order Meta + Link */}
      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-brand-white/[0.07] pt-2.5">
        <span className="truncate rounded-full border border-brand-blue/20 bg-[#E8F1FE] px-2.5 py-0.5 text-[10px] font-semibold text-brand-blue">
          {review.service}
        </span>

        <a
          href={review.gigUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold text-brand-slate transition-colors hover:text-brand-cyan"
        >
          <span>{review.duration}</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </article>
  );
}

interface FiverrReviewsReelProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function FiverrReviewsReel({
  title = "AR Rehman — Verified Fiverr Client Reviews",
  subtitle = `${FIVERR_SUMMARY_STATS.overallRating}★ (${FIVERR_SUMMARY_STATS.totalReviews} Reviews) • Hover to Pause`,
  className,
}: FiverrReviewsReelProps) {
  const [isReelPaused, setIsReelPaused] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-brand-cyan/30 bg-gradient-to-b from-[#FFFFFF]/90 to-[#E8F1FE]/70 py-4 sm:py-5 shadow-[0_14px_38px_-16px_rgba(30,58,138,0.12)] backdrop-blur-xl",
        className
      )}
    >
      {/* Reel Window Header Bar */}
      <div className="px-4 sm:px-6 pb-3.5 mb-2 flex flex-wrap items-center justify-between gap-3 border-b border-brand-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1dbf73] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1dbf73]" />
          </span>
          <span className="font-heading text-xs sm:text-sm font-bold text-brand-white">
            {title}
          </span>
          <span className="hidden md:inline-flex rounded-full border border-brand-white/[0.09] bg-brand-navy px-2.5 py-0.5 font-mono text-[10px] font-medium text-brand-slate">
            {subtitle}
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

      {/* Single-Line Left-to-Right Train Track */}
      <div className="group/reel relative py-1.5">
        {/* Soft Left & Right Window Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-20 bg-gradient-to-r from-[#F4F7FD] via-[#F4F7FD]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-20 bg-gradient-to-l from-[#F4F7FD] via-[#F4F7FD]/80 to-transparent"
        />

        <div className="overflow-hidden py-1">
          <div
            className={cn(
              "flex w-max animate-marquee-ltr-single group-hover/reel:[animation-play-state:paused]",
              isReelPaused && "[animation-play-state:paused]"
            )}
          >
            {/* First Seamless Set */}
            <div className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
              {ALL_FEATURED_FIVERR_REVIEWS.map((review) => (
                <ReviewCard key={`a-${review.id}`} review={review} />
              ))}
            </div>

            {/* Duplicate Set for Seamless Left-to-Right Loop */}
            <div
              aria-hidden="true"
              className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5"
            >
              {ALL_FEATURED_FIVERR_REVIEWS.map((review) => (
                <ReviewCard key={`b-${review.id}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
