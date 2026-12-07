import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { siteName, siteUrl } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Placeholder metadata until Francis confirms copy. Never mention Zenitheos here.
const description =
  "A free check of whether your ad spend has a case a funder would back: what each client costs, what it returns, and how fast the cash comes back.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Investable Growth: Are your ads investable?",
    template: "%s | Investable Growth",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    title: "Investable Growth: Are your ads investable?",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Investable Growth: Are your ads investable?",
    description,
  },
  // Coloured micro mark on a Ledger Green tile (paper coins, lemon ring), built from the kit's
  // favicon geometry. Visible on light and dark browser tabs.
  icons: {
    icon: [
      { url: "/brand/kit/favicon-colour.svg", type: "image/svg+xml" },
      { url: "/brand/kit/favicon-colour-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/kit/favicon-colour-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/kit/favicon-colour.ico", sizes: "any" },
    ],
    apple: "/brand/kit/apple-touch-icon-colour.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-green focus:px-5 focus:py-3 focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
