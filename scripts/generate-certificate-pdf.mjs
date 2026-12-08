import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "certificates");
const PDF_PATH = path.join(
  OUT_DIR,
  "Syed-Ali-Raza-Paid-Internship-Certificate.pdf"
);
const TMP_HTML = path.join(OUT_DIR, "_render-certificate.tmp.html");

const CERT = {
  id: "TSD-2026-FED-041",
  recipientName: "Syed Ali Raza",
  role: "Front-End Design Intern",
  specialization: "Front-End Design",
  internshipType: "Paid Internship",
  department: "UI/UX & Front-End Engineering Division",
  startDate: "April 1, 2026",
  endDate: "July 31, 2026",
  duration: "4 Months (April 2026 – July 2026)",
  issueDate: "August 1, 2026",
  performance: "Distinction (Outstanding Performance)",
  companyName: "ThinkStack Developers",
  tagline: "Think Beyond. Build Beyond.",
  website: "thinkstackdevelopers.tech",
  verificationUrl:
    "https://thinkstackdevelopers.tech/certificate-verification?id=TSD-2026-FED-041",
  verificationDisplayUrl: "thinkstackdevelopers.tech/certificate-verification",
  portfolio: "fiverr.com/webdreamscape",
  signatoryName: "AR Rehman",
  signatoryTitle: "Founder & Lead Software Architect",
  responsibilities: [
    "Designed and implemented responsive, mobile-first web interfaces and modular front-end UI components for production client platforms.",
    "Translated wireframes and visual design systems into pixel-accurate HTML5, CSS3, Tailwind CSS, and modern React/Next.js layouts.",
    "Enhanced cross-browser consistency, typography hierarchy, interactive micro-animations, and visual polish across desktop and mobile devices.",
    "Collaborated effectively in agile design reviews, Git version-control workflows, and iterative client delivery sprints.",
  ],
  skills: [
    "Front-End UI Design",
    "Responsive Web Layout",
    "HTML5 & Modern CSS3",
    "Tailwind CSS",
    "UI/UX Prototyping",
    "Component Architecture",
    "Cross-Device Optimization",
    "Git & Agile Workflow",
  ],
};

function findChromeExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("Could not locate Chrome or Edge executable for PDF rendering.");
}

async function generate() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const qrSvg = await QRCode.toString(CERT.verificationUrl, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "H",
    color: {
      dark: "#091428",
      light: "#FFFFFF",
    },
  });

  const thinkStackLogoSvg = `
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" class="logo-svg">
      <path d="M18 29.5L5.5 23.25L9.2 21.4L18 25.8L26.8 21.4L30.5 23.25L18 29.5Z" fill="#3B82F6" fill-opacity="0.95"/>
      <path d="M18 23L5.5 16.75L9.2 14.9L18 19.3L26.8 14.9L30.5 16.75L18 23Z" fill="#38BDF8"/>
      <path d="M18 6.5L30.5 12.75L18 19L5.5 12.75L18 6.5Z" stroke="#EAB308" stroke-width="2" stroke-linejoin="round" fill="rgba(56, 189, 248, 0.2)"/>
      <circle cx="18" cy="12.75" r="2.2" fill="#FFFFFF"/>
    </svg>
  `;

  const signatureSvg = `
    <svg viewBox="0 0 220 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="sig-svg">
      <path d="M14 48 C22 22, 34 8, 42 14 C48 19, 36 44, 32 48 M20 34 C30 31, 44 29, 54 27 M58 46 C62 28, 69 13, 76 15 C83 17, 79 30, 68 33 C76 34, 83 41, 90 46 M102 45 C106 29, 114 14, 122 16 C129 18, 125 30, 113 33 C121 34, 127 42, 134 45 C140 48, 146 35, 154 34 C160 33, 158 44, 166 43 C173 42, 178 32, 185 33 C192 34, 194 42, 206 39"
        stroke="#0B162C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 55 C68 51, 138 50, 204 53" stroke="#C89B3C" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;

  const officialSealSvg = `
    <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="seal-svg">
      <defs>
        <linearGradient id="goldRing" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F6D87A"/>
          <stop offset="50%" stop-color="#C89B3C"/>
          <stop offset="100%" stop-color="#8C6414"/>
        </linearGradient>
        <linearGradient id="navyCore" x1="15" y1="15" x2="125" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#142C5E"/>
          <stop offset="100%" stop-color="#071022"/>
        </linearGradient>
      </defs>
      <circle cx="70" cy="70" r="65" stroke="url(#goldRing)" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="70" cy="70" r="59" fill="url(#navyCore)" stroke="url(#goldRing)" stroke-width="3"/>
      <circle cx="70" cy="70" r="49" stroke="#F6D87A" stroke-opacity="0.55" stroke-width="1.2"/>
      <polygon points="70,29 73,37 81,37 74.5,41.8 77,49.5 70,44.8 63,49.5 65.5,41.8 59,37 67,37" fill="#F6D87A"/>
      <text x="70" y="65" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" letter-spacing="1.6">THINKSTACK</text>
      <text x="70" y="77" text-anchor="middle" fill="#38BDF8" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="700" letter-spacing="2.1">DEVELOPERS</text>
      <line x1="36" y1="84" x2="104" y2="84" stroke="#F6D87A" stroke-width="0.9" stroke-opacity="0.7"/>
      <text x="70" y="96" text-anchor="middle" fill="#F6D87A" font-family="Consolas, monospace" font-size="7.2" font-weight="700" letter-spacing="1.2">OFFICIAL SEAL</text>
      <text x="70" y="107" text-anchor="middle" fill="#CBD5E1" font-family="Consolas, monospace" font-size="6.8" font-weight="600" letter-spacing="1">VERIFIED 2026</text>
    </svg>
  `;

  const ribbonSealSvg = `
    <svg viewBox="0 0 150 172" fill="none" xmlns="http://www.w3.org/2000/svg" class="ribbon-seal-svg">
      <defs>
        <linearGradient id="goldRibbon" x1="0" y1="0" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FCE38A"/>
          <stop offset="48%" stop-color="#C89B3C"/>
          <stop offset="100%" stop-color="#8A6112"/>
        </linearGradient>
        <linearGradient id="navyMedal" x1="20" y1="15" x2="130" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#17346E"/>
          <stop offset="100%" stop-color="#071022"/>
        </linearGradient>
      </defs>
      <path d="M52 108 L36 164 L56 151 L70 166 L76 112 Z" fill="#132A56" stroke="#D4AF37" stroke-width="1.5"/>
      <path d="M98 108 L114 164 L94 151 L80 166 L74 112 Z" fill="#0B1A38" stroke="#D4AF37" stroke-width="1.5"/>
      <circle cx="75" cy="68" r="61" fill="url(#goldRibbon)"/>
      <circle cx="75" cy="68" r="55" fill="url(#navyMedal)" stroke="#FCE38A" stroke-width="1.8"/>
      <circle cx="75" cy="68" r="47" stroke="#D4AF37" stroke-width="1" stroke-dasharray="3 2.5"/>
      <polygon points="75,29 78.5,38 88,38 80.5,43.5 83.2,52.5 75,47 66.8,52.5 69.5,43.5 62,38 71.5,38" fill="#FCE38A"/>
      <text x="75" y="65" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" letter-spacing="1.6">THINKSTACK</text>
      <text x="75" y="76.5" text-anchor="middle" fill="#38BDF8" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="700" letter-spacing="2">DEVELOPERS</text>
      <line x1="42" y1="83" x2="108" y2="83" stroke="#FCE38A" stroke-width="0.9" stroke-opacity="0.7"/>
      <text x="75" y="95" text-anchor="middle" fill="#FCE38A" font-family="Consolas, monospace" font-size="7.2" font-weight="700" letter-spacing="1.3">AUTHENTICATED</text>
      <text x="75" y="105" text-anchor="middle" fill="#E2E8F0" font-family="Consolas, monospace" font-size="6.8" font-weight="600">PAID INTERNSHIP</text>
    </svg>
  `;

  const cornerOrnamentSvg = (posClass) => `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="corner-svg ${posClass}">
      <path d="M4 4 H74 V10 H10 V74 H4 Z" fill="#C89B3C"/>
      <path d="M14 14 H56 V17 H17 V56 H14 Z" fill="#0B1A38" fill-opacity="0.85"/>
      <rect x="22" y="22" width="8" height="8" transform="rotate(45 26 26)" fill="#C89B3C"/>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>ThinkStack Developers — Paid Internship Experience Letter & Certificate — ${CERT.recipientName}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    background: #ffffff;
    color: #0f172a;
  }

  .page {
    width: 210mm;
    height: 297mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #ffffff;
  }

  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* ==================== PAGE 1: EXPERIENCE LETTER ==================== */
  .letter-page {
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
  }

  .letter-watermark {
    position: absolute;
    top: 52%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 112mm;
    height: 112mm;
    opacity: 0.04;
    pointer-events: none;
    z-index: 0;
  }

  .letter-header {
    background: linear-gradient(135deg, #071022 0%, #10244a 55%, #09162e 100%);
    color: #ffffff;
    padding: 8.5mm 15mm 8mm 15mm;
    position: relative;
    z-index: 2;
  }

  .letter-header-accent {
    height: 1.8mm;
    background: linear-gradient(90deg, #b8860b 0%, #f7dc88 32%, #38bdf8 68%, #1d4ed8 100%);
    position: relative;
    z-index: 2;
  }

  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6mm;
  }

  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 3.5mm;
  }

  .logo-box {
    width: 12.5mm;
    height: 12.5mm;
    border-radius: 3.2mm;
    border: 1.5px solid rgba(234, 179, 8, 0.7);
    background: linear-gradient(145deg, #132c5e 0%, #071022 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  }

  .logo-svg {
    width: 8.5mm;
    height: 8.5mm;
  }

  .brand-name {
    font-size: 17.5pt;
    font-weight: 800;
    letter-spacing: -0.3px;
    line-height: 1.05;
  }

  .brand-name .cyan {
    color: #38bdf8;
  }

  .brand-sub {
    margin-top: 1mm;
    font-size: 7pt;
    font-weight: 700;
    letter-spacing: 2.3px;
    text-transform: uppercase;
    color: #f6d87a;
  }

  .company-meta {
    text-align: right;
    font-size: 7.7pt;
    line-height: 1.48;
    color: #cbd5e1;
    white-space: nowrap;
  }

  .company-meta .domain {
    font-family: Consolas, 'Courier New', monospace;
    font-size: 8.8pt;
    font-weight: 700;
    color: #ffffff;
  }

  .company-meta .link-cyan {
    color: #38bdf8;
    font-weight: 600;
  }

  .letter-body {
    flex: 1;
    padding: 6mm 15mm 5.5mm 15mm;
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
  }

  .ref-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 3.2mm;
    border-bottom: 1px solid #dbe4f3;
    font-size: 8.4pt;
    color: #334155;
  }

  .ref-strip strong {
    color: #0b162c;
    font-family: Consolas, 'Courier New', monospace;
  }

  .paid-pill {
    display: inline-block;
    padding: 1mm 3.4mm;
    border-radius: 99px;
    background: #fef9e7;
    border: 1px solid #d4af37;
    color: #8c6414;
    font-size: 7.2pt;
    font-weight: 800;
    letter-spacing: 1.3px;
    text-transform: uppercase;
  }

  .doc-title-block {
    text-align: center;
    margin: 4.2mm 0 4.2mm 0;
  }

  .doc-kicker {
    font-size: 7.5pt;
    font-weight: 800;
    letter-spacing: 2.2px;
    text-transform: uppercase;
    color: #0284c7;
  }

  .doc-main-title {
    margin-top: 1.2mm;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 15.5pt;
    font-weight: 700;
    letter-spacing: 1.1px;
    text-transform: uppercase;
    color: #091428;
  }

  .title-rule {
    width: 34mm;
    height: 0.65mm;
    margin: 2mm auto 0 auto;
    background: linear-gradient(90deg, transparent, #c89b3c, transparent);
  }

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2.5mm;
    margin-bottom: 4.5mm;
  }

  .summary-cell {
    background: #f4f8ff;
    border: 1px solid #d6e3f8;
    border-top: 2px solid #1d4ed8;
    border-radius: 2.2mm;
    padding: 2.2mm 2.8mm;
  }

  .summary-cell.gold-top {
    border-top-color: #c89b3c;
    background: #fffdf5;
    border-color: #eedc9f;
  }

  .summary-label {
    font-size: 6.4pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.9px;
    color: #64748b;
  }

  .summary-val {
    margin-top: 0.7mm;
    font-size: 8.4pt;
    font-weight: 700;
    color: #091428;
    line-height: 1.22;
  }

  .salutation {
    font-size: 9.4pt;
    font-weight: 800;
    letter-spacing: 1.1px;
    text-transform: uppercase;
    color: #091428;
    margin-bottom: 2.6mm;
  }

  .letter-text p {
    font-size: 9.1pt;
    line-height: 1.5;
    color: #1e293b;
    margin-bottom: 2.6mm;
    text-align: justify;
  }

  .letter-text strong {
    color: #091428;
    font-weight: 700;
  }

  .contrib-box {
    margin-top: 1mm;
    background: #f8fafd;
    border: 1px solid #d9e4f5;
    border-left: 3.5px solid #0284c7;
    border-radius: 2.4mm;
    padding: 3.2mm 4.5mm;
  }

  .contrib-title {
    font-size: 7.8pt;
    font-weight: 800;
    letter-spacing: 1.3px;
    text-transform: uppercase;
    color: #0b162c;
    margin-bottom: 2mm;
  }

  .contrib-list {
    list-style: none;
  }

  .contrib-list li {
    position: relative;
    padding-left: 4.2mm;
    font-size: 8.35pt;
    line-height: 1.42;
    color: #334155;
    margin-bottom: 1.3mm;
  }

  .contrib-list li:last-child {
    margin-bottom: 0;
  }

  .contrib-list li::before {
    content: "▸";
    position: absolute;
    left: 0;
    top: 0;
    color: #0284c7;
    font-weight: 800;
  }

  .skills-row {
    margin-top: 2.8mm;
    display: flex;
    flex-wrap: wrap;
    gap: 1.5mm;
  }

  .skill-chip {
    font-size: 7pt;
    font-weight: 700;
    color: #0f2550;
    background: #ebf3ff;
    border: 1px solid #bfd7fb;
    border-radius: 99px;
    padding: 0.7mm 2.6mm;
  }

  .letter-signoff {
    margin-top: auto;
    padding-top: 4mm;
    border-top: 1px solid #dbe4f3;
    display: grid;
    grid-template-columns: 1.05fr 0.75fr 1.2fr;
    align-items: end;
    gap: 3.5mm;
  }

  .sig-svg {
    width: 36mm;
    height: 10.5mm;
    display: block;
    margin-bottom: 1mm;
  }

  .sig-line {
    width: 44mm;
    height: 1px;
    background: #0b162c;
    margin-bottom: 1.2mm;
  }

  .sig-name {
    font-size: 10pt;
    font-weight: 800;
    color: #091428;
  }

  .sig-title {
    font-size: 7.8pt;
    color: #475569;
    margin-top: 0.4mm;
  }

  .sig-company {
    font-size: 7.8pt;
    font-weight: 700;
    color: #0284c7;
    margin-top: 0.4mm;
  }

  .seal-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .seal-svg {
    width: 26mm;
    height: 26mm;
  }

  .qr-card {
    display: flex;
    align-items: center;
    gap: 2.6mm;
    border: 1px solid #cbd9ef;
    background: #ffffff;
    border-radius: 2.5mm;
    padding: 2mm;
    box-shadow: 0 2px 8px rgba(9, 20, 40, 0.06);
  }

  .qr-box {
    width: 21mm;
    height: 21mm;
    flex-shrink: 0;
    border: 1px solid #e2e8f0;
    border-radius: 1.4mm;
    overflow: hidden;
    background: #ffffff;
  }

  .qr-box svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  .qr-meta {
    font-size: 6.7pt;
    line-height: 1.36;
    color: #475569;
  }

  .qr-meta .qr-heading {
    font-family: Consolas, monospace;
    font-size: 7.3pt;
    font-weight: 800;
    color: #091428;
    letter-spacing: 0.6px;
    text-transform: uppercase;
  }

  .qr-meta .qr-id {
    font-family: Consolas, monospace;
    font-weight: 700;
    color: #0284c7;
    margin: 0.5mm 0;
  }

  .qr-meta .qr-url {
    font-weight: 600;
    color: #1e293b;
    line-height: 1.28;
  }

  .letter-footer-bar {
    background: #091428;
    color: #94a3b8;
    padding: 2.8mm 15mm;
    font-size: 7pt;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 2;
  }

  .letter-footer-bar strong {
    color: #f6d87a;
  }

  /* ==================== PAGE 2: HEAVY CERTIFICATE ==================== */
  .cert-page {
    background: #081226;
    padding: 8.5mm;
    display: flex;
  }

  .cert-gold-shell {
    flex: 1;
    border: 2.2px solid #d4af37;
    background: linear-gradient(160deg, #fffdf9 0%, #ffffff 48%, #f2f7ff 100%);
    padding: 3.5mm;
    display: flex;
    position: relative;
  }

  .cert-navy-inner {
    flex: 1;
    border: 3.5px solid #0b1a38;
    position: relative;
    padding: 10mm 12mm 9mm 12mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }

  .cert-fine-gold-frame {
    position: absolute;
    inset: 2.8mm;
    border: 1.2px solid rgba(200, 155, 60, 0.72);
    pointer-events: none;
    z-index: 1;
  }

  .cert-bg-grid {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.08) 0%, transparent 55%),
      linear-gradient(to right, rgba(11, 26, 56, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(11, 26, 56, 0.03) 1px, transparent 1px);
    background-size: 100% 100%, 9mm 9mm, 9mm 9mm;
    pointer-events: none;
    z-index: 0;
  }

  .cert-watermark {
    position: absolute;
    top: 48%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 118mm;
    height: 118mm;
    opacity: 0.045;
    pointer-events: none;
    z-index: 0;
  }

  .corner-svg {
    position: absolute;
    width: 16mm;
    height: 16mm;
    z-index: 2;
    pointer-events: none;
  }
  .corner-tl { top: 4mm; left: 4mm; }
  .corner-tr { top: 4mm; right: 4mm; transform: scaleX(-1); }
  .corner-bl { bottom: 4mm; left: 4mm; transform: scaleY(-1); }
  .corner-br { bottom: 4mm; right: 4mm; transform: scale(-1); }

  .cert-top {
    position: relative;
    z-index: 3;
    text-align: center;
    padding-top: 2mm;
  }

  .cert-crest-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4mm;
  }

  .cert-logo-box {
    width: 15mm;
    height: 15mm;
    border-radius: 3.8mm;
    border: 1.8px solid #d4af37;
    background: linear-gradient(145deg, #132c5e 0%, #071022 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 18px rgba(9, 20, 40, 0.25);
  }

  .cert-brand-text {
    text-align: left;
  }

  .cert-brand-title {
    font-size: 20pt;
    font-weight: 800;
    color: #091428;
    letter-spacing: -0.2px;
    line-height: 1.05;
  }

  .cert-brand-title span {
    color: #0284c7;
  }

  .cert-brand-tagline {
    margin-top: 1mm;
    font-size: 7.5pt;
    font-weight: 800;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #9e7215;
  }

  .cert-ref-pill {
    margin-top: 4.5mm;
    display: inline-flex;
    align-items: center;
    gap: 3mm;
    padding: 1.5mm 5mm;
    border-radius: 99px;
    background: #091428;
    border: 1px solid #d4af37;
    color: #f6d87a;
    font-family: Consolas, monospace;
    font-size: 7.8pt;
    font-weight: 700;
    letter-spacing: 1.6px;
    text-transform: uppercase;
  }

  .cert-center {
    position: relative;
    z-index: 3;
    text-align: center;
    padding: 2mm 4mm;
  }

  .cert-heading-big {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 33pt;
    font-weight: 700;
    letter-spacing: 4.5px;
    color: #091428;
    line-height: 1.05;
  }

  .cert-heading-sub {
    margin-top: 2mm;
    font-size: 11pt;
    font-weight: 800;
    letter-spacing: 3.4px;
    text-transform: uppercase;
    color: #0284c7;
  }

  .gold-divider {
    margin: 5mm auto;
    width: 78mm;
    height: 1.4px;
    background: linear-gradient(90deg, transparent 0%, #c89b3c 25%, #f3d274 50%, #c89b3c 75%, transparent 100%);
    position: relative;
  }

  .gold-divider::after {
    content: "◆";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background: #ffffff;
    padding: 0 2.5mm;
    color: #c89b3c;
    font-size: 9pt;
  }

  .cert-presented {
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 2.8px;
    text-transform: uppercase;
    color: #64748b;
  }

  .cert-recipient-name {
    margin: 4mm auto 2mm auto;
    display: inline-block;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 34pt;
    font-weight: 700;
    font-style: italic;
    color: #091428;
    padding: 0 10mm 2.5mm 10mm;
    border-bottom: 2.2px solid #c89b3c;
    line-height: 1.1;
  }

  .cert-role-ribbon {
    margin-top: 3.5mm;
    display: inline-block;
    background: linear-gradient(90deg, #0b1a38 0%, #15336c 50%, #0b1a38 100%);
    color: #ffffff;
    border: 1px solid #d4af37;
    border-radius: 2mm;
    padding: 1.8mm 6.5mm;
    font-size: 9.2pt;
    font-weight: 700;
    letter-spacing: 1.6px;
    text-transform: uppercase;
  }

  .cert-role-ribbon span {
    color: #f6d87a;
  }

  .cert-statement {
    margin: 5.5mm auto 0 auto;
    max-width: 152mm;
    font-size: 10.2pt;
    line-height: 1.68;
    color: #1e293b;
  }

  .cert-statement strong {
    color: #091428;
    font-weight: 700;
  }

  .cert-metrics-bar {
    margin: 6.5mm auto 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3.5mm;
    max-width: 158mm;
  }

  .cert-metric-box {
    background: #ffffff;
    border: 1px solid #d6e2f5;
    border-top: 2.5px solid #0b1a38;
    border-radius: 2.5mm;
    padding: 3mm 3.5mm;
  }

  .cert-metric-box.accent-gold {
    border-top-color: #c89b3c;
    background: #fffdf6;
    border-color: #ebda9c;
  }

  .cert-metric-label {
    font-size: 6.8pt;
    font-weight: 800;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: #64748b;
  }

  .cert-metric-val {
    margin-top: 1mm;
    font-size: 9.2pt;
    font-weight: 800;
    color: #091428;
  }

  .cert-skills-wrap {
    margin-top: 5mm;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2mm;
  }

  .cert-skill-pill {
    font-size: 7.5pt;
    font-weight: 700;
    color: #0b1a38;
    background: #f1f6fe;
    border: 1px solid #c7daf8;
    border-radius: 99px;
    padding: 1mm 3.4mm;
  }

  .cert-bottom {
    position: relative;
    z-index: 3;
    border-top: 1px solid #d7e2f2;
    padding-top: 5.5mm;
    display: grid;
    grid-template-columns: 1.05fr 0.9fr 1.15fr;
    align-items: end;
    gap: 4mm;
  }

  .cert-sig-col {
    text-align: left;
  }

  .cert-seal-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .ribbon-seal-svg {
    width: 31mm;
    height: 35.5mm;
    margin-bottom: 1mm;
  }

  .cert-issue-date {
    font-family: Consolas, monospace;
    font-size: 7.4pt;
    font-weight: 700;
    color: #475569;
    letter-spacing: 0.6px;
  }

  .cert-qr-col {
    display: flex;
    justify-content: flex-end;
  }

  .cert-qr-card {
    display: flex;
    align-items: center;
    gap: 2.8mm;
    border: 1.2px solid #c89b3c;
    background: #ffffff;
    border-radius: 2.8mm;
    padding: 2.2mm;
    box-shadow: 0 4px 12px rgba(9, 20, 40, 0.08);
  }

  .cert-footer-note {
    position: relative;
    z-index: 3;
    margin-top: 3mm;
    text-align: center;
    font-family: Consolas, monospace;
    font-size: 7.2pt;
    color: #475569;
    letter-spacing: 0.4px;
  }

  .cert-footer-note strong {
    color: #091428;
  }
</style>
</head>
<body>

  <!-- ==================== PAGE 1: PAID INTERNSHIP EXPERIENCE LETTER ==================== -->
  <section class="page letter-page">
    <div class="letter-watermark">${thinkStackLogoSvg}</div>

    <header class="letter-header">
      <div class="header-row">
        <div class="brand-lockup">
          <div class="logo-box">${thinkStackLogoSvg}</div>
          <div>
            <div class="brand-name">Think<span class="cyan">Stack</span> Developers</div>
            <div class="brand-sub">${CERT.tagline}</div>
          </div>
        </div>
        <div class="company-meta">
          <div class="domain">${CERT.website}</div>
          <div>International Software Development &amp; UI Engineering</div>
          <div class="link-cyan">Verify Online: ${CERT.verificationDisplayUrl}</div>
          <div>Verified Agency Portfolio: ${CERT.portfolio}</div>
        </div>
      </div>
    </header>
    <div class="letter-header-accent"></div>

    <main class="letter-body">
      <div class="ref-strip">
        <div>Reference No: <strong>${CERT.id}</strong></div>
        <span class="paid-pill">Official Paid Internship Letter</span>
        <div>Issue Date: <strong>${CERT.issueDate}</strong></div>
      </div>

      <div class="doc-title-block">
        <div class="doc-kicker">ThinkStack Developers • Human Resources &amp; Engineering</div>
        <h1 class="doc-main-title">Paid Internship Experience Letter</h1>
        <div class="title-rule"></div>
      </div>

      <div class="summary-grid">
        <div class="summary-cell">
          <div class="summary-label">Intern Name</div>
          <div class="summary-val">${CERT.recipientName}</div>
        </div>
        <div class="summary-cell">
          <div class="summary-label">Designation</div>
          <div class="summary-val">${CERT.role}</div>
        </div>
        <div class="summary-cell gold-top">
          <div class="summary-label">Engagement Type</div>
          <div class="summary-val">${CERT.internshipType}</div>
        </div>
        <div class="summary-cell">
          <div class="summary-label">Tenure (4 Months)</div>
          <div class="summary-val">${CERT.startDate} – ${CERT.endDate}</div>
        </div>
      </div>

      <div class="salutation">To Whom It May Concern,</div>

      <div class="letter-text">
        <p>
          This is to formally certify that <strong>${CERT.recipientName}</strong> successfully completed a
          <strong>4-Month Paid Internship</strong> with <strong>${CERT.companyName}</strong> in the capacity of
          <strong>${CERT.role}</strong> within our <strong>${CERT.department}</strong>, serving from
          <strong>${CERT.startDate}</strong> through <strong>${CERT.endDate}</strong>.
        </p>
        <p>
          During his paid tenure at ${CERT.companyName}, ${CERT.recipientName} actively contributed to production client web
          interfaces, modern responsive layouts, landing page architectures, and reusable front-end component libraries. He
          consistently translated UI/UX concepts into clean, mobile-first, cross-browser web interfaces with impressive visual
          hierarchy and engineering precision.
        </p>
        <p>
          Throughout the four-month paid internship, ${CERT.recipientName} demonstrated outstanding professionalism,
          dependability on sprint milestones, strong creative design intuition, and constructive collaboration with our
          full-stack engineering team. His overall performance has been evaluated as
          <strong>${CERT.performance}</strong>.
        </p>
        <p>
          We proudly issue this official Paid Internship Experience Letter and accompanying Certificate of Completion in
          recognition of his verified contributions and strongly recommend him for future front-end design and web engineering
          opportunities.
        </p>
      </div>

      <div class="contrib-box">
        <div class="contrib-title">Verified Key Contributions &amp; Technical Responsibilities</div>
        <ul class="contrib-list">
          ${CERT.responsibilities.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div class="skills-row">
          ${CERT.skills.map((skill) => `<span class="skill-chip">${skill}</span>`).join("")}
        </div>
      </div>

      <div class="letter-signoff">
        <div>
          <div style="font-size: 7.4pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b; margin-bottom: 1.5mm;">
            Authorized Signatory
          </div>
          ${signatureSvg}
          <div class="sig-line"></div>
          <div class="sig-name">${CERT.signatoryName}</div>
          <div class="sig-title">${CERT.signatoryTitle}</div>
          <div class="sig-company">${CERT.companyName}</div>
        </div>

        <div class="seal-wrap">
          ${officialSealSvg}
        </div>

        <div>
          <div class="qr-card">
            <div class="qr-box">${qrSvg}</div>
            <div class="qr-meta">
              <div class="qr-heading">Scan to Verify</div>
              <div class="qr-id">ID: ${CERT.id}</div>
              <div class="qr-url">thinkstackdevelopers.tech<br/>/certificate-verification</div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="letter-footer-bar">
      <span><strong>${CERT.companyName}</strong> • ${CERT.tagline}</span>
      <span>Authentic Electronic Record • Ref: <strong>${CERT.id}</strong></span>
      <span>${CERT.website}</span>
    </footer>
  </section>

  <!-- ==================== PAGE 2: HEAVY EXECUTIVE CERTIFICATE ==================== -->
  <section class="page cert-page">
    <div class="cert-gold-shell">
      <div class="cert-navy-inner">
        <div class="cert-fine-gold-frame"></div>
        <div class="cert-bg-grid"></div>
        <div class="cert-watermark">${thinkStackLogoSvg}</div>

        ${cornerOrnamentSvg("corner-tl")}
        ${cornerOrnamentSvg("corner-tr")}
        ${cornerOrnamentSvg("corner-bl")}
        ${cornerOrnamentSvg("corner-br")}

        <header class="cert-top">
          <div class="cert-crest-row">
            <div class="cert-logo-box">${thinkStackLogoSvg}</div>
            <div class="cert-brand-text">
              <div class="cert-brand-title">Think<span>Stack</span> Developers</div>
              <div class="cert-brand-tagline">${CERT.tagline}</div>
            </div>
          </div>
          <div class="cert-ref-pill">
            <span>Official Paid Internship Credential</span>
            <span>•</span>
            <span>ID: ${CERT.id}</span>
          </div>
        </header>

        <main class="cert-center">
          <div class="cert-heading-big">CERTIFICATE</div>
          <div class="cert-heading-sub">Of Paid Internship Completion &amp; Experience</div>
          <div class="gold-divider"></div>

          <div class="cert-presented">This Official Certificate Is Proudly Presented To</div>
          <div class="cert-recipient-name">${CERT.recipientName}</div>

          <div>
            <span class="cert-role-ribbon">
              ${CERT.specialization} <span>•</span> 4-Month ${CERT.internshipType}
            </span>
          </div>

          <p class="cert-statement">
            In formal recognition of successfully completing a <strong>4-Month Paid Internship</strong> in
            <strong>${CERT.specialization}</strong> at <strong>${CERT.companyName}</strong> from
            <strong>${CERT.startDate}</strong> to <strong>${CERT.endDate}</strong>. Throughout his engagement in the
            <strong>${CERT.department}</strong>, he demonstrated exemplary front-end UI design skills, responsive
            layout craftsmanship, and dependable professional delivery, earning a rating of
            <strong>${CERT.performance}</strong>.
          </p>

          <div class="cert-metrics-bar">
            <div class="cert-metric-box accent-gold">
              <div class="cert-metric-label">Program Status</div>
              <div class="cert-metric-val">Paid Internship</div>
            </div>
            <div class="cert-metric-box">
              <div class="cert-metric-label">Verified Duration</div>
              <div class="cert-metric-val">Apr – Jul 2026 (4 Months)</div>
            </div>
            <div class="cert-metric-box">
              <div class="cert-metric-label">Technical Track</div>
              <div class="cert-metric-val">Front-End Design</div>
            </div>
          </div>

          <div class="cert-skills-wrap">
            ${CERT.skills.map((skill) => `<span class="cert-skill-pill">${skill}</span>`).join("")}
          </div>
        </main>

        <div>
          <div class="cert-bottom">
            <div class="cert-sig-col">
              ${signatureSvg}
              <div class="sig-line"></div>
              <div class="sig-name">${CERT.signatoryName}</div>
              <div class="sig-title">${CERT.signatoryTitle}</div>
              <div class="sig-company">${CERT.companyName}</div>
              <div class="cert-issue-date" style="margin-top: 1.5mm;">Issued: ${CERT.issueDate}</div>
            </div>

            <div class="cert-seal-col">
              ${ribbonSealSvg}
            </div>

            <div class="cert-qr-col">
              <div class="cert-qr-card">
                <div class="qr-box">${qrSvg}</div>
                <div class="qr-meta">
                  <div class="qr-heading">Scan to Verify</div>
                  <div class="qr-id">${CERT.id}</div>
                  <div>Official Registry:</div>
                  <div class="qr-url">thinkstackdevelopers.tech<br/>/certificate-verification</div>
                </div>
              </div>
            </div>
          </div>

          <div class="cert-footer-note">
            Verify online: <strong>https://${CERT.verificationDisplayUrl}?id=${CERT.id}</strong> • <strong>${CERT.companyName}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>

</body>
</html>`;

  fs.writeFileSync(TMP_HTML, html, "utf8");

  const chromePath = findChromeExecutable();
  const fileUrl = `file:///${TMP_HTML.replace(/\\/g, "/")}`;

  execFileSync(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--allow-file-access-from-files",
      "--no-pdf-header-footer",
      `--print-to-pdf=${PDF_PATH}`,
      fileUrl,
    ],
    { stdio: "inherit" }
  );

  // Clean up temporary HTML file
  fs.rmSync(TMP_HTML, { force: true });

  const stats = fs.statSync(PDF_PATH);
  console.log(
    `Generated PDF successfully: ${PDF_PATH} (${Math.round(stats.size / 1024)} KB)`
  );
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
