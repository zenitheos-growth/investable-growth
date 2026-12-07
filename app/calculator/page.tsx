import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investable Growth: the calculator",
  description:
    "Work out how many new clients your business can profitably win, serve and fund, and what that means for your ad budget.",
};

// Placeholder. The calculator itself is built in the next step.
export default function CalculatorPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-16 lg:px-16">
      <p className="t-label text-lemon-deep">Free ad investability check</p>
      <h1 className="t-h1 mt-4">The calculator</h1>
      <p className="mt-5 max-w-[560px] text-[17px] text-muted">
        The calculator is being built. It will appear here.
      </p>
    </main>
  );
}
