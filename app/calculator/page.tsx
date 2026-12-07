import type { Metadata } from "next";
import { CalculatorApp } from "@/components/calculator/CalculatorApp";
import { pageCopy } from "@/content/calculator";

export const metadata: Metadata = {
  title: "The ad investability calculator",
  description:
    "Work out how many new clients your business can profitably win, serve and fund, and what that means for your ad budget.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    type: "website",
    siteName: "Investable Growth",
    locale: "en_US",
    title: "The ad investability calculator | Investable Growth",
    description:
      "Work out how many new clients your business can profitably win, serve and fund, and what that means for your ad budget.",
    url: "/calculator",
  },
  twitter: {
    card: "summary_large_image",
    title: "The ad investability calculator | Investable Growth",
    description:
      "Work out how many new clients your business can profitably win, serve and fund, and what that means for your ad budget.",
  },
};

export default function CalculatorPage() {
  return (
    <main id="main" className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 lg:px-16 lg:pb-24 lg:pt-10">
      <div className="mb-10 max-w-[720px] px-1 lg:mb-14 lg:px-0">
        <p className="t-label text-lemon-deep">{pageCopy.label}</p>
        <h1 className="t-h1 mt-4 !text-[36px] !leading-[1.05] lg:!text-[56px]">
          {pageCopy.headline}
        </h1>
        <p className="mt-5 text-[17px] leading-[27px] text-muted lg:text-[19px] lg:leading-[30px]">
          {pageCopy.intro}
        </p>
        <p className="t-small mt-3 font-semibold text-green">{pageCopy.privacy}</p>
      </div>
      <CalculatorApp />
    </main>
  );
}
