import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const iosevkaCharon = localFont({
  src: [
    { path: "../public/fonts/IosevkaCharon-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/IosevkaCharon-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/IosevkaCharon-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-iosevka-charon",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const iosevkaCharonMono = localFont({
  src: [
    { path: "../public/fonts/IosevkaCharonMono-Medium.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-iosevka-charon-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smida.co"),
  title: {
    default: "Smida — Focus on what matters. Get more done.",
    template: "%s | Smida",
  },
  description:
    "Smida helps leadership teams turn strategy into measurable results through clarity, focus, ownership, and cadence.",
  keywords: [
    "transformation implementation",
    "strategy execution",
    "execution consulting",
    "leadership team effectiveness",
    "business transformation",
    "operating model",
    "transformation consulting",
  ],
  openGraph: {
    title: "Smida — Focus on what matters. Get more done.",
    description:
      "Smida helps leadership teams turn strategy into measurable results through clarity, focus, ownership, and cadence.",
    url: "https://smida.co",
    siteName: "Smida",
    locale: "en",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smida — Focus on what matters. Get more done.",
    description:
      "Smida helps leadership teams turn strategy into measurable results through clarity, focus, ownership, and cadence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Smida",
  url: "https://smida.co",
  logo: "https://smida.co/logos/Smida_blue.png",
  description:
    "Smida helps leadership teams turn strategy into measurable results through clarity, focus, ownership, and cadence.",
  sameAs: ["https://www.linkedin.com/company/smida-oy/"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Smida",
  url: "https://smida.co",
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "Smida",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${iosevkaCharon.variable} ${iosevkaCharonMono.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
