export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  category: "Services & Scope" | "Process & Pricing" | "Technology & Ownership";
}

export const FAQS_DATA: FaqItem[] = [
  {
    id: "faq-services",
    number: "01",
    question: "What services does ThinkStack Developers offer?",
    answer:
      "We engineer end-to-end digital solutions including AI automation and intelligent workflows, custom web applications, CRM and internal business management portals, iOS and Android mobile applications, corporate websites and e-commerce platforms, database architecture and API development, dynamic quotation/estimation engines, and bespoke enterprise software.",
    category: "Services & Scope",
  },
  {
    id: "faq-start-project",
    number: "02",
    question: "How do I start a project?",
    answer:
      "You can start immediately using our interactive Smart Project Enquiry Wizard below. Simply select your required service, target budget range, preferred timeline, and key project details. Our engineering team reviews your structured brief to prepare an architectural recommendation and milestone plan.",
    category: "Process & Pricing",
  },
  {
    id: "faq-pricing",
    number: "03",
    question: "How is project pricing determined?",
    answer:
      "Project pricing is based on technical complexity, number of user roles and modules, third-party API or AI integrations, data migration requirements, and target delivery timeline. We provide transparent, milestone-based proposals with clear deliverables before any development begins.",
    category: "Process & Pricing",
  },
  {
    id: "faq-timeline",
    number: "04",
    question: "How long does development take?",
    answer:
      "Timelines depend on project scope. Focused business websites, automation workflows, or quotation tools typically take 2 to 4 weeks, while comprehensive custom web applications, multi-role CRMs, and cross-platform mobile apps generally range from 1 to 3+ months with regular staging previews.",
    category: "Process & Pricing",
  },
  {
    id: "faq-custom-apps",
    number: "05",
    question: "Can you build fully customized applications?",
    answer:
      "Yes. Custom-built engineering is our core specialty. Rather than forcing your business into restrictive off-the-shelf templates, we architect bespoke databases, user interfaces, and business logic tailored specifically around your operational workflows.",
    category: "Services & Scope",
  },
  {
    id: "faq-maintenance",
    number: "06",
    question: "Do you provide ongoing maintenance?",
    answer:
      "Yes. After production deployment, we offer ongoing technical support, dependency updates, performance monitoring, database optimization, and iterative feature development so your software continues to scale reliably alongside your business.",
    category: "Technology & Ownership",
  },
  {
    id: "faq-technologies",
    number: "07",
    question: "Which technologies do you work with?",
    answer:
      "We work with modern, production-proven stacks across every layer: React, Next.js, TypeScript, JavaScript, and Tailwind CSS for frontend; Node.js, Express.js, PHP, .NET, and ASP.NET for backend; Flutter and React Native (Expo) for mobile; PostgreSQL, MySQL, SQL Server, MongoDB, Firebase, and Supabase for data; plus AWS, Docker, and Cloudflare.",
    category: "Technology & Ownership",
  },
  {
    id: "faq-ai-automation",
    number: "08",
    question: "Can you integrate AI and automation?",
    answer:
      "Absolutely. We integrate intelligent LLM workflows, automated lead and document processing, dynamic rule-based pricing engines, and third-party webhook orchestration into both new applications and existing business software.",
    category: "Services & Scope",
  },
  {
    id: "faq-ownership",
    number: "09",
    question: "Will I own my completed software?",
    answer:
      "Yes. Upon project completion and final milestone settlement, you receive full ownership of the custom source code, database schemas, and architectural documentation developed for your project.",
    category: "Technology & Ownership",
  },
  {
    id: "faq-international",
    number: "10",
    question: "Do you work with international clients?",
    answer:
      "Yes. ThinkStack Developers partners with clients worldwide. We use structured milestone tracking, asynchronous progress updates, interactive staging environments, and scheduled consultations to collaborate seamlessly across time zones.",
    category: "Process & Pricing",
  },
];
