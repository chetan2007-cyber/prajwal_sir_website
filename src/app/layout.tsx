import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SafetyBanner } from "@/components/layout/SafetyBanner";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SoundscapeController } from "@/components/audio/SoundscapeController";
import { SITE_CONFIG } from "@/lib/site-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.practitionerName} — Online Care Sanctuary`,
    template: `%s · ${SITE_CONFIG.practitionerName}`,
  },
  description:
    "Quiet, attentive online sessions rooted in warmth, clarity, and unhurried presence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable}`}
    >
      <body className="paper-grain min-h-screen flex flex-col bg-mist text-canopy antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SafetyBanner compact />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <SoundscapeController />
      </body>
    </html>
  );
}
