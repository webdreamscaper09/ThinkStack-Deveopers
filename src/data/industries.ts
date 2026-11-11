import type { ServiceSlug } from "@/data/services";

export type IndustrySlug =
  | "automotive"
  | "ecommerce-retail"
  | "healthcare"
  | "education"
  | "logistics"
  | "professional-services"
  | "saas-startups";

export interface IndustrySolutionItem {
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  slug: IndustrySlug;
  title: string;
  sectorTag: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  description: string;
  extendedOverview: string;
  challenges: string[];
  solutionsWeCanDevelop: IndustrySolutionItem[];
  capabilities: string[];
  recommendedServiceSlugs: ServiceSlug[];
  suitableTechnologies: string[];
  iconName:
    | "car"
    | "shopping-cart"
    | "heart-pulse"
    | "graduation-cap"
    | "truck"
    | "briefcase"
    | "rocket";
  accent: "cyan" | "blue";
  featured?: boolean;
  href: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "automotive-vehicle",
    slug: "automotive",
    title: "Automotive & Vehicle Services",
    sectorTag: "AUTOMOTIVE TECH",
    seoTitle: "Automotive & Vehicle Service Software Development",
    seoDescription:
      "Custom software solutions for automotive service centers, vehicle locksmiths, dealerships, and fleet operators—including automated vehicle lookup and quotation platforms.",
    heroSubtitle:
      "We engineer automated vehicle quotation engines, service booking portals, and custom CRM dispatch systems for automotive businesses.",
    description:
      "Digital platforms for dealerships, service centers, fleet operators, and vehicle customization businesses—streamlining bookings, inspections, and parts quoting.",
    extendedOverview:
      "Automotive service providers, vehicle locksmiths, and specialist workshops often handle complex pricing rules that depend on vehicle make, model, year, and job type. ThinkStack Developers engineers custom digital platforms that automate vehicle lookups, generate accurate customer quotes, and organize job dispatching inside a unified administrative portal.",
    challenges: [
      "Time-consuming manual phone and message quoting for vehicle-specific services and parts",
      "Difficulty tracking customer enquiries, technician dispatch, and job statuses in one place",
      "Inconsistent pricing estimates across different vehicle makes, models, and production years",
      "Lack of structured digital booking flows for mobile and web customers",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Automated Vehicle Lookup & Quotation Platforms",
        description:
          "Interactive web systems where customers select or look up their vehicle details to receive rule-based service or key/part quotations.",
      },
      {
        title: "Workshop & Mobile Technician CRM Portals",
        description:
          "Centralized administrative dashboards to manage incoming enquiries, assign jobs, track vehicle service history, and manage customer records.",
      },
      {
        title: "Service Bay Booking & Scheduling Systems",
        description:
          "Online appointment booking interfaces with service tier selection, automated notifications, and calendar management.",
      },
      {
        title: "Fleet Maintenance & Inspection Logs",
        description:
          "Digital vehicle inspection checklists, maintenance schedules, and cost tracking portals for commercial fleets.",
      },
    ],
    capabilities: [
      "Service Booking & Bay Scheduling",
      "Vehicle Valuation & Custom Quote Engines",
      "Fleet Maintenance & Diagnostics Portals",
      "Enquiry & Job Dispatch CRM Dashboards",
    ],
    recommendedServiceSlugs: [
      "quotation-systems",
      "crm-portals",
      "ai-automation",
      "web-app-development",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Vehicle Lookup APIs",
      "Dynamic Rule Engines",
    ],
    iconName: "car",
    accent: "cyan",
    href: "/industries/automotive",
  },
  {
    id: "ecommerce-retail",
    slug: "ecommerce-retail",
    title: "E-commerce & Retail",
    sectorTag: "DIGITAL COMMERCE",
    seoTitle: "E-commerce, Retail & Custom Apparel Software Development",
    seoDescription:
      "Custom e-commerce storefronts, mobile retail apps, tailor/apparel order management systems, and inventory portals engineered by ThinkStack Developers.",
    heroSubtitle:
      "From high-speed online storefronts to specialized mobile order and measurement management apps, we build digital commerce systems that convert.",
    description:
      "High-converting online storefronts, custom product configurators, and multi-channel inventory systems engineered for seamless customer journeys.",
    extendedOverview:
      "Retailers, custom apparel brands, and e-commerce operators need more than generic templates when offering bespoke products, made-to-measure services, or multi-channel fulfillment. We develop responsive web storefronts, mobile ordering applications, and back-office inventory and order tracking portals tailored to your retail model.",
    challenges: [
      "Generic e-commerce themes that cannot handle custom product sizing, measurements, or configurations",
      "Disconnected communication between customers and fulfillment teams during custom orders",
      "Slow mobile page loads and high checkout friction reducing conversion rates",
      "Manual tracking of order statuses, customer profiles, and repeat buyer history",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Custom E-commerce Storefronts & Catalogs",
        description:
          "Fast, SEO-optimized Next.js and React storefronts with dynamic filtering, cart state management, and secure payment integration.",
      },
      {
        title: "Tailor & Custom Apparel Management Apps",
        description:
          "Mobile and web applications for managing customer measurements, custom order stages, real-time client chat/calls, and push notifications.",
      },
      {
        title: "Interactive Product Configurators",
        description:
          "Step-by-step product customization wizards with real-time price calculation based on selected materials, options, or dimensions.",
      },
      {
        title: "Order Fulfillment & Inventory Portals",
        description:
          "Internal management dashboards for tracking stock levels, production stages, and customer delivery notifications.",
      },
    ],
    capabilities: [
      "Custom Checkout & Dynamic Pricing",
      "Multi-Warehouse Inventory Sync",
      "Customer Loyalty & Order Portals",
      "Real-Time Mobile Order & Measurement Apps",
    ],
    recommendedServiceSlugs: [
      "business-websites",
      "mobile-app-development",
      "web-app-development",
      "quotation-systems",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Flutter",
      "Firebase / Firestore",
      "Stripe",
    ],
    iconName: "shopping-cart",
    accent: "blue",
    href: "/industries/ecommerce-retail",
  },
  {
    id: "healthcare-medical",
    slug: "healthcare",
    title: "Healthcare & Medical",
    sectorTag: "HEALTHTECH",
    seoTitle: "Healthcare & Clinic Management Software Development",
    seoDescription:
      "Custom patient scheduling portals, digital intake workflows, and clinic operations software engineered by ThinkStack Developers.",
    heroSubtitle:
      "Streamline clinic operations and patient coordination with custom scheduling portals, digital intake forms, and role-based management systems.",
    description:
      "Secure, privacy-first patient intake portals, appointment management systems, and clinical workflow tools designed for reliability and clarity.",
    extendedOverview:
      "Private clinics, specialist practices, and wellness providers rely on smooth appointment coordination and clear administrative workflows. We engineer custom web and mobile software that simplifies patient registration, practitioner scheduling, and internal clinic operations with strict role-based access controls.",
    challenges: [
      "Paper-based or fragmented patient intake forms that require manual re-entry by reception staff",
      "Appointment scheduling conflicts and missed bookings due to lack of automated reminders",
      "Disconnected administrative views for practitioners, receptionists, and billing staff",
      "Need for clean, accessible interfaces that patients of all ages can navigate easily",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Patient Appointment & Booking Portals",
        description:
          "Self-service web and mobile booking systems with practitioner availability calendars and automated confirmation alerts.",
      },
      {
        title: "Digital Patient Intake & Registration Flows",
        description:
          "Structured multi-step pre-visit forms that validate patient details and organize records before appointments.",
      },
      {
        title: "Clinic Operations & Staff Dashboards",
        description:
          "Role-based internal portals for managing daily schedules, patient queues, consultation notes, and billing summaries.",
      },
      {
        title: "Patient Communication & Notification Apps",
        description:
          "Mobile apps and automated notification pipelines for appointment follow-ups and real-time practitioner consultations.",
      },
    ],
    capabilities: [
      "Patient Scheduling & Intake Portals",
      "Encrypted Record & Document Workflows",
      "Clinic Operations & Billing Dashboards",
      "Automated Appointment Notification Flows",
    ],
    recommendedServiceSlugs: [
      "web-app-development",
      "crm-portals",
      "mobile-app-development",
      "database-api-development",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Flutter",
      "Node.js / .NET",
      "RBAC Security",
    ],
    iconName: "heart-pulse",
    accent: "cyan",
    href: "/industries/healthcare",
  },
  {
    id: "education-elearning",
    slug: "education",
    title: "Education & E-learning",
    sectorTag: "EDTECH PLATFORMS",
    seoTitle: "Education & E-Learning Software Development — Custom LMS & Portals",
    seoDescription:
      "Custom learning management systems (LMS), student portals, assessment tools, and training administration software by ThinkStack Developers.",
    heroSubtitle:
      "Engage learners and simplify academic administration with custom learning portals, interactive assessment tools, and cohort management dashboards.",
    description:
      "Interactive learning management systems, student assessment portals, and automated cohort administration tools for modern training organizations.",
    extendedOverview:
      "Training academies, tutoring platforms, and professional certification providers often require specialized course delivery and student tracking workflows that generic LMS plugins cannot provide. We build custom educational web and mobile platforms tailored to your curriculum and administrative structure.",
    challenges: [
      "Clunky, plugin-heavy LMS websites that offer poor student and instructor user experiences",
      "Manual tracking of student enrollment, attendance, progress, and certification status",
      "Lack of interactive assessment, quiz grading, and real-time instructor-student communication",
      "Difficulty managing multi-cohort schedules and course access permissions",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Custom Learning Management Portals (LMS)",
        description:
          "Dedicated web platforms for structured course modules, video/resource delivery, and student progress tracking.",
      },
      {
        title: "Interactive Assessment & Quiz Engines",
        description:
          "Automated testing modules with instant scoring, performance analytics, and certificate generation.",
      },
      {
        title: "Student & Instructor Administration Hubs",
        description:
          "Role-based portals for managing enrollments, cohort schedules, assignments, and fee records.",
      },
      {
        title: "Mobile Companion Learning Apps",
        description:
          "Cross-platform iOS and Android apps for course notifications, live tutoring sessions, and on-the-go study access.",
      },
    ],
    capabilities: [
      "Custom LMS & Course Delivery Portals",
      "Automated Grading & Progress Analytics",
      "Student & Instructor Management",
      "Cohort Scheduling & Enrollment Workflows",
    ],
    recommendedServiceSlugs: [
      "web-app-development",
      "mobile-app-development",
      "crm-portals",
      "database-api-development",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase / Firebase",
      "Flutter",
      "Tailwind CSS",
    ],
    iconName: "graduation-cap",
    accent: "blue",
    href: "/industries/education",
  },
  {
    id: "logistics-transportation",
    slug: "logistics",
    title: "Logistics & Transportation",
    sectorTag: "SUPPLY CHAIN & FLEET",
    seoTitle: "Logistics, Dispatch & Freight Quotation Software Development",
    seoDescription:
      "Custom logistics dashboards, freight quotation calculators, driver mobile apps, and shipment tracking portals built by ThinkStack Developers.",
    heroSubtitle:
      "Coordinate routes, automate freight estimates, and track consignments in real time with custom logistics web and mobile software.",
    description:
      "Dispatch dashboards, shipment tracking portals, and automated freight quotation systems that give operators real-time visibility across routes.",
    extendedOverview:
      "Couriers, freight forwarders, and transport operators depend on accurate rate calculation and real-time coordination between dispatchers, drivers, and customers. We engineer custom dispatch portals, automated freight calculators, and mobile driver applications that keep operations moving smoothly.",
    challenges: [
      "Manual calculation of freight and delivery quotes across varying weights, zones, and service speeds",
      "Lack of real-time communication and status updates between dispatchers and drivers in the field",
      "High volume of customer support calls asking for shipment status updates",
      "Fragmented record-keeping for manifests, delivery proofs, and client billing",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Automated Freight & Delivery Quotation Systems",
        description:
          "Rule-based rate calculators that generate instant shipping estimates based on distance, dimensions, weight, and service tier.",
      },
      {
        title: "Centralized Dispatch & Fleet Portals",
        description:
          "Web consoles for assigning loads, monitoring active deliveries, and managing client accounts.",
      },
      {
        title: "Driver & Field Operator Mobile Apps",
        description:
          "Cross-platform mobile apps for job acceptance, status updates, push notifications, and digital proof of delivery.",
      },
      {
        title: "Client Consignment Tracking Portals",
        description:
          "Self-service portals where commercial clients can book shipments, view live status milestones, and download invoices.",
      },
    ],
    capabilities: [
      "Real-Time Dispatch & Route Coordination",
      "Automated Freight & Distance Calculators",
      "Driver & Consignment Status Portals",
      "Push Notification & Status Alert Pipelines",
    ],
    recommendedServiceSlugs: [
      "quotation-systems",
      "mobile-app-development",
      "crm-portals",
      "database-api-development",
    ],
    suitableTechnologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Firebase / FCM",
      "PostgreSQL",
      "Node.js",
    ],
    iconName: "truck",
    accent: "cyan",
    href: "/industries/logistics",
  },
  {
    id: "professional-services",
    slug: "professional-services",
    title: "Professional Services",
    sectorTag: "B2B & CONSULTING",
    seoTitle: "Software Development for Professional Services & Consultancies",
    seoDescription:
      "Custom client portals, financial management desktop software, automated proposal estimators, and CRM systems for B2B & professional service firms.",
    heroSubtitle:
      "Elevate client onboarding, financial record-keeping, and service estimation with bespoke portals and desktop/web software.",
    description:
      "Client onboarding portals, automated proposal generators, and project tracking hubs for agencies, legal practices, financial advisors, and consultancies.",
    extendedOverview:
      "Consultancies, financial practices, agencies, and B2B service providers rely on structured client onboarding, accurate project estimation, and organized financial records. We engineer custom client portals, automated quotation wizards, and desktop or cloud financial management applications.",
    challenges: [
      "Slow, manual client onboarding and document collection across scattered email threads",
      "Time-consuming preparation of custom service proposals and project cost estimates",
      "Need for structured, local-first or cloud financial and ledger management software",
      "Lack of a unified portal where clients can view project milestones and deliverables",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Client Onboarding & Project Portals",
        description:
          "Branded client workspaces for intake questionnaires, document sharing, milestone tracking, and status updates.",
      },
      {
        title: "Desktop & Cloud Financial Management Tools",
        description:
          "Structured financial tracking and ledger applications (such as Electron + SQLite desktop suites or secure web apps).",
      },
      {
        title: "Interactive Service Scope & Quote Wizards",
        description:
          "Multi-step enquiry and estimation systems that qualify B2B leads and generate structured project briefs.",
      },
      {
        title: "AI-Assisted Document & Workflow Automation",
        description:
          "Automated intake summarization, lead routing, and CRM synchronization to reduce administrative overhead.",
      },
    ],
    capabilities: [
      "Client Onboarding & Document Portals",
      "Automated Estimation & Contract Workflows",
      "Resource & Retainer Management",
      "Structured Financial & Ledger Software",
    ],
    recommendedServiceSlugs: [
      "custom-software",
      "crm-portals",
      "quotation-systems",
      "business-websites",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Electron",
      "SQLite",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    iconName: "briefcase",
    accent: "blue",
    href: "/industries/professional-services",
  },
  {
    id: "startups-saas",
    slug: "saas-startups",
    title: "Startups & SaaS Businesses",
    sectorTag: "VENTURE & SAAS ENGINEERING",
    seoTitle: "SaaS & Startup Software Development — MVP to Scalable Architecture",
    seoDescription:
      "Full-stack MVP development, multi-tenant SaaS architecture, AI feature integration, and cross-platform web/mobile engineering for startups.",
    heroSubtitle:
      "Partner with a hands-on engineering team to architect, launch, and scale your custom SaaS platform, AI product, or cross-platform application.",
    description:
      "From rapid MVP engineering to multi-tenant production architectures, we partner with founders and product teams to launch, iterate, and scale category-defining software products.",
    extendedOverview:
      "Founders and product teams need an engineering partner that can move rapidly from product concept to a clean, maintainable production codebase. We architect full-stack SaaS web applications, cross-platform mobile apps, and AI-enabled software using modern, type-safe frameworks that scale without requiring a costly rewrite.",
    challenges: [
      "Turning a product vision into a well-architected, production-ready MVP on a predictable timeline",
      "Avoiding brittle no-code prototypes that break when real users and custom logic are introduced",
      "Implementing multi-tenant authentication, role permissions, subscription billing, and API security",
      "Integrating modern AI/LLM capabilities cleanly into core product workflows",
    ],
    solutionsWeCanDevelop: [
      {
        title: "Full-Stack SaaS MVP & Production Platforms",
        description:
          "End-to-end web applications built with Next.js, React, TypeScript, and PostgreSQL/Supabase ready for customer onboarding.",
      },
      {
        title: "AI-Native Product Features & Workflows",
        description:
          "Embedded LLM assistants, automated data processing pipelines, and intelligent workflow engines inside your SaaS product.",
      },
      {
        title: "Cross-Platform Mobile SaaS Companions",
        description:
          "Flutter or React Native iOS and Android apps synchronized with your core web platform and API layer.",
      },
      {
        title: "Multi-Tenant Database & API Infrastructure",
        description:
          "Secure database schemas, organization workspaces, RBAC permissions, and Stripe subscription webhooks.",
      },
    ],
    capabilities: [
      "Full-Stack MVP to Production Architecture",
      "Multi-Tenant Auth, Billing & Subscription Systems",
      "AI Feature Integration & Scalable Cloud APIs",
      "Cross-Platform Web, Desktop & Mobile Builds",
    ],
    recommendedServiceSlugs: [
      "web-app-development",
      "ai-automation",
      "database-api-development",
      "mobile-app-development",
    ],
    suitableTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Flutter / React Native",
      "Docker / AWS",
    ],
    iconName: "rocket",
    accent: "cyan",
    featured: true,
    href: "/industries/saas-startups",
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES_DATA.find((industry) => industry.slug === slug);
}
