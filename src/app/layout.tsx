import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari, Sora } from "next/font/google";

import { Providers } from "@/components/providers";
import { site } from "@/config/site";

import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Learn • Explore • Achieve`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Navira International School",
    "international school India",
    "early years",
    "pre-primary",
    "primary school",
    "secondary school",
    "admissions",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Where Curiosity Becomes a Journey`,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#071B3A",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${inter.variable} ${devanagari.variable}`}>
      <body className="min-h-dvh bg-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
