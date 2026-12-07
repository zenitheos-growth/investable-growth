import type { TestsResult } from "@/content/home";
import { StatusPill } from "./StatusPill";

// Green result panel: lemon label, large verdict, rows with hairline dividers.
// `aria-live="polite"` so the live result (step 5) is announced without moving focus.
export function ResultPanel({ result }: { result: TestsResult }) {
  return (
    <div
      aria-live="polite"
      className="rounded-calc bg-green px-5 py-5 text-paper lg:px-6"
    >
      <p className="t-label text-lemon">{result.eyebrow}</p>
      <p className="mt-1 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] lg:text-[40px]">
        {result.verdict}
      </p>
      <p className="mt-2 text-[17px] leading-[27px] text-paper/85">
        {result.summary}
      </p>

      <ul className="mt-4">
        {result.tests.map((test) => (
          <li
            key={test.label}
            className="flex min-h-[52px] items-center justify-between gap-4 border-b border-paper/15 py-2"
          >
            <span className="text-[17px]">{test.label}</span>
            <StatusPill status={test.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}
