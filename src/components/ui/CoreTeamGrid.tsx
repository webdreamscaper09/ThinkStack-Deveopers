"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, Users } from "lucide-react";
import { CORE_TEAM_MEMBERS } from "@/data/team";
import { DeveloperPortrait } from "@/components/ui/DeveloperPortrait";

export function CoreTeamGrid() {
  return (
    <div className="mt-8 border-t border-brand-white/[0.08] pt-8">
      {/* Sub-header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-blue/30 bg-brand-blue/10 text-brand-blue">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-heading text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-brand-cyan">
              Core Engineering Team
            </h3>
            <p className="text-xs text-brand-slate">
              Dedicated full-stack developers collaborating directly on client builds.
            </p>
          </div>
        </div>
      </div>

      {/* Developers Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {CORE_TEAM_MEMBERS.map((member, idx) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.08,
              ease: "easeOut",
            }}
            className="group relative flex flex-col sm:flex-row items-center gap-5 sm:gap-6 overflow-hidden rounded-2xl border border-brand-white/[0.09] bg-[#FFFFFF]/90 p-4 sm:p-6 shadow-[0_10px_32px_-16px_rgba(30,58,138,0.14)] backdrop-blur-xl transition-all duration-300 hover:border-brand-cyan/45 hover:bg-[#FFFFFF]"
          >
            {/* Subtle Top Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-brand-blue/55 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
            />

            {/* Animated Circular Portrait */}
            <div className="shrink-0 py-1">
              <DeveloperPortrait
                size="sm"
                showFiverrCta={false}
                imageSrc={member.imageSrc}
                alt={`${member.name} — ${member.role} at ThinkStack Developers`}
                topBadgeText="Verified Dev"
                showTopStar={false}
                bottomBadgeText={member.role}
              />
            </div>

            {/* Developer Info & Direct Fiverr Profile CTA */}
            <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                <ShieldCheck className="h-3 w-3" />
                <span>{member.specialty}</span>
              </span>

              <h4 className="mt-2.5 font-heading text-xl font-bold text-brand-white">
                {member.name}
              </h4>

              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-brand-slate">
                {member.summary}
              </p>

              {/* Skill Tags */}
              <div className="mt-3.5 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-brand-white/[0.08] bg-[#E8F1FE]/80 px-2.5 py-0.5 text-[11px] font-medium text-brand-blue"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Direct Fiverr Profile Link */}
              <div className="mt-4 w-full sm:w-auto">
                <a
                  href={member.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-brand-blue/30 bg-white px-4 py-2 text-xs font-semibold text-brand-white shadow-xs transition-all hover:border-brand-cyan hover:text-brand-blue hover:shadow-sm"
                >
                  <span>View Fiverr Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 text-brand-cyan" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
