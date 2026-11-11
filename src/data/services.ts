export type ServiceBentoSpan =
  | "large-left"
  | "medium-right"
  | "third"
  | "medium-left"
  | "large-right"
  | "full-banner";

export type ServiceSlug =
  | "ai-automation"
  | "web-app-development"
  | "crm-portals"
  | "mobile-app-development"
  | "business-websites"
  | "database-api-development"
  | "quotation-systems"
  | "custom-software";

export interface ServiceCapabilityDetail {
  title: string;
  description: string;
}

export interface ServiceApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceIndustryApplication {
  industrySlug: string;
  industryName: string;
  useCase: string;
}

export interface ServiceItem {
  id: string;
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  heroTagline: string;
  description: string;
  detailedDescription: string;
  extendedIntroduction: string;
  problemsSolved: string[];
  highlights: string[];
  capabilityDetails: ServiceCapabilityDetail[];
  developmentApproach: ServiceApproachStep[];
  deliverables: string[];
  techTags: string[];
  relatedServiceSlugs: ServiceSlug[];
  industryApplications: ServiceIndustryApplication[];
  iconName:
    | "bot"
    | "globe"
    | "workflow"
    | "smartphone"
    | "shopping-bag"
    | "database"
    | "calculator"
    | "cpu";
  accent: "cyan" | "blue";
  span: ServiceBentoSpan;
  href: string;
  ctaLabel: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ai-automation",
    slug: "ai-automation",
    number: "01",
    title: "AI Automation & Intelligent Solutions",
    shortTitle: "AI Automation",
    category: "AUTONOMOUS INTELLIGENCE",
    seoTitle: "AI Automation & Intelligent Workflow Development",
    seoDescription:
      "Custom AI automation, LLM workflow integration, RAG knowledge assistants, and intelligent business process pipelines engineered by ThinkStack Developers.",
    heroTagline:
      "Eliminate repetitive operational bottlenecks with custom AI agents, LLM-powered workflows, and automated decision pipelines.",
    description:
      "We architect custom AI agents, LLM-powered workflows, and intelligent document pipelines that eliminate repetitive manual tasks and accelerate operational decision-making.",
    detailedDescription:
      "Modern organizations lose hundreds of hours to manual data entry, repetitive customer triage, and disconnected software tools. We engineer domain-specific AI automation pipelines, intelligent assistants, and event-driven workflows that integrate directly into your existing databases and operational portals.",
    extendedIntroduction:
      "Our AI engineering approach goes beyond simple chatbot widgets. We design structured, deterministic automation pipelines that connect Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), rule engines, and third-party APIs directly into your daily operations—ensuring reliability, auditability, and measurable time savings.",
    problemsSolved: [
      "Manual data extraction and repetitive administrative processing across documents and emails",
      "Slow lead qualification and delayed customer inquiry responses outside business hours",
      "Disconnected software tools requiring manual copy-pasting between CRMs, spreadsheets, and portals",
      "Inconsistent decision routing when handling high volumes of service requests",
    ],
    highlights: [
      "Custom RAG & Knowledge Base Assistants",
      "Multi-Step Autonomous Workflow Agents",
      "Intelligent Document & Data Extraction",
      "Automated Lead Triage & Routing Logic",
    ],
    capabilityDetails: [
      {
        title: "LLM & RAG Knowledge Systems",
        description:
          "Context-aware AI assistants grounded in your internal documentation, product catalogs, and operational policies.",
      },
      {
        title: "Event-Driven Workflow Automation",
        description:
          "Automated multi-step pipelines triggered by webhooks, form submissions, database updates, or incoming messages.",
      },
      {
        title: "Intelligent Data & Document Parsing",
        description:
          "Structured extraction of fields from invoices, enquiry forms, vehicle records, and unstructured text into SQL databases.",
      },
      {
        title: "Custom Rule & Decision Engines",
        description:
          "Hybrid architectures combining deterministic business rules with AI classification for accurate routing and quoting.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Workflow & Bottleneck Audit",
        description:
          "We map your current manual processes, data inputs, and decision rules to identify high-impact automation targets.",
      },
      {
        step: "02",
        title: "Pipeline & Prompt Architecture",
        description:
          "We design the AI orchestration flow, structured JSON output schemas, fallback guardrails, and API connectors.",
      },
      {
        step: "03",
        title: "Integration & Admin Controls",
        description:
          "We connect the automation engine to your CRM, database, or web portal and build clear operator oversight views.",
      },
      {
        step: "04",
        title: "Evaluation & Production Deployment",
        description:
          "We test edge-case inputs, verify latency and accuracy, and deploy with structured logging.",
      },
    ],
    deliverables: [
      "Custom AI Workflow & Agent Architecture",
      "Secure API & Webhook Orchestration Layer",
      "Admin Monitoring & Prompt Control Interface",
      "Documentation & Deployment Handover",
    ],
    techTags: ["OpenAI", "LangChain", "Python", "TypeScript", "Vector DBs", "n8n / Custom APIs"],
    relatedServiceSlugs: [
      "crm-portals",
      "quotation-systems",
      "database-api-development",
    ],
    industryApplications: [
      {
        industrySlug: "automotive",
        industryName: "Automotive & Vehicle Services",
        useCase: "Automated vehicle lookup, key/service classification, and instant customer quotation triage.",
      },
      {
        industrySlug: "professional-services",
        industryName: "Professional Services",
        useCase: "Automated client intake summarization, document extraction, and appointment routing.",
      },
      {
        industrySlug: "saas-startups",
        industryName: "Startups & SaaS Businesses",
        useCase: "Embedded AI product features, semantic search, and automated user onboarding flows.",
      },
    ],
    iconName: "bot",
    accent: "cyan",
    span: "large-left",
    href: "/services/ai-automation",
    ctaLabel: "Discuss an AI Automation Project",
  },
  {
    id: "custom-web-apps",
    slug: "web-app-development",
    number: "02",
    title: "Custom Web Application Development",
    shortTitle: "Web Applications",
    category: "CLOUD-NATIVE PLATFORMS",
    seoTitle: "Custom Web Application Development — Next.js, React & TypeScript",
    seoDescription:
      "Full-stack custom web application and SaaS platform development using Next.js, React, TypeScript, and Node.js by ThinkStack Developers.",
    heroTagline:
      "High-performance, cloud-native web applications and multi-tenant SaaS platforms engineered around your business logic.",
    description:
      "High-performance, multi-tenant web applications and SaaS platforms engineered for responsiveness, complex business logic, and seamless user experiences.",
    detailedDescription:
      "We build production-grade web applications from the ground up using Next.js, React, and TypeScript. Whether you are launching a multi-tenant SaaS product, a customer self-service portal, or a data-intensive operational dashboard, our web architectures are built for speed, security, and maintainability.",
    extendedIntroduction:
      "Off-the-shelf software often forces growing companies into awkward workarounds. Our custom web applications are architected specifically for your users and workflows—combining responsive, accessible React/Next.js frontends with resilient backend APIs and relational databases.",
    problemsSolved: [
      "Legacy or spreadsheet-based workflows that cannot scale with concurrent users",
      "Slow, unresponsive web interfaces that hurt customer adoption and retention",
      "Complex domain logic that off-the-shelf SaaS products cannot support",
      "Disconnected customer-facing portals and internal operator back-offices",
    ],
    highlights: [
      "Full-Stack SaaS & Customer Portals",
      "Real-Time Dashboards & Analytics",
      "Server-Side & Edge Rendering Architecture",
      "Role-Based Access & Multi-Tenant Isolation",
    ],
    capabilityDetails: [
      {
        title: "Multi-Tenant SaaS Platforms",
        description:
          "Subscription-ready web products with organization workspaces, role permissions, and billing integration.",
      },
      {
        title: "Customer Self-Service Portals",
        description:
          "Interactive portals where clients can book services, track orders, manage documents, and view live status updates.",
      },
      {
        title: "Data-Intensive Admin Dashboards",
        description:
          "Fast filtering, data visualization, audit logs, and bulk workflow management for internal operations teams.",
      },
      {
        title: "Progressive & Responsive Web UI",
        description:
          "Mobile-ready interfaces engineered with Tailwind CSS and modern component primitives for desktop and tablet parity.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "User Journey & Domain Modeling",
        description:
          "We define user roles, permission boundaries, core data entities, and screen-by-screen user flows.",
      },
      {
        step: "02",
        title: "Frontend & API Architecture",
        description:
          "We establish a type-safe Next.js App Router structure, database schema, and authenticated API endpoints.",
      },
      {
        step: "03",
        title: "Iterative Full-Stack Sprints",
        description:
          "We build and connect UI modules and backend services with live staging previews for continuous feedback.",
      },
      {
        step: "04",
        title: "QA, Performance & Cloud Launch",
        description:
          "We verify cross-browser responsiveness, optimize bundle and query speed, and deploy to production.",
      },
    ],
    deliverables: [
      "Responsive Full-Stack Web Application",
      "Type-Safe Frontend & Backend Codebase",
      "Authentication, Authorization & Session Security",
      "Production Cloud Deployment & CI/CD Setup",
    ],
    techTags: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
    relatedServiceSlugs: [
      "database-api-development",
      "crm-portals",
      "ai-automation",
    ],
    industryApplications: [
      {
        industrySlug: "saas-startups",
        industryName: "Startups & SaaS Businesses",
        useCase: "End-to-end MVP and production multi-tenant SaaS web platforms.",
      },
      {
        industrySlug: "education",
        industryName: "Education & E-learning",
        useCase: "Custom learning management portals, student dashboards, and cohort tracking systems.",
      },
      {
        industrySlug: "healthcare",
        industryName: "Healthcare & Medical",
        useCase: "Patient scheduling portals, digital intake forms, and clinic management dashboards.",
      },
    ],
    iconName: "globe",
    accent: "blue",
    span: "medium-right",
    href: "/services/web-app-development",
    ctaLabel: "Start a Web Application Project",
  },
  {
    id: "crm-portals",
    slug: "crm-portals",
    number: "03",
    title: "CRM & Business Management Portals",
    shortTitle: "CRM & Business Portals",
    category: "ENTERPRISE OPERATIONS",
    seoTitle: "Custom CRM & Business Management Portal Development",
    seoDescription:
      "Bespoke CRM software, internal operations portals, lead tracking pipelines, and role-based management dashboards built by ThinkStack Developers.",
    heroTagline:
      "Centralize your leads, customer records, team workflows, and executive reporting in a custom portal built around your operations.",
    description:
      "Centralized internal systems, custom CRMs, and role-based management portals designed around your exact operational workflows and team hierarchy.",
    detailedDescription:
      "Generic CRM subscriptions often charge steep per-seat fees while forcing your team to adapt to rigid pipelines. We engineer custom CRM systems and internal management portals that mirror your exact sales stages, service dispatch rules, staff permissions, and reporting KPIs—with full software ownership.",
    extendedIntroduction:
      "Whether your business manages vehicle service enquiries, B2B consulting engagements, or multi-stage production orders, a custom CRM eliminates spreadsheet chaos and gives every team member a focused, role-appropriate workspace.",
    problemsSolved: [
      "Fragmented customer records scattered across emails, chats, and spreadsheets",
      "High recurring per-seat licensing costs from rigid third-party CRM platforms",
      "Lack of real-time visibility into team tasks, enquiries, and pipeline conversion",
      "Inability to connect custom quotation calculators directly to customer records",
    ],
    highlights: [
      "Lead, Pipeline & Client Lifecycle Tracking",
      "Role-Based Access & Audit Logging",
      "Automated Task Assignment & Notifications",
      "Custom Executive Reporting & KPI Views",
    ],
    capabilityDetails: [
      {
        title: "Custom Lead & Enquiry Pipelines",
        description:
          "Track every prospect from initial web enquiry or quote request through follow-up, approval, and job completion.",
      },
      {
        title: "Role-Based Staff Workspaces",
        description:
          "Granular permissions for administrators, sales reps, dispatchers, and field technicians.",
      },
      {
        title: "Customer & Order History Hub",
        description:
          "Unified profiles storing communication logs, past quotes, invoices, attachments, and service history.",
      },
      {
        title: "Operational Analytics & Exports",
        description:
          "Real-time conversion metrics, revenue breakdowns, and one-click CSV/PDF reporting.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Operational Pipeline Mapping",
        description:
          "We document your lead sources, status stages, team roles, and required management reports.",
      },
      {
        step: "02",
        title: "Relational Schema & RBAC Design",
        description:
          "We architect the customer database schema and role-based access control rules.",
      },
      {
        step: "03",
        title: "Portal UI & Workflow Automation",
        description:
          "We build fast operator views, search/filter tools, and automated status notifications.",
      },
      {
        step: "04",
        title: "Data Migration & Team Onboarding",
        description:
          "We assist with importing structured records and deploying the portal for your team.",
      },
    ],
    deliverables: [
      "Custom CRM & Internal Operations Portal",
      "Multi-Role Staff & Administrator Dashboards",
      "Customer History & Pipeline Database Schema",
      "Data Export & Automated Notification Flows",
    ],
    techTags: ["React", "Next.js", "TypeScript", "PostgreSQL", "REST APIs", "RBAC Auth"],
    relatedServiceSlugs: [
      "quotation-systems",
      "ai-automation",
      "web-app-development",
    ],
    industryApplications: [
      {
        industrySlug: "automotive",
        industryName: "Automotive & Vehicle Services",
        useCase: "Enquiry management, locksmith/service job dispatch, and vehicle history tracking.",
      },
      {
        industrySlug: "professional-services",
        industryName: "Professional Services",
        useCase: "Client onboarding pipelines, retainer tracking, and document management portals.",
      },
      {
        industrySlug: "logistics",
        industryName: "Logistics & Transportation",
        useCase: "Dispatcher consoles, client account portals, and consignment status management.",
      },
    ],
    iconName: "workflow",
    accent: "cyan",
    span: "third",
    href: "/services/crm-portals",
    ctaLabel: "Build a Custom CRM Portal",
  },
  {
    id: "mobile-apps",
    slug: "mobile-app-development",
    number: "04",
    title: "Mobile Application Development",
    shortTitle: "Mobile Applications",
    category: "IOS & ANDROID",
    seoTitle: "Mobile App Development — Flutter & React Native (iOS & Android)",
    seoDescription:
      "Cross-platform iOS and Android mobile application development using Flutter, Dart, React Native, Expo, and Firebase by ThinkStack Developers.",
    heroTagline:
      "Polished iOS and Android mobile applications engineered with real-time cloud sync, push notifications, and native-grade performance.",
    description:
      "Polished native and cross-platform mobile applications with offline-first state synchronization, push notifications, and intuitive touch interfaces.",
    detailedDescription:
      "We engineer cross-platform mobile applications for iOS and Android using Flutter and React Native (Expo). From service booking and measurement/order management apps to real-time communication platforms, our mobile builds combine smooth native performance with synchronized cloud backends.",
    extendedIntroduction:
      "Modern mobile users expect instant responsiveness, reliable push notifications, and seamless real-time communication. By leveraging Flutter and React Native alongside Firebase, Supabase, or custom REST APIs, we deliver unified iOS and Android applications from a single maintainable codebase.",
    problemsSolved: [
      "Field teams or customers needing mobile access to bookings, orders, and live communication",
      "High cost and slow velocity of maintaining separate iOS and Android codebases",
      "Missing real-time push notifications (FCM) or in-app voice/video/chat capabilities",
      "Unreliable mobile state handling when network connectivity fluctuates",
    ],
    highlights: [
      "Cross-Platform iOS & Android Builds",
      "Real-Time Cloud Sync & Biometric Auth",
      "Push Notifications (FCM) & In-App Messaging",
      "Voice, Video & Real-Time Communication Integration",
    ],
    capabilityDetails: [
      {
        title: "Flutter & React Native Engineering",
        description:
          "Single-codebase iOS and Android applications with smooth 60fps animations and platform-native ergonomics.",
      },
      {
        title: "Real-Time Communication & Notifications",
        description:
          "Integration of Firebase Cloud Messaging (FCM) and real-time voice/video/chat SDKs such as ZegoCloud.",
      },
      {
        title: "Cloud Firestore & API Synchronization",
        description:
          "Live data synchronization between mobile clients, cloud databases, and web administration portals.",
      },
      {
        title: "Customer & Service Operator Workflows",
        description:
          "Order tracking, measurement/profile management, appointment booking, and status updates on the go.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Mobile UX & Screen Flow Design",
        description:
          "We map touch-friendly navigation patterns, authentication flows, and notification triggers.",
      },
      {
        step: "02",
        title: "Client & Cloud Backend Architecture",
        description:
          "We configure Flutter/React Native state management alongside Firebase, Supabase, or custom APIs.",
      },
      {
        step: "03",
        title: "Feature & Real-Time SDK Integration",
        description:
          "We implement core screens, push notifications, media handling, and real-time communication modules.",
      },
      {
        step: "04",
        title: "Device QA & Store Release Prep",
        description:
          "We test across physical and emulated iOS/Android viewports and prepare production release builds.",
      },
    ],
    deliverables: [
      "iOS & Android Mobile Application Codebase",
      "Cloud Backend, Firestore / SQL API Integration",
      "Push Notification & Real-Time Event Setup",
      "App Store & Google Play Release Preparation",
    ],
    techTags: ["Flutter", "Dart", "React Native", "Expo", "Firebase", "Firestore", "FCM", "ZegoCloud"],
    relatedServiceSlugs: [
      "database-api-development",
      "web-app-development",
      "crm-portals",
    ],
    industryApplications: [
      {
        industrySlug: "ecommerce-retail",
        industryName: "E-commerce & Retail",
        useCase: "Tailor/apparel order management, customer measurement profiles, and mobile shopping apps.",
      },
      {
        industrySlug: "logistics",
        industryName: "Logistics & Transportation",
        useCase: "Driver dispatch apps, delivery status updates, and real-time route notifications.",
      },
      {
        industrySlug: "healthcare",
        industryName: "Healthcare & Medical",
        useCase: "Patient appointment reminders, mobile intake forms, and secure practitioner communication.",
      },
    ],
    iconName: "smartphone",
    accent: "blue",
    span: "third",
    href: "/services/mobile-app-development",
    ctaLabel: "Launch a Mobile Application",
  },
  {
    id: "business-websites-ecommerce",
    slug: "business-websites",
    number: "05",
    title: "Business Websites & E-commerce",
    shortTitle: "Business Websites & E-commerce",
    category: "DIGITAL COMMERCE & BRAND",
    seoTitle: "Business Websites & Custom E-commerce Development",
    seoDescription:
      "High-conversion corporate websites and custom e-commerce storefronts engineered with Next.js, React, and Tailwind CSS by ThinkStack Developers.",
    heroTagline:
      "Authoritative corporate websites and high-speed e-commerce platforms engineered for search visibility and conversion.",
    description:
      "Conversion-focused corporate web experiences and custom e-commerce storefronts engineered for speed, technical SEO, and frictionless checkout flows.",
    detailedDescription:
      "Your website is the digital flagship of your business. We design and engineer bespoke corporate websites and e-commerce platforms that pair authoritative brand presentation with fast page loads, structured SEO metadata, dynamic product catalogs, and secure payment processing.",
    extendedIntroduction:
      "Generic page builders often produce bloated, slow websites that look identical to competitors. We engineer custom Next.js and React web platforms with tailored visual systems, semantic HTML, responsive multi-device layouts, and conversion-focused enquiry or checkout journeys.",
    problemsSolved: [
      "Outdated, slow-loading websites that fail to establish trust with high-value clients",
      "Clunky mobile product browsing and checkout flows causing cart abandonment",
      "Poor technical SEO structure and slow Core Web Vitals limiting search visibility",
      "Rigid templates that cannot accommodate custom service configurators or lead forms",
    ],
    highlights: [
      "Headless & Custom Storefront Architecture",
      "Payment Gateway & Inventory Sync",
      "Responsive Multi-Device Brand Design",
      "Technical SEO & Core Web Vitals Optimization",
    ],
    capabilityDetails: [
      {
        title: "Premium Corporate Web Platforms",
        description:
          "Custom-designed agency, B2B, and service company websites with interactive enquiry wizards and service showcases.",
      },
      {
        title: "Custom E-commerce Storefronts",
        description:
          "Dynamic product catalogs, filtering, shopping cart state, and secure payment gateway checkout flows.",
      },
      {
        title: "Technical SEO & Performance Architecture",
        description:
          "Static/SSR rendering, OpenGraph metadata, canonical URLs, and optimized asset delivery.",
      },
      {
        title: "Content & Catalog Management",
        description:
          "Clean admin controls or headless CMS integrations so your team can update products and pages effortlessly.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Brand & Conversion Architecture",
        description:
          "We structure your sitemap, value propositions, service hierarchy, and lead/checkout conversion paths.",
      },
      {
        step: "02",
        title: "Custom UI & Design System",
        description:
          "We establish typography, color tokens, and responsive component layouts tailored to your brand.",
      },
      {
        step: "03",
        title: "Full-Stack Storefront / Site Build",
        description:
          "We implement pages, interactive forms, catalog filters, and payment or CRM integrations.",
      },
      {
        step: "04",
        title: "SEO Audit & Launch",
        description:
          "We verify metadata, mobile responsiveness, accessibility, and production hosting configuration.",
      },
    ],
    deliverables: [
      "Custom Responsive Website or Storefront",
      "Product Catalog, Cart & Checkout Integration",
      "SEO Metadata, Sitemap & Performance Tuning",
      "Content Management & Admin Controls",
    ],
    techTags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe", "CMS / APIs"],
    relatedServiceSlugs: [
      "quotation-systems",
      "web-app-development",
      "crm-portals",
    ],
    industryApplications: [
      {
        industrySlug: "ecommerce-retail",
        industryName: "E-commerce & Retail",
        useCase: "Custom online storefronts, product configurators, and mobile-optimized checkout experiences.",
      },
      {
        industrySlug: "professional-services",
        industryName: "Professional Services",
        useCase: "Authority-building corporate websites with interactive consultation and project intake wizards.",
      },
      {
        industrySlug: "automotive",
        industryName: "Automotive & Vehicle Services",
        useCase: "Service booking websites with integrated vehicle lookup and instant quote request forms.",
      },
    ],
    iconName: "shopping-bag",
    accent: "cyan",
    span: "third",
    href: "/services/business-websites",
    ctaLabel: "Build Your Website or Storefront",
  },
  {
    id: "database-api",
    slug: "database-api-development",
    number: "06",
    title: "Database Engineering & API Development",
    shortTitle: "Database & API Development",
    category: "CORE INFRASTRUCTURE",
    seoTitle: "Database Engineering & Custom API Development Services",
    seoDescription:
      "Relational and NoSQL database design (PostgreSQL, MySQL, SQL Server, MongoDB, SQLite) and REST API development by ThinkStack Developers.",
    heroTagline:
      "Resilient database schemas, high-throughput backend APIs, and secure third-party integrations that power reliable software.",
    description:
      "Resilient relational and NoSQL database schemas, high-throughput REST/GraphQL APIs, and secure third-party webhook integrations built for reliability.",
    detailedDescription:
      "Every reliable software product rests on a well-structured data layer. We architect normalized relational databases, high-speed API gateways, and resilient third-party integrations that keep your web, mobile, and desktop applications synchronized without data bottlenecks.",
    extendedIntroduction:
      "Poorly designed databases lead to slow queries, data corruption, and painful scaling roadblocks. We design clean relational and document schemas across PostgreSQL, MySQL, SQL Server, SQLite, MongoDB, Firebase, and Supabase—paired with well-documented Node.js, Express, PHP, or .NET APIs.",
    problemsSolved: [
      "Slow database queries and unindexed tables causing application timeouts",
      "Inconsistent data across separate web, mobile, and third-party platforms",
      "Fragile API endpoints lacking input validation, authentication, or error handling",
      "Difficulty migrating legacy spreadsheet or local data into structured cloud databases",
    ],
    highlights: [
      "Schema Optimization & Query Performance",
      "Secure API Gateways & Microservices",
      "Third-Party Webhook & ERP/CRM Sync",
      "Data Migration & Backup Architecture",
    ],
    capabilityDetails: [
      {
        title: "Relational & NoSQL Schema Design",
        description:
          "Normalized tables, foreign-key integrity, indexing strategies, and migration workflows for SQL and NoSQL engines.",
      },
      {
        title: "RESTful API & Backend Services",
        description:
          "Clean, versioned backend endpoints engineered with Node.js, Express.js, ASP.NET, or PHP.",
      },
      {
        title: "Third-Party API & Webhook Orchestration",
        description:
          "Reliable synchronization with payment gateways, vehicle lookup APIs, messaging providers, and CRMs.",
      },
      {
        title: "Local & Embedded Database Systems",
        description:
          "Structured SQLite architectures for offline-capable Electron desktop and local-first financial/operational tools.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Data Entity & Access Pattern Audit",
        description:
          "We analyze your data relationships, read/write volume, and security requirements.",
      },
      {
        step: "02",
        title: "Schema & API Contract Specification",
        description:
          "We define table structures, indexes, and typed request/response API contracts.",
      },
      {
        step: "03",
        title: "Backend Implementation & Security",
        description:
          "We build the API controllers, authentication middleware, rate limiting, and webhook handlers.",
      },
      {
        step: "04",
        title: "Load Verification & Documentation",
        description:
          "We benchmark query execution, verify data integrity, and deliver complete API documentation.",
      },
    ],
    deliverables: [
      "Normalized Relational / NoSQL Database Schema",
      "Documented RESTful or GraphQL API Layer",
      "Authentication, Validation & Security Middleware",
      "Migration Scripts & Performance Indexing",
    ],
    techTags: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "SQLite",
      "MongoDB",
      "Supabase",
      "Firebase",
      "Node.js",
      ".NET / ASP.NET",
    ],
    relatedServiceSlugs: [
      "web-app-development",
      "custom-software",
      "ai-automation",
    ],
    industryApplications: [
      {
        industrySlug: "saas-startups",
        industryName: "Startups & SaaS Businesses",
        useCase: "Multi-tenant PostgreSQL/Supabase schemas and scalable backend API layers.",
      },
      {
        industrySlug: "logistics",
        industryName: "Logistics & Transportation",
        useCase: "High-throughput shipment tracking APIs and fleet telemetry databases.",
      },
      {
        industrySlug: "healthcare",
        industryName: "Healthcare & Medical",
        useCase: "Structured, access-controlled relational databases with strict audit logging.",
      },
    ],
    iconName: "database",
    accent: "blue",
    span: "medium-left",
    href: "/services/database-api-development",
    ctaLabel: "Architect Your Database & APIs",
  },
  {
    id: "quotation-estimation",
    slug: "quotation-systems",
    number: "07",
    title: "Custom Quotation & Estimation Systems",
    shortTitle: "Quotation Systems",
    category: "REVENUE AUTOMATION",
    seoTitle: "Custom Quotation, Estimation & CPQ System Development",
    seoDescription:
      "Interactive pricing configurators, automated quotation platforms, vehicle/service lookup calculators, and CPQ systems by ThinkStack Developers.",
    heroTagline:
      "Turn complex service rules, lookups, and pricing variables into instant, accurate client quotations and captured leads.",
    description:
      "Interactive pricing configurators, dynamic CPQ (Configure, Price, Quote) engines, and automated proposal generators that turn complex service rules into instant client quotes.",
    detailedDescription:
      "When your pricing depends on vehicle models, custom dimensions, service tiers, or regional rules, manual quoting slows down sales. We build automated quotation and estimation engines that calculate accurate pricing in real time, capture qualified leads, and route enquiries directly to your administrative dashboard.",
    extendedIntroduction:
      "Demonstrated in our Vehicle Defence Keys platform, we specialize in building domain-specific quotation systems that combine external data lookup (such as vehicle make/model/year or service type), dynamic pricing matrices, customer enquiry capture, and back-office admin management.",
    problemsSolved: [
      "Hours spent manually calculating custom quotes for every phone or web enquiry",
      "Inconsistent pricing quotes given by different sales or service team members",
      "Lost prospects who abandon enquiries when forced to wait days for a price estimate",
      "No centralized dashboard to track generated quotes and convert them into active jobs",
    ],
    highlights: [
      "Dynamic Rule-Based Cost Calculators",
      "Automated Lookup & Multi-Variable Pricing",
      "Direct CRM & Enquiry Pipeline Integration",
      "Admin Rule & Margin Management Dashboard",
    ],
    capabilityDetails: [
      {
        title: "Multi-Variable Pricing Configurators",
        description:
          "Calculate estimates dynamically based on product/vehicle lookup, service type, location, urgency, and add-ons.",
      },
      {
        title: "Guided Customer Enquiry Flows",
        description:
          "Intuitive step-by-step wizards that collect exact technical specifications from customers before generating a quote.",
      },
      {
        title: "Admin Pricing & Rule Control Panel",
        description:
          "Update base prices, multipliers, service availability, and discount rules without touching code.",
      },
      {
        title: "Enquiry-to-Job CRM Conversion",
        description:
          "Automatically log every quote request into an administrative dashboard for instant follow-up and dispatch.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Pricing Matrix & Formula Audit",
        description:
          "We translate your pricing spreadsheets, lookup tables, and conditional surcharges into deterministic logic.",
      },
      {
        step: "02",
        title: "Customer Wizard & Lookup UX",
        description:
          "We design a frictionless multi-step quotation interface optimized for mobile and desktop conversion.",
      },
      {
        step: "03",
        title: "Rule Engine & Admin Portal Build",
        description:
          "We engineer the calculation backend and the administrative dashboard for managing rules and enquiries.",
      },
      {
        step: "04",
        title: "Validation & Live Rollout",
        description:
          "We verify calculation accuracy across all pricing scenarios and deploy the platform.",
      },
    ],
    deliverables: [
      "Interactive Client-Facing Quotation Engine",
      "Configurable Pricing Rules & Lookup Backend",
      "Enquiry Capture & Admin Management Portal",
      "Automated Quote Summary & Notification Flow",
    ],
    techTags: ["TypeScript", "React", "Next.js", "Dynamic Rule Engines", "Lookup APIs", "Admin CRM"],
    relatedServiceSlugs: [
      "crm-portals",
      "ai-automation",
      "business-websites",
    ],
    industryApplications: [
      {
        industrySlug: "automotive",
        industryName: "Automotive & Vehicle Services",
        useCase: "Automated vehicle locksmith, parts, repair, and customization quotation platforms.",
      },
      {
        industrySlug: "logistics",
        industryName: "Logistics & Transportation",
        useCase: "Distance, weight, and route-based freight and courier estimation calculators.",
      },
      {
        industrySlug: "professional-services",
        industryName: "Professional Services",
        useCase: "Interactive project scope configurators and automated service proposal estimators.",
      },
    ],
    iconName: "calculator",
    accent: "cyan",
    span: "large-right",
    href: "/services/quotation-systems",
    ctaLabel: "Build a Custom Quotation System",
  },
  {
    id: "customized-software",
    slug: "custom-software",
    number: "08",
    title: "Customized Software Solutions",
    shortTitle: "Custom Software Solutions",
    category: "BESPOKE ENGINEERING",
    seoTitle: "Bespoke & Custom Software Development — Desktop, Web & Hybrid",
    seoDescription:
      "End-to-end custom software development including Electron desktop apps, local SQLite systems, and bespoke enterprise software by ThinkStack Developers.",
    heroTagline:
      "Bespoke desktop, cloud, and hybrid software systems engineered specifically for unique operational and domain requirements.",
    description:
      "Have a unique operational bottleneck or proprietary product vision that off-the-shelf tools cannot solve? We architect end-to-end bespoke software tailored strictly to your domain requirements.",
    detailedDescription:
      "From cross-platform Electron desktop applications with local SQLite storage (such as our Finance Manager desktop suite) to specialized multi-platform industry systems, we engineer custom software designed around your exact technical constraints—whether offline-first desktop environments, cloud-native platforms, or hybrid architectures.",
    extendedIntroduction:
      "When your business requires specialized financial ledgers, local hardware/file access, offline desktop reliability, or proprietary domain workflows, standard web templates fall short. We architect custom software from first principles to match your exact operational model.",
    problemsSolved: [
      "Unique industry workflows that no commercial off-the-shelf software supports",
      "Need for offline-capable desktop applications with structured local database storage",
      "Outgrowing legacy software or complex spreadsheets that restrict operational efficiency",
      "Requirement for full source-code ownership without recurring third-party SaaS lock-in",
    ],
    highlights: [
      "Cross-Platform Desktop Apps (Electron + SQLite)",
      "Legacy System Modernization & Migration",
      "Proprietary Algorithms & Workflow Engines",
      "End-to-End Architecture, QA & Cloud Deployment",
    ],
    capabilityDetails: [
      {
        title: "Cross-Platform Desktop Software",
        description:
          "Fast desktop applications built with Electron, React, TypeScript, Vite, Zustand, and local SQLite databases.",
      },
      {
        title: "Bespoke Operational & Financial Tools",
        description:
          "Structured ledger management, inventory control, reporting suites, and domain-specific calculators.",
      },
      {
        title: "Legacy Workflow Modernization",
        description:
          "Transforming fragile spreadsheets or outdated desktop tools into modern, type-safe applications.",
      },
      {
        title: "Hybrid Local + Cloud Architectures",
        description:
          "Applications that combine fast local data operations with optional cloud backup and API synchronization.",
      },
    ],
    developmentApproach: [
      {
        step: "01",
        title: "Technical Discovery & Feasibility",
        description:
          "We evaluate your runtime environment (desktop, web, mobile, or hybrid), data volume, and workflow rules.",
      },
      {
        step: "02",
        title: "Custom System Architecture",
        description:
          "We select the optimal runtime stack (e.g., Electron + SQLite or Next.js + PostgreSQL) and state model.",
      },
      {
        step: "03",
        title: "Modular Engineering & Verification",
        description:
          "We develop core modules iteratively with clear milestone demonstrations and functional testing.",
      },
      {
        step: "04",
        title: "Packaging, Handover & Support",
        description:
          "We deliver installers or cloud deployments alongside full source code and technical documentation.",
      },
    ],
    deliverables: [
      "Bespoke Software Application (Web, Desktop, or Hybrid)",
      "Complete Source Code & Architectural Documentation",
      "Automated Testing & Quality Verification",
      "Deployment Packaging & Long-Term Support Plan",
    ],
    techTags: [
      "Electron",
      "SQLite",
      "React",
      "TypeScript",
      "Vite",
      "Zustand",
      ".NET / Node.js",
      "Docker",
    ],
    relatedServiceSlugs: [
      "database-api-development",
      "web-app-development",
      "quotation-systems",
    ],
    industryApplications: [
      {
        industrySlug: "professional-services",
        industryName: "Professional Services",
        useCase: "Desktop financial management, structured ledger software, and custom internal tools.",
      },
      {
        industrySlug: "automotive",
        industryName: "Automotive & Vehicle Services",
        useCase: "Specialized workshop management, diagnostics logging, and custom pricing tools.",
      },
      {
        industrySlug: "education",
        industryName: "Education & E-learning",
        useCase: "Custom assessment software, institutional administration tools, and offline-capable training apps.",
      },
    ],
    iconName: "cpu",
    accent: "blue",
    span: "full-banner",
    href: "/services/custom-software",
    ctaLabel: "Discuss a Bespoke Software Solution",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
