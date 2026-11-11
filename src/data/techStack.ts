export type TechCategoryId =
  | "all"
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "cloud"
  | "ai";

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface TechItem {
  id: string;
  name: string;
  monogram: string;
  category: Exclude<TechCategoryId, "all">;
  categoryLabel: string;
  role: string;
  accent: "cyan" | "blue";
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "all",
    label: "All Technologies",
    shortLabel: "All",
    description: "Complete full-stack, mobile, database, cloud, and AI engineering stack.",
  },
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    description: "Modern reactive interfaces, server-rendered web apps, and design systems.",
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    description: "High-throughput application servers, enterprise frameworks, and APIs.",
  },
  {
    id: "mobile",
    label: "Mobile",
    shortLabel: "Mobile",
    description: "Cross-platform and native-grade iOS and Android application frameworks.",
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "Database",
    description: "Relational SQL engines, document stores, and real-time cloud databases.",
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    shortLabel: "Cloud & Infra",
    description: "Containerization, edge networks, and scalable cloud hosting infrastructure.",
  },
  {
    id: "ai",
    label: "AI & Automation",
    shortLabel: "AI & Automation",
    description: "Intelligent workflows, LLM orchestration, and automated system pipelines.",
  },
];

export const TECH_STACK_DATA: TechItem[] = [
  // FRONTEND: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS
  {
    id: "frontend-react",
    name: "React",
    monogram: "Re",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Component UI Architecture",
    accent: "cyan",
  },
  {
    id: "frontend-nextjs",
    name: "Next.js",
    monogram: "Nx",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "App Router & SSR Framework",
    accent: "blue",
  },
  {
    id: "frontend-typescript",
    name: "TypeScript",
    monogram: "TS",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Type-Safe Engineering",
    accent: "cyan",
  },
  {
    id: "frontend-javascript",
    name: "JavaScript",
    monogram: "JS",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Core Web Runtime (ESNext)",
    accent: "blue",
  },
  {
    id: "frontend-html",
    name: "HTML",
    monogram: "H5",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Semantic Document Structure",
    accent: "cyan",
  },
  {
    id: "frontend-css",
    name: "CSS",
    monogram: "C3",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Modern Layout & Animations",
    accent: "blue",
  },
  {
    id: "frontend-tailwind",
    name: "Tailwind CSS",
    monogram: "Tw",
    category: "frontend",
    categoryLabel: "Frontend",
    role: "Utility-First Design System",
    accent: "cyan",
  },

  // BACKEND: Node.js, Express.js, PHP, .NET, ASP.NET
  {
    id: "backend-nodejs",
    name: "Node.js",
    monogram: "Nd",
    category: "backend",
    categoryLabel: "Backend",
    role: "Event-Driven Server Runtime",
    accent: "blue",
  },
  {
    id: "backend-expressjs",
    name: "Express.js",
    monogram: "Ex",
    category: "backend",
    categoryLabel: "Backend",
    role: "REST API & Middleware Layer",
    accent: "cyan",
  },
  {
    id: "backend-php",
    name: "PHP",
    monogram: "Ph",
    category: "backend",
    categoryLabel: "Backend",
    role: "Server-Side Web Scripting",
    accent: "blue",
  },
  {
    id: "backend-dotnet",
    name: ".NET",
    monogram: ".N",
    category: "backend",
    categoryLabel: "Backend",
    role: "Enterprise Application Platform",
    accent: "cyan",
  },
  {
    id: "backend-aspnet",
    name: "ASP.NET",
    monogram: "AS",
    category: "backend",
    categoryLabel: "Backend",
    role: "High-Performance Web APIs",
    accent: "blue",
  },

  // MOBILE: React Native, Expo, Flutter, Dart
  {
    id: "mobile-react-native",
    name: "React Native",
    monogram: "RN",
    category: "mobile",
    categoryLabel: "Mobile",
    role: "Cross-Platform Native Apps",
    accent: "cyan",
  },
  {
    id: "mobile-expo",
    name: "Expo",
    monogram: "Ex",
    category: "mobile",
    categoryLabel: "Mobile",
    role: "Universal Mobile Toolchain",
    accent: "blue",
  },
  {
    id: "mobile-flutter",
    name: "Flutter",
    monogram: "Fl",
    category: "mobile",
    categoryLabel: "Mobile",
    role: "Multi-Platform Native UI",
    accent: "cyan",
  },
  {
    id: "mobile-dart",
    name: "Dart",
    monogram: "Dt",
    category: "mobile",
    categoryLabel: "Mobile",
    role: "Client-Optimized Language",
    accent: "blue",
  },

  // DATABASE: PostgreSQL, MySQL, SQL Server, MongoDB, Firebase, Supabase
  {
    id: "db-postgresql",
    name: "PostgreSQL",
    monogram: "Pg",
    category: "database",
    categoryLabel: "Database",
    role: "Enterprise Relational SQL",
    accent: "cyan",
  },
  {
    id: "db-mysql",
    name: "MySQL",
    monogram: "My",
    category: "database",
    categoryLabel: "Database",
    role: "Relational Database Management",
    accent: "blue",
  },
  {
    id: "db-sql-server",
    name: "SQL Server",
    monogram: "MS",
    category: "database",
    categoryLabel: "Database",
    role: "Transactional Enterprise Data",
    accent: "cyan",
  },
  {
    id: "db-mongodb",
    name: "MongoDB",
    monogram: "Mg",
    category: "database",
    categoryLabel: "Database",
    role: "Distributed Document NoSQL",
    accent: "blue",
  },
  {
    id: "db-firebase",
    name: "Firebase",
    monogram: "Fb",
    category: "database",
    categoryLabel: "Database",
    role: "Firestore & Real-Time Sync",
    accent: "cyan",
  },
  {
    id: "db-supabase",
    name: "Supabase",
    monogram: "Sb",
    category: "database",
    categoryLabel: "Database",
    role: "Postgres Backend & Auth Suite",
    accent: "blue",
  },

  // CLOUD & INFRASTRUCTURE: AWS, Docker, Cloudflare, Firebase
  {
    id: "cloud-aws",
    name: "AWS",
    monogram: "AW",
    category: "cloud",
    categoryLabel: "Cloud & Infrastructure",
    role: "Scalable Cloud Compute & Storage",
    accent: "cyan",
  },
  {
    id: "cloud-docker",
    name: "Docker",
    monogram: "Dk",
    category: "cloud",
    categoryLabel: "Cloud & Infrastructure",
    role: "Containerized App Environments",
    accent: "blue",
  },
  {
    id: "cloud-cloudflare",
    name: "Cloudflare",
    monogram: "Cf",
    category: "cloud",
    categoryLabel: "Cloud & Infrastructure",
    role: "Global Edge Network & Security",
    accent: "cyan",
  },
  {
    id: "cloud-firebase",
    name: "Firebase",
    monogram: "Fb",
    category: "cloud",
    categoryLabel: "Cloud & Infrastructure",
    role: "Cloud Functions, Hosting & FCM",
    accent: "blue",
  },

  // AI & AUTOMATION: AI integrations, workflow automation, API integrations, intelligent business systems
  {
    id: "ai-integrations",
    name: "AI Integrations",
    monogram: "AI",
    category: "ai",
    categoryLabel: "AI & Automation",
    role: "LLM, RAG & Intelligent Assistants",
    accent: "cyan",
  },
  {
    id: "ai-workflow-automation",
    name: "Workflow Automation",
    monogram: "Wf",
    category: "ai",
    categoryLabel: "AI & Automation",
    role: "Autonomous Multi-Step Pipelines",
    accent: "blue",
  },
  {
    id: "ai-api-integrations",
    name: "API Integrations",
    monogram: "AP",
    category: "ai",
    categoryLabel: "AI & Automation",
    role: "Webhooks & Third-Party Sync",
    accent: "cyan",
  },
  {
    id: "ai-intelligent-systems",
    name: "Intelligent Business Systems",
    monogram: "IB",
    category: "ai",
    categoryLabel: "AI & Automation",
    role: "Decision Engines & Rule Logic",
    accent: "blue",
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  phaseTag: string;
  description: string;
  deliverables: string[];
  iconName:
    | "compass"
    | "network"
    | "pen-tool"
    | "code-2"
    | "shield-check"
    | "rocket";
  accent: "cyan" | "blue";
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Discovery & Requirements",
    phaseTag: "ALIGNMENT & SCOPE",
    description:
      "We analyze your operational workflows, business objectives, target users, and technical constraints to establish a crystal-clear project specification.",
    deliverables: [
      "Requirements Specification",
      "Workflow Audit",
      "Milestone Roadmap",
    ],
    iconName: "compass",
    accent: "cyan",
  },
  {
    number: "02",
    title: "Planning & Architecture",
    phaseTag: "SYSTEM BLUEPRINT",
    description:
      "We design the database schema, API contracts, security model, and technology stack architecture to ensure long-term scalability and maintainability.",
    deliverables: [
      "Database Schema Design",
      "API & System Architecture",
      "Tech Stack Selection",
    ],
    iconName: "network",
    accent: "blue",
  },
  {
    number: "03",
    title: "UI/UX Design",
    phaseTag: "INTERFACE ENGINEERING",
    description:
      "We craft intuitive user flows, responsive layouts, and high-clarity interfaces tailored to both customer-facing portals and internal operator dashboards.",
    deliverables: [
      "Interactive User Flows",
      "Component Design System",
      "Responsive Wireframes",
    ],
    iconName: "pen-tool",
    accent: "cyan",
  },
  {
    number: "04",
    title: "Development & Integration",
    phaseTag: "FULL-STACK EXECUTION",
    description:
      "Our engineers build clean, modular frontend and backend codebases while integrating third-party APIs, payment gateways, and intelligent automation pipelines.",
    deliverables: [
      "Clean Type-Safe Codebase",
      "API & Webhook Integrations",
      "Iterative Staging Previews",
    ],
    iconName: "code-2",
    accent: "blue",
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    phaseTag: "VERIFICATION & SECURITY",
    description:
      "Every module undergoes end-to-end functional testing, edge-case validation, performance profiling, and multi-device responsiveness checks before release.",
    deliverables: [
      "End-to-End Functional QA",
      "Cross-Device Verification",
      "Performance & Security Audit",
    ],
    iconName: "shield-check",
    accent: "cyan",
  },
  {
    number: "06",
    title: "Deployment & Ongoing Support",
    phaseTag: "LAUNCH & EVOLUTION",
    description:
      "We execute zero-friction production deployment, configure cloud infrastructure, and provide ongoing technical support and feature enhancements as you grow.",
    deliverables: [
      "Production Cloud Deployment",
      "Documentation & Handover",
      "Ongoing Technical Support",
    ],
    iconName: "rocket",
    accent: "blue",
  },
];
