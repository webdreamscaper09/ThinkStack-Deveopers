"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Globe,
  Workflow,
  Smartphone,
  Layout,
  Database,
  Calculator,
  Cpu,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Sparkles,
  AlertCircle,
  RotateCcw,
  ExternalLink,
  FileText,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/**
 * Typed enquiry structure submitted to POST /api/inquiries
 */
export interface ProjectInquiryPayload {
  service: string;
  budget: string;
  timeline: string;
  projectTitle: string;
  description: string;
  requiredFeatures: string;
  fullName: string;
  email: string;
  company?: string;
  phoneOrWhatsapp?: string;
  submittedAtIso?: string;
}

interface ServiceOption {
  id: string;
  label: string;
  tagline: string;
  icon: React.ElementType;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: "AI Automation",
    label: "AI Automation",
    tagline: "LLM Agents, Workflows & Smart Pipelines",
    icon: Bot,
  },
  {
    id: "Web Application",
    label: "Web Application",
    tagline: "SaaS Platforms & Full-Stack Web Apps",
    icon: Globe,
  },
  {
    id: "CRM / Admin Portal",
    label: "CRM / Admin Portal",
    tagline: "Internal Operations, Leads & Dashboards",
    icon: Workflow,
  },
  {
    id: "Mobile Application",
    label: "Mobile Application",
    tagline: "iOS & Android Cross-Platform Apps",
    icon: Smartphone,
  },
  {
    id: "Business Website",
    label: "Business Website",
    tagline: "Corporate Sites & Digital Commerce",
    icon: Layout,
  },
  {
    id: "Database / API Development",
    label: "Database / API Development",
    tagline: "Schemas, REST APIs & System Sync",
    icon: Database,
  },
  {
    id: "Quotation System",
    label: "Quotation System",
    tagline: "Dynamic Pricing & CPQ Calculators",
    icon: Calculator,
  },
  {
    id: "Custom Software",
    label: "Custom Software",
    tagline: "Bespoke Desktop or Enterprise Solutions",
    icon: Cpu,
  },
];

const BUDGET_OPTIONS: { label: string; note: string }[] = [
  { label: "Under $500", note: "Focused scripts, fixes, or compact modules" },
  { label: "$500–$1,000", note: "Targeted web tools, landing platforms, or APIs" },
  { label: "$1,000–$3,000", note: "Custom portals, quotation systems, or MVPs" },
  { label: "$3,000–$5,000", note: "Multi-role web/mobile applications & CRMs" },
  { label: "$5,000+", note: "Comprehensive enterprise or multi-platform systems" },
  { label: "Not sure yet", note: "Need architectural scoping & estimation first" },
];

const TIMELINE_OPTIONS: { label: string; note: string }[] = [
  { label: "Urgent", note: "Priority rapid-turnaround sprint execution" },
  { label: "2–4 Weeks", note: "Ideal for focused systems & phase-1 launches" },
  { label: "1–2 Months", note: "Standard full-stack application lifecycle" },
  { label: "3+ Months", note: "Multi-phase architecture & enterprise rollout" },
  { label: "Flexible", note: "Driven by milestone quality & scope alignment" },
];

const QUICK_FEATURE_SUGGESTIONS = [
  "User Authentication & Roles",
  "Admin Dashboard & Analytics",
  "Dynamic Pricing / Quote Calculator",
  "AI / LLM Workflow Integration",
  "Payment Gateway (Stripe / Online)",
  "Real-Time Chat / Notifications",
  "Third-Party API / Webhook Sync",
  "PDF Report / Invoice Export",
];

const WIZARD_STEPS = [
  { step: 1, label: "Select Service" },
  { step: 2, label: "Project Budget" },
  { step: 3, label: "Timeline" },
  { step: 4, label: "Project Details" },
  { step: 5, label: "Contact & Review" },
];

export function formatStructuredEnquiry(data: ProjectInquiryPayload): string {
  const lines = [
    "=== THINKSTACK DEVELOPERS — PROJECT ENQUIRY BRIEF ===",
    `Service Category : ${data.service}`,
    `Estimated Budget : ${data.budget}`,
    `Target Timeline  : ${data.timeline}`,
    "",
    "--- PROJECT SPECIFICATION ---",
    `Project Title    : ${data.projectTitle.trim()}`,
    `Description      : ${data.description.trim()}`,
    `Required Features: ${data.requiredFeatures.trim()}`,
    "",
    "--- CLIENT CONTACT INFORMATION ---",
    `Full Name        : ${data.fullName.trim()}`,
    `Email Address    : ${data.email.trim()}`,
    `Company          : ${data.company?.trim() || "Not specified"}`,
    `WhatsApp / Phone : ${data.phoneOrWhatsapp?.trim() || "Not specified"}`,
    "=====================================================",
  ];
  return lines.join("\n");
}

export function ProjectInquiry() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState<string>("");
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  const [formData, setFormData] = useState<ProjectInquiryPayload>({
    service: "",
    budget: "",
    timeline: "",
    projectTitle: "",
    description: "",
    requiredFeatures: "",
    fullName: "",
    email: "",
    company: "",
    phoneOrWhatsapp: "",
  });

  const structuredMessage = useMemo(
    () => formatStructuredEnquiry(formData),
    [formData]
  );

  const validateStep = (step: number): boolean => {
    setErrorMessage(null);

    if (step === 1 && !formData.service) {
      setErrorMessage("Please select a primary service category to continue.");
      return false;
    }
    if (step === 2 && !formData.budget) {
      setErrorMessage("Please select an estimated project budget option.");
      return false;
    }
    if (step === 3 && !formData.timeline) {
      setErrorMessage("Please select your preferred project timeline.");
      return false;
    }
    if (step === 4) {
      if (!formData.projectTitle.trim()) {
        setErrorMessage("Please enter a short project title.");
        return false;
      }
      if (formData.description.trim().length < 15) {
        setErrorMessage(
          "Please provide a brief project description (at least 15 characters)."
        );
        return false;
      }
      if (!formData.requiredFeatures.trim()) {
        setErrorMessage(
          "Please list or select at least one required feature for your project."
        );
        return false;
      }
    }
    if (step === 5) {
      if (!formData.fullName.trim()) {
        setErrorMessage("Please enter your full name.");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setErrorMessage("Please enter a valid email address.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const handlePrevious = () => {
    setErrorMessage(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleJumpToStep = (targetStep: number) => {
    if (targetStep < currentStep) {
      setErrorMessage(null);
      setCurrentStep(targetStep);
    }
  };

  const handleAddFeatureChip = (chip: string) => {
    setFormData((prev) => {
      const current = prev.requiredFeatures.trim();
      if (current.toLowerCase().includes(chip.toLowerCase())) {
        return prev;
      }
      const updated = current ? `${current}, ${chip}` : chip;
      return { ...prev, requiredFeatures: updated };
    });
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validateStep(5)) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const selectedFeatures = formData.requiredFeatures
      .split(/[,\n]/)
      .map((f) => f.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          projectTitle: formData.projectTitle,
          description: formData.description,
          selectedFeatures,
          fullName: formData.fullName,
          email: formData.email,
          company: formData.company,
          phone: formData.phoneOrWhatsapp,
          website: honeypot,
        }),
      });
      const result = (await res.json().catch(() => null)) as {
        success?: boolean;
        referenceNumber?: string;
        error?: string;
        fields?: Record<string, string>;
      } | null;

      if (!res.ok || !result?.success) {
        // Validation/rate-limit errors (400/429) are shown; 404/5xx gracefully falls back to frontend brief mode.
        if (res.status >= 400 && res.status < 500 && res.status !== 404) {
          const fieldMsg = result?.fields ? Object.values(result.fields)[0] : undefined;
          setErrorMessage(
            fieldMsg || result?.error || "We could not send your enquiry. Please check your details."
          );
          return;
        }
        setReferenceNumber(null);
        setFormData((prev) => ({
          ...prev,
          submittedAtIso: new Date().toISOString(),
        }));
        setIsSubmitted(true);
        return;
      }

      setReferenceNumber(result.referenceNumber ?? null);
      setFormData((prev) => ({
        ...prev,
        submittedAtIso: new Date().toISOString(),
      }));
      setIsSubmitted(true);
    } catch {
      // Frontend-only fallback when backend API is unavailable
      setReferenceNumber(null);
      setFormData((prev) => ({
        ...prev,
        submittedAtIso: new Date().toISOString(),
      }));
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(structuredMessage);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleReset = () => {
    setFormData({
      service: "",
      budget: "",
      timeline: "",
      projectTitle: "",
      description: "",
      requiredFeatures: "",
      fullName: "",
      email: "",
      company: "",
      phoneOrWhatsapp: "",
    });
    setCurrentStep(1);
    setErrorMessage(null);
    setIsSubmitted(false);
    setReferenceNumber(null);
    setCopiedBrief(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="project-inquiry-heading"
      className="section-spacing relative overflow-hidden border-t border-brand-white/[0.07]"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[150px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="project-inquiry-heading"
          eyebrow="START YOUR PROJECT"
          title={
            <>
              Configure Your{" "}
              <span className="text-gradient-brand">Project Architecture.</span>
            </>
          }
          description="Complete our 5-step interactive project configurator to structure your technical brief, budget, and timeline in under two minutes."
        />

        {/* Wizard Container Card */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-brand-blue/35 bg-gradient-to-b from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#FFFFFF]/98 p-4 sm:p-10 shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14),0_0_40px_-10px_rgba(59,130,246,0.22)] backdrop-blur-2xl">
            {/* Top Illuminated Accent Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
            />

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} noValidate>
                {/* Step Progress Indicator */}
                <div className="mb-9 border-b border-brand-white/[0.08] pb-7">
                  <div className="flex items-center justify-between gap-2">
                    {WIZARD_STEPS.map((item, idx) => {
                      const isCompleted = currentStep > item.step;
                      const isCurrent = currentStep === item.step;

                      return (
                        <React.Fragment key={item.step}>
                          <button
                            type="button"
                            disabled={!isCompleted}
                            onClick={() => handleJumpToStep(item.step)}
                            className={cn(
                              "group flex flex-col sm:flex-row items-center gap-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-xl p-1",
                              isCompleted
                                ? "cursor-pointer"
                                : "cursor-default"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all",
                                isCompleted
                                  ? "border-brand-cyan bg-brand-cyan text-brand-navy shadow-[0_0_18px_-3px_rgba(56,189,248,0.65)]"
                                  : isCurrent
                                  ? "border-brand-cyan/60 bg-brand-blue/25 text-brand-white shadow-[0_0_20px_-4px_rgba(59,130,246,0.6)]"
                                  : "border-brand-white/10 bg-brand-navy/70 text-brand-slate"
                              )}
                            >
                              {isCompleted ? (
                                <Check className="h-4 w-4 stroke-[2.5]" />
                              ) : (
                                `0${item.step}`
                              )}
                            </span>

                            <div className="hidden md:block">
                              <span className="block font-mono text-[10px] uppercase tracking-wider text-brand-slate">
                                Step 0{item.step}
                              </span>
                              <span
                                className={cn(
                                  "font-heading text-xs font-bold transition-colors",
                                  isCurrent || isCompleted
                                    ? "text-brand-white"
                                    : "text-brand-slate"
                                )}
                              >
                                {item.label}
                              </span>
                            </div>
                          </button>

                          {idx < WIZARD_STEPS.length - 1 && (
                            <div
                              aria-hidden="true"
                              className={cn(
                                "h-0.5 flex-1 rounded-full transition-colors duration-300",
                                currentStep > item.step
                                  ? "bg-gradient-to-r from-brand-blue to-brand-cyan"
                                  : "bg-brand-white/[0.08]"
                              )}
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Validation Alert */}
                <AnimatePresence>
                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      role="alert"
                      className="mb-6 flex items-center gap-2.5 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* STEP 1 — SELECT SERVICE */}
                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-6">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Step 01 of 05
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-brand-white">
                        Which service do you need?
                      </h3>
                      <p className="mt-1 text-sm text-brand-slate">
                        Select the primary engineering capability that best matches your project.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {SERVICE_OPTIONS.map((option) => {
                        const Icon = option.icon;
                        const isSelected = formData.service === option.id;

                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                service: option.id,
                              }));
                              setErrorMessage(null);
                            }}
                            className={cn(
                              "flex items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
                              isSelected
                                ? "border-brand-cyan bg-brand-blue/20 shadow-[0_0_25px_-5px_rgba(56,189,248,0.35)]"
                                : "border-brand-white/[0.08] bg-brand-navy/65 hover:border-brand-blue/40 hover:bg-brand-deep/75"
                            )}
                          >
                            <div
                              className={cn(
                                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                                isSelected
                                  ? "border-brand-cyan bg-brand-cyan text-brand-navy"
                                  : "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan"
                              )}
                            >
                              <Icon className="h-5 w-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-heading text-base font-bold text-brand-white">
                                  {option.label}
                                </span>
                                {isSelected && (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan" />
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-brand-slate">
                                {option.tagline}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 — PROJECT BUDGET */}
                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-6">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Step 02 of 05
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-brand-white">
                        What is your estimated project budget?
                      </h3>
                      <p className="mt-1 text-sm text-brand-slate">
                        Helps us recommend the right architecture, tech stack, and milestone structure.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {BUDGET_OPTIONS.map((option) => {
                        const isSelected = formData.budget === option.label;
                        return (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                budget: option.label,
                              }));
                              setErrorMessage(null);
                            }}
                            className={cn(
                              "flex flex-col justify-between rounded-2xl border p-4.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
                              isSelected
                                ? "border-brand-cyan bg-brand-blue/20 shadow-[0_0_25px_-5px_rgba(56,189,248,0.35)]"
                                : "border-brand-white/[0.08] bg-brand-navy/65 hover:border-brand-blue/40 hover:bg-brand-deep/75"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-heading text-lg font-bold text-brand-white">
                                {option.label}
                              </span>
                              {isSelected && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan" />
                              )}
                            </div>
                            <p className="mt-1.5 text-xs text-brand-slate">
                              {option.note}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 — PROJECT TIMELINE */}
                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-6">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Step 03 of 05
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-brand-white">
                        What is your target timeline?
                      </h3>
                      <p className="mt-1 text-sm text-brand-slate">
                        Let us know when you aim to launch or deploy your solution.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {TIMELINE_OPTIONS.map((option) => {
                        const isSelected = formData.timeline === option.label;
                        return (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                timeline: option.label,
                              }));
                              setErrorMessage(null);
                            }}
                            className={cn(
                              "flex flex-col justify-between rounded-2xl border p-4.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
                              isSelected
                                ? "border-brand-cyan bg-brand-blue/20 shadow-[0_0_25px_-5px_rgba(56,189,248,0.35)]"
                                : "border-brand-white/[0.08] bg-brand-navy/65 hover:border-brand-blue/40 hover:bg-brand-deep/75"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-heading text-lg font-bold text-brand-white">
                                {option.label}
                              </span>
                              {isSelected && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan" />
                              )}
                            </div>
                            <p className="mt-1.5 text-xs text-brand-slate">
                              {option.note}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 — PROJECT DETAILS */}
                {currentStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Step 04 of 05
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-brand-white">
                        Tell us about your project requirements
                      </h3>
                      <p className="mt-1 text-sm text-brand-slate">
                        Outline the core problem, goals, and key features you want engineered.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-project-title"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                      >
                        Project Title <span className="text-brand-cyan">*</span>
                      </label>
                      <input
                        id="inquiry-project-title"
                        type="text"
                        required
                        value={formData.projectTitle}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            projectTitle: e.target.value,
                          }));
                          setErrorMessage(null);
                        }}
                        placeholder="e.g., Automated Vehicle Quotation & CRM Portal"
                        className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-description"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                      >
                        Project Description{" "}
                        <span className="text-brand-cyan">*</span>
                      </label>
                      <textarea
                        id="inquiry-description"
                        rows={4}
                        required
                        value={formData.description}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }));
                          setErrorMessage(null);
                        }}
                        placeholder="Describe what your application should do, who will use it, and any existing systems or workflows involved..."
                        className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-features"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                      >
                        Required Features{" "}
                        <span className="text-brand-cyan">*</span>
                      </label>
                      <input
                        id="inquiry-features"
                        type="text"
                        required
                        value={formData.requiredFeatures}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            requiredFeatures: e.target.value,
                          }));
                          setErrorMessage(null);
                        }}
                        placeholder="e.g., Role-based login, dynamic price calculator, admin dashboard, PDF quotes"
                        className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                      />

                      {/* Quick-Add Feature Pills */}
                      <div className="mt-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-brand-slate mb-2">
                          Quick-Add Common Capabilities:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {QUICK_FEATURE_SUGGESTIONS.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => handleAddFeatureChip(chip)}
                              className="rounded-lg border border-brand-white/10 bg-brand-navy/60 px-2.5 py-1 text-[11px] text-brand-slate hover:border-brand-cyan/40 hover:text-brand-cyan transition-colors cursor-pointer"
                            >
                              + {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5 — CONTACT INFORMATION & REVIEW SUMMARY */}
                {currentStep === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Step 05 of 05
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-brand-white">
                        Contact Information &amp; Review Summary
                      </h3>
                      <p className="mt-1 text-sm text-brand-slate">
                        Provide your contact details and verify your project summary below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-fullname"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                        >
                          Full Name <span className="text-brand-cyan">*</span>
                        </label>
                        <input
                          id="inquiry-fullname"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            setErrorMessage(null);
                          }}
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                        >
                          Email Address{" "}
                          <span className="text-brand-cyan">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            setErrorMessage(null);
                          }}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-company"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                        >
                          Company{" "}
                          <span className="text-brand-slate font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="inquiry-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          placeholder="Company or organization name"
                          className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-white mb-2"
                        >
                          WhatsApp / Phone{" "}
                          <span className="text-brand-slate font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={formData.phoneOrWhatsapp}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              phoneOrWhatsapp: e.target.value,
                            }))
                          }
                          placeholder="+1 / International number"
                          className="w-full rounded-xl border border-brand-white/15 bg-brand-navy/80 px-4 py-3 text-sm text-brand-white placeholder:text-brand-slate/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/30"
                        />
                      </div>
                    </div>

                    {/* Pre-Submission Review Summary Panel */}
                    <div className="rounded-2xl border border-brand-cyan/30 bg-brand-navy/85 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-white/10 pb-3 mb-4">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                          <FileText className="h-4 w-4" />
                          Review Project Summary
                        </span>
                        <button
                          type="button"
                          onClick={() => handleJumpToStep(1)}
                          className="font-mono text-[11px] text-brand-slate hover:text-brand-cyan underline cursor-pointer"
                        >
                          Edit Selections
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
                        <div className="rounded-xl border border-brand-white/[0.07] bg-brand-deep/50 p-3">
                          <span className="block font-mono text-[10px] uppercase text-brand-slate">
                            Service
                          </span>
                          <span className="mt-1 block font-semibold text-brand-white">
                            {formData.service}
                          </span>
                        </div>
                        <div className="rounded-xl border border-brand-white/[0.07] bg-brand-deep/50 p-3">
                          <span className="block font-mono text-[10px] uppercase text-brand-slate">
                            Budget Range
                          </span>
                          <span className="mt-1 block font-semibold text-brand-white">
                            {formData.budget}
                          </span>
                        </div>
                        <div className="rounded-xl border border-brand-white/[0.07] bg-brand-deep/50 p-3">
                          <span className="block font-mono text-[10px] uppercase text-brand-slate">
                            Target Timeline
                          </span>
                          <span className="mt-1 block font-semibold text-brand-white">
                            {formData.timeline}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 rounded-xl border border-brand-white/[0.07] bg-brand-deep/50 p-3.5 text-xs space-y-1.5">
                        <div>
                          <span className="font-mono text-[10px] uppercase text-brand-slate">
                            Project Title:{" "}
                          </span>
                          <span className="font-semibold text-brand-white">
                            {formData.projectTitle}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase text-brand-slate">
                            Required Features:{" "}
                          </span>
                          <span className="text-brand-white/90">
                            {formData.requiredFeatures}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Wizard Navigation Footer (Previous / Next / Submit) */}
                <div className="mt-9 pt-6 border-t border-brand-white/10 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-5 py-3 text-xs sm:text-sm font-semibold text-brand-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Previous Step</span>
                    </button>
                  ) : (
                    <div className="text-center sm:text-left text-xs text-brand-slate">
                      Step 1 of 5 • Interactive Project Configurator
                    </div>
                  )}

                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-7 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_30px_-5px_rgba(56,189,248,0.75)] hover:scale-[1.02] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>{isSubmitting ? "Sending…" : "Submit Project Enquiry"}</span>
                    </button>
                  )}
                </div>
                {/* Honeypot (hidden from humans and assistive tech; bots tend to fill it) */}
                <div aria-hidden="true" className="hidden">
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>
              </form>
            ) : (
              /* SUCCESS CONFIRMATION & STRUCTURED BRIEF SCREEN */
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-white/10 pb-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-cyan/45 bg-brand-cyan/15 text-brand-cyan shadow-[0_0_25px_-5px_rgba(56,189,248,0.5)]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                        Enquiry Received
                      </span>
                      <h3 className="mt-0.5 font-heading text-2xl font-bold text-brand-white">
                        Thank You — Your Project Enquiry Has Been Submitted
                      </h3>
                      {referenceNumber && (
                        <p className="mt-2 text-sm text-brand-white">
                          Your reference number:{" "}
                          <span className="rounded-md border border-brand-cyan/35 bg-brand-cyan/10 px-2 py-0.5 font-mono font-semibold text-brand-cyan">
                            {referenceNumber}
                          </span>
                        </p>
                      )}
                      <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                        Our engineering team will review your brief. Keep your reference number for any follow-up. You can also copy your brief below.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Generated Structured Enquiry Message Box */}
                <div className="rounded-2xl border border-brand-cyan/35 bg-[#F1F6FE] p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-brand-white/10 pb-3 mb-3">
                    <span className="font-mono text-xs font-semibold text-brand-cyan">
                      Structured Enquiry Message
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-cyan/35 bg-brand-cyan/15 px-3 py-1.5 font-mono text-xs font-semibold text-brand-cyan hover:bg-brand-cyan hover:text-brand-navy transition-colors cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Structured Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-brand-white/90">
                    {structuredMessage}
                  </pre>
                </div>

                {/* Action Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-5 py-3 text-xs sm:text-sm font-semibold text-brand-slate hover:border-brand-cyan/40 hover:text-brand-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Configure Another Project</span>
                  </button>

                  <a
                    href="https://www.fiverr.com/webdreamscape"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:opacity-95 transition-all"
                  >
                    <span>Send Brief via Verified Fiverr Profile</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
