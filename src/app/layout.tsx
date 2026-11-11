import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "ThinkStack Developers | Think Beyond. Build Beyond.",
    template: "%s | ThinkStack Developers",
  },
  description:
    "ThinkStack Developers is a premium international software development agency engineering scalable web platforms, cloud architecture, and intelligent digital products.",
  keywords: [
    "ThinkStack Developers",
    "software development agency",
    "custom software engineering",
    "enterprise web development",
    "cloud architecture",
    "full-stack development",
  ],
  authors: [{ name: "ThinkStack Developers" }],
  creator: "ThinkStack Developers",
  publisher: "ThinkStack Developers",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ThinkStack Developers",
    title: "ThinkStack Developers | Think Beyond. Build Beyond.",
    description:
      "Think Beyond. Build Beyond. Premium international software development agency crafting custom digital products and scalable enterprise platforms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThinkStack Developers | Think Beyond. Build Beyond.",
    description:
      "Think Beyond. Build Beyond. Premium international software development agency.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="relative min-h-screen flex flex-col bg-brand-navy text-brand-white selection:bg-brand-blue/30 selection:text-brand-white">
        {/* Global Ambient Background System */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Soft Sky-Blue to Pearl Radial Wash */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(219,234,254,0.95),rgba(244,247,253,1))]" />

          {/* Soft Blue & Sky Ambient Orbs */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[860px] rounded-full bg-brand-blue/15 blur-[130px]" />
          <div className="absolute top-1/3 -right-48 h-[420px] w-[420px] rounded-full bg-brand-cyan/15 blur-[120px]" />
          <div className="absolute -bottom-48 -left-48 h-[460px] w-[460px] rounded-full bg-brand-blue/10 blur-[110px]" />

          {/* Architectural Grid Overlay */}
          <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_55%,transparent_100%)]" />
        </div>

        {/* Main Application Content */}
        <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
