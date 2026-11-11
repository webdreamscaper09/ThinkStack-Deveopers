export interface ProjectArchitectureNode {
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  projectTypeLabel: "Delivered System" | "Engineering Capability";
  previewLabel: string;
  description: string;
  architectureSummary: string;
  keyModules: string[];
  technologies: string[];
  schematicNodes: [
    ProjectArchitectureNode,
    ProjectArchitectureNode,
    ProjectArchitectureNode,
  ];
  iconName: "car" | "monitor" | "smartphone" | "workflow" | "shopping-bag";
  accent: "cyan" | "blue";
  featured?: boolean;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "vehicle-defence-keys",
    number: "01",
    title: "Vehicle Defence Keys",
    category: "AI Automation & CRM",
    projectTypeLabel: "Delivered System",
    previewLabel: "Conceptual Architecture Preview",
    description:
      "Automated vehicle locksmith quotation platform with vehicle lookup, dynamic pricing, enquiry management and administrative dashboard.",
    architectureSummary:
      "Connects real-time vehicle specification lookup with a rule-based quotation calculator and centralized CRM pipeline for rapid locksmith job dispatching.",
    keyModules: [
      "Automated Vehicle Make/Model/Year Lookup",
      "Dynamic Rule-Based Locksmith Pricing Engine",
      "Customer Enquiry & Lead Capture Pipeline",
      "Administrative Job & Quote Management Dashboard",
    ],
    technologies: [
      "AI & Rule Automation",
      "Vehicle Lookup Integration",
      "Dynamic Pricing Engine",
      "Custom CRM",
      "Admin Dashboard",
    ],
    schematicNodes: [
      { label: "Vehicle Lookup", sublabel: "Make / Model / VIN" },
      { label: "Dynamic Pricing", sublabel: "Automated Quote Engine" },
      { label: "Admin CRM Portal", sublabel: "Enquiry & Job Dispatch" },
    ],
    iconName: "car",
    accent: "cyan",
    featured: true,
  },
  {
    id: "finance-manager",
    number: "02",
    title: "Finance Manager",
    category: "Desktop Application",
    projectTypeLabel: "Delivered System",
    previewLabel: "Conceptual Architecture Preview",
    description:
      "Desktop financial management application with structured data management.",
    architectureSummary:
      "Cross-platform desktop application pairing an Electron runtime and local SQLite relational storage with a reactive TypeScript + Zustand interface.",
    keyModules: [
      "Local-First SQLite Relational Ledger Storage",
      "Deterministic State Management via Zustand",
      "Structured Financial Record & Category Tracking",
      "Fast Native Desktop Shell with Electron & Vite",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "SQLite",
      "Electron",
    ],
    schematicNodes: [
      { label: "Electron + Vite UI", sublabel: "React & Tailwind Shell" },
      { label: "Zustand Store", sublabel: "Reactive State Layer" },
      { label: "SQLite Engine", sublabel: "Structured Local Data" },
    ],
    iconName: "monitor",
    accent: "blue",
  },
  {
    id: "tailor-management-app",
    number: "03",
    title: "Tailor Management Application",
    category: "Mobile Application",
    projectTypeLabel: "Delivered System",
    previewLabel: "Conceptual Architecture Preview",
    description:
      "Tailor-focused mobile application with real-time communication and notifications.",
    architectureSummary:
      "Mobile workflow platform built with Flutter and Firebase, integrating ZegoCloud for real-time client-tailor communication and FCM for instant order status alerts.",
    keyModules: [
      "Customer Measurement & Order Lifecycle Tracking",
      "Real-Time Voice/Video & Chat via ZegoCloud",
      "Cloud Firestore Real-Time Data Synchronization",
      "Automated Push Notifications via Firebase Cloud Messaging",
    ],
    technologies: [
      "Flutter",
      "Firebase",
      "Firestore",
      "FCM",
      "ZegoCloud",
    ],
    schematicNodes: [
      { label: "Flutter Mobile", sublabel: "Cross-Platform Client" },
      { label: "ZegoCloud + FCM", sublabel: "Real-Time Comms & Push" },
      { label: "Cloud Firestore", sublabel: "Live Order & Profile Sync" },
    ],
    iconName: "smartphone",
    accent: "cyan",
  },
  {
    id: "custom-crm-portals",
    number: "04",
    title: "Custom CRM & Business Portals",
    category: "Business Software",
    projectTypeLabel: "Engineering Capability",
    previewLabel: "System Architecture Blueprint",
    description:
      "Custom management portals, customer records, lead tracking, reporting and workflow management.",
    architectureSummary:
      "Tailored internal operations platforms that unify customer databases, sales pipelines, role-based team permissions, and automated reporting dashboards.",
    keyModules: [
      "Centralized Customer Records & Interaction History",
      "Multi-Stage Lead Tracking & Conversion Pipelines",
      "Role-Based Access Control (RBAC) & Staff Portals",
      "Custom Operational Reporting & Workflow Automation",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Role-Based Access",
      "REST APIs",
    ],
    schematicNodes: [
      { label: "Lead & Client Hub", sublabel: "Unified CRM Records" },
      { label: "Workflow Engine", sublabel: "Task & Role Routing" },
      { label: "Analytics Suite", sublabel: "Custom KPI Reporting" },
    ],
    iconName: "workflow",
    accent: "blue",
  },
  {
    id: "business-websites-ecommerce",
    number: "05",
    title: "Business Websites & E-commerce",
    category: "Web Development",
    projectTypeLabel: "Engineering Capability",
    previewLabel: "System Architecture Blueprint",
    description:
      "Responsive business websites and online shopping experiences.",
    architectureSummary:
      "High-speed corporate web platforms and digital storefronts engineered for mobile responsiveness, search visibility, catalog management, and secure checkout flows.",
    keyModules: [
      "Responsive Multi-Device Brand & Corporate Interfaces",
      "Product Catalog, Filtering & Cart Management",
      "Secure Payment Gateway & Order Notification Flows",
      "Technical SEO & Core Web Vitals Optimization",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce Workflows",
      "CMS / APIs",
    ],
    schematicNodes: [
      { label: "Responsive Web UI", sublabel: "SSR & Edge Delivery" },
      { label: "Catalog & Cart", sublabel: "Dynamic Product State" },
      { label: "Checkout & CMS", sublabel: "Order & Content Sync" },
    ],
    iconName: "shopping-bag",
    accent: "cyan",
  },
];
