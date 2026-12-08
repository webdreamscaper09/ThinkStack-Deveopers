export interface CertificateRecord {
  id: string;
  recipientName: string;
  documentType: string;
  internshipType: "Paid Internship";
  role: string;
  department: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  issueDate: string;
  status: "Verified & Active";
  performanceGrade: string;
  workMode: string;
  issuingCompany: {
    name: string;
    tagline: string;
    website: string;
    verificationBaseUrl: string;
    portfolioUrl: string;
    signatoryName: string;
    signatoryTitle: string;
  };
  summary: string;
  letterParagraphs: string[];
  keyResponsibilities: string[];
  skillsVerified: string[];
  pdfPath: string;
  pdfFileName: string;
}

export const COMPANY_CREDENTIAL_META = {
  name: "ThinkStack Developers",
  tagline: "Think Beyond. Build Beyond.",
  website: "https://thinkstackdevelopers.tech",
  verificationBaseUrl:
    "https://thinkstackdevelopers.tech/certificate-verification",
  portfolioUrl: "https://www.fiverr.com/webdreamscape",
  signatoryName: "AR Rehman",
  signatoryTitle: "Founder & Lead Software Architect",
} as const;

export const CERTIFICATES_REGISTRY: CertificateRecord[] = [
  {
    id: "TSD-2026-FED-041",
    recipientName: "Syed Ali Raza",
    documentType: "Paid Internship Experience Letter & Certificate",
    internshipType: "Paid Internship",
    role: "Front-End Design Intern",
    department: "UI/UX & Front-End Engineering Division",
    startDate: "April 1, 2026",
    endDate: "July 31, 2026",
    durationLabel: "4 Months (April 2026 – July 2026)",
    issueDate: "August 1, 2026",
    status: "Verified & Active",
    performanceGrade: "Distinction (Outstanding Performance)",
    workMode: "Paid Stipend-Based Engineering Internship",
    issuingCompany: { ...COMPANY_CREDENTIAL_META },
    summary:
      "Successfully completed a 4-month Paid Front-End Design Internship at ThinkStack Developers from April 1, 2026 to July 31, 2026, demonstrating strong visual craft, responsive interface architecture, and dependable production delivery.",
    letterParagraphs: [
      "This is to formally certify that Syed Ali Raza successfully completed his 4-month Paid Internship with ThinkStack Developers as a Front-End Design Intern in our UI/UX & Front-End Engineering Division from April 1, 2026 to July 31, 2026.",
      "Throughout his paid tenure with the company, Syed Ali Raza actively contributed to production client web interfaces, responsive design systems, landing page architectures, and component libraries. He translated high-fidelity design concepts into clean, mobile-first, accessible front-end layouts with notable precision and attention to visual hierarchy.",
      "Syed Ali Raza consistently exhibited professionalism, strong design sensibility, punctuality in sprint milestones, and collaborative problem-solving alongside our senior engineers. His dedication and technical growth made him a valued contributor to our delivery team.",
      "We hereby issue this official Paid Internship Experience Letter and Certificate of Completion in recognition of his verified contributions and wish him continued excellence in his professional front-end engineering and design career.",
    ],
    keyResponsibilities: [
      "Designed and implemented responsive, mobile-first web interfaces and modular front-end UI components for client platforms.",
      "Translated wireframes and visual design specifications into pixel-accurate HTML5, CSS3, Tailwind CSS, and modern React/Next.js layouts.",
      "Improved cross-browser layout consistency, typography hierarchy, interactive hover states, and visual polish across desktop and mobile viewports.",
      "Collaborated in agile design reviews, Git version-control workflows, and iterative UI refinements to meet client delivery standards.",
    ],
    skillsVerified: [
      "Front-End UI Design",
      "Responsive Web Layout",
      "HTML5 & Modern CSS3",
      "Tailwind CSS",
      "UI/UX Prototyping",
      "Component Architecture",
      "Cross-Device Optimization",
      "Git & Agile Workflow",
    ],
    pdfPath: "/certificates/Syed-Ali-Raza-Paid-Internship-Certificate.pdf",
    pdfFileName: "Syed-Ali-Raza-Paid-Internship-Certificate.pdf",
  },
];

export function normalizeCertificateId(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function findCertificateById(
  rawId: string | null | undefined
): CertificateRecord | null {
  if (!rawId) return null;
  const normalized = normalizeCertificateId(rawId);
  if (!normalized) return null;
  return (
    CERTIFICATES_REGISTRY.find(
      (cert) => normalizeCertificateId(cert.id) === normalized
    ) ?? null
  );
}

export function getCertificateVerificationUrl(certId: string): string {
  return `${COMPANY_CREDENTIAL_META.verificationBaseUrl}?id=${encodeURIComponent(certId)}`;
}
