export interface FounderTrustMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  sourceBadge: string;
  iconName: "calendar" | "award" | "star" | "message-square-check";
  accent: "cyan" | "blue";
}

/**
 * Verified Founder Freelance Track Record (Fiverr & Independent Engineering).
 * Explicitly attributed to the founder's individual freelance history.
 */
export const FOUNDER_TRUST_METRICS: FounderTrustMetric[] = [
  {
    id: "experience",
    value: "5+ Years",
    label: "5+ Years Development Experience",
    sublabel: "Hands-on full-stack software engineering & architecture",
    sourceBadge: "Founder Experience",
    iconName: "calendar",
    accent: "blue",
  },
  {
    id: "seller-level",
    value: "Level 2",
    label: "Level 2 Fiverr Seller",
    sublabel: "Proven consistency, on-time delivery & technical quality",
    sourceBadge: "Verified Fiverr Status",
    iconName: "award",
    accent: "cyan",
  },
  {
    id: "rating",
    value: "4.9 / 5",
    label: "4.9/5 Fiverr Rating",
    sublabel: "Maintained across complex custom software engagements",
    sourceBadge: "Verified Fiverr Rating",
    iconName: "star",
    accent: "blue",
  },
  {
    id: "reviews",
    value: "81 Reviews",
    label: "81 Fiverr Reviews",
    sublabel: "78 five-star ratings from international software buyers",
    sourceBadge: "Verified Fiverr Profile",
    iconName: "message-square-check",
    accent: "cyan",
  },
];

export interface DifferentiatorItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  architectureSpec: string;
  iconName:
    | "code-2"
    | "layers"
    | "target"
    | "cpu"
    | "messages-square"
    | "shield-check";
  accent: "cyan" | "blue";
}

export const WHY_THINKSTACK_DATA: DifferentiatorItem[] = [
  {
    id: "custom-built-engineering",
    index: "01",
    title: "Custom-Built Engineering",
    subtitle: "Zero Bloated Templates",
    description:
      "Every system is engineered from the ground up around your exact operational logic, user journeys, and security requirements—never forced into rigid, cookie-cutter themes.",
    architectureSpec: "100% Bespoke Codebase & Domain Modeling",
    iconName: "code-2",
    accent: "cyan",
  },
  {
    id: "scalable-architecture",
    index: "02",
    title: "Scalable Architecture",
    subtitle: "Engineered for Future Load",
    description:
      "We design modular codebases, optimized database schemas, and clean API boundaries so your application handles growing users, data volume, and new features effortlessly.",
    architectureSpec: "Modular Services & High-Throughput Schemas",
    iconName: "layers",
    accent: "blue",
  },
  {
    id: "business-first-approach",
    index: "03",
    title: "Business-First Approach",
    subtitle: "ROI & Operational Impact",
    description:
      "We don't write code in a vacuum. Every technical decision is mapped directly to measurable business outcomes: saving staff hours, accelerating sales quotes, or increasing conversions.",
    architectureSpec: "Aligned with Commercial & Operational KPIs",
    iconName: "target",
    accent: "cyan",
  },
  {
    id: "modern-technology-stack",
    index: "04",
    title: "Modern Technology Stack",
    subtitle: "Production-Proven Frameworks",
    description:
      "We leverage industry-leading tools—Next.js, TypeScript, React, Python, PostgreSQL, and modern AI SDKs—delivering fast load times, strict type safety, and long-term maintainability.",
    architectureSpec: "Next.js • TypeScript • Python • Cloud Native",
    iconName: "cpu",
    accent: "blue",
  },
  {
    id: "transparent-communication",
    index: "05",
    title: "Transparent Communication",
    subtitle: "Direct Engineer Collaboration",
    description:
      "Experience clear milestone roadmaps, interactive staging previews, and direct communication with the engineers building your product—with zero agency black boxes.",
    architectureSpec: "Milestone Demos & Direct Technical Updates",
    iconName: "messages-square",
    accent: "cyan",
  },
  {
    id: "long-term-technical-support",
    index: "06",
    title: "Long-Term Technical Support",
    subtitle: "Post-Launch Partnership",
    description:
      "Software is a living asset. Beyond deployment, we provide structured maintenance, performance monitoring, security updates, and continuous feature evolution as you grow.",
    architectureSpec: "Proactive Maintenance & Iterative Scaling",
    iconName: "shield-check",
    accent: "blue",
  },
];
