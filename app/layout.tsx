import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Placeholder metadata until Francis confirms copy. Never mention Zenitheos here.
export const metadata: Metadata = {
  title: "Investable Growth: Are your ads investable?",
  description:
    "A free check of whether your ad spend has a case a funder would back: what each client costs, what it returns, and how fast the cash comes back.",
  icons: {
    icon: [
      { url: "/brand/kit/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/kit/favicon.ico", sizes: "any" },
    ],
    apple: "/brand/kit/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen">
        <Header />
        {children}
      </body>
    </html>
  );
}
