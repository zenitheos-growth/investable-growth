"use client";

import { useState } from "react";
import type { CalculationResult } from "@/lib/calculators";
import {
  constraintLabels,
  scenarioLabels,
  warningText,
} from "@/content/calculator";
import { disclaimer } from "@/content/home";
import { money, num } from "./format";
import { ReportCta } from "./ReportCta";
import { explanationFor, headingFor, summaryText } from "./summaryText";

type Assumption = { label: string; value: string };

type Props = {
  result: CalculationResult;
  assumptions: Assumption[];
  scenarioNote: string;
};

export function ResultView({ result, assumptions, scenarioNote }: Props) {
  return (
    <div>
      {/* aria-live so the result is announced as it updates, without moving focus */}
      <div aria-live="polite" className="rounded-calc bg-green p-6 text-paper lg:p-7">
        {result.status === "ok" ? <Ready result={result} /> : <Waiting count={result.issues.length} />}
      </div>

      {result.status === "ok" && (
        <>
          <ReportCta />
          <CopyButton text={summaryText(result)} />
        </>
      )}

      <details className="group mt-4 rounded-card border border-line bg-white px-4 open:pb-4">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-green [&::-webkit-details-marker]:hidden">
          Show my assumptions
          <span
            aria-hidden="true"
            className="shrink-0 text-[24px] font-normal leading-none transition-transform duration-200 ease-out group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="t-small mt-3 space-y-4 text-ink">
          <p>{scenarioNote}</p>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
            {assumptions.map((a) => (
              <div key={a.label} className="contents">
                <dt className="text-muted">{a.label}</dt>
                <dd className="text-right font-medium">{a.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            <li>Contribution is price less refunds less fulfilment cost. It does not include ad spend.</li>
            <li>
              What each client can afford to cost to win is contribution times the share you keep
              after CAC.
            </li>
            <li>Payback counts 30-day months from first contact and uses one sale only.</li>
            <li>Repeat purchases are shown separately and are never counted as cash today.</li>
            <li>
              Growth is limited by the lowest of three limits: cost to win a client, delivery
              capacity and cash after the reserve.
            </li>
            <li>All amounts are in US dollars.</li>
          </ul>
        </div>
      </details>

      <p className="t-small mt-4 text-muted">{disclaimer}</p>
    </div>
  );
}

function Waiting({ count }: { count: number }) {
  return (
    <>
      <p className="t-label text-lemon">Your result</p>
      <p className="mt-2 text-[28px] font-bold leading-[1.1] tracking-[-0.02em]">
        Your result appears here
      </p>
      <p className="mt-3 text-[17px] text-paper/85">
        {count === 1
          ? "One answer is still needed."
          : `${count} answers are still needed.`}{" "}
        Fill in the questions and the result updates as you type.
      </p>
    </>
  );
}

function Ready({ result: r }: { result: Extract<CalculationResult, { status: "ok" }> }) {
  const e = r.economics;
  const c = r.ceilings;

  const ceilingRows = [
    {
      key: "economic" as const,
      value: c.economic >= 1 ? `${num(c.economic, 2)}x headroom` : "Above the limit",
    },
    { key: "operational" as const, value: `${num(c.operational, 1)} new clients a month` },
    { key: "financial" as const, value: `${num(c.financial, 1)} new clients a month` },
  ];

  return (
    <>
      <p className="t-label text-lemon">Your result: {scenarioLabels[r.scenario]}</p>
      <h2 className="mt-2 text-[28px] font-bold leading-[1.1] tracking-[-0.02em] !text-paper lg:text-[32px]">
        {headingFor(r)}
      </h2>
      <p className="mt-3 text-[17px] leading-[27px] text-paper/85">{explanationFor(r)}</p>

      <div className="mt-6 border-t border-paper/15 pt-5">
        <p className="text-[15px] text-paper/80">Recommended monthly media budget</p>
        <p className="mt-1 text-[40px] font-bold leading-none tracking-[-0.03em]">
          {money(r.plan.mediaBudget)}
        </p>
        <p className="mt-2 text-[15px] text-paper/80">
          for {r.ceilings.immediate} new {r.ceilings.immediate === 1 ? "client" : "clients"} a month
        </p>
      </div>

      <dl className="mt-5">
        <Row label="Contribution per client" value={money(e.contribution)} />
        <Row
          label="Cost to win a client"
          value={`${money(e.cac)} (up to ${money(e.allowableCac)})`}
        />
        <Row
          label="Payback"
          value={
            e.paybackMonths === null
              ? "Not recovered by one sale"
              : `${e.paybackMonths} ${e.paybackMonths === 1 ? "month" : "months"}`
          }
        />
        <Row label="Delivery headroom" value={`${num(r.operational.headroom, 0)} clients`} />
        <Row label="Cash after reserve" value={money(r.financial.cashAfterReserve)} />
        <Row
          label="With repeat purchases"
          value={`${money(e.longerHorizonContribution)} (not cash today)`}
        />
      </dl>

      <h3 className="mt-6 text-[17px] font-semibold !text-paper">What limits growth</h3>
      <ul className="mt-2">
        {ceilingRows.map((row) => (
          <li
            key={row.key}
            className="flex min-h-[52px] items-center justify-between gap-3 border-b border-paper/15 py-2"
          >
            <span className="text-[16px]">
              {constraintLabels[row.key]}
              <span className="block text-[14px] text-paper/70">{row.value}</span>
            </span>
            {c.binding === row.key && (
              <span className="shrink-0 rounded-full bg-lemon px-3 py-1 text-[13px] font-semibold text-green">
                Limit
              </span>
            )}
          </li>
        ))}
      </ul>

      {r.warnings.length > 0 && (
        <>
          <h3 className="mt-6 text-[17px] font-semibold !text-paper">Watch</h3>
          <ul className="mt-2 space-y-2 text-[16px]">
            {r.warnings.map((w) => (
              <li key={w} className="flex gap-2">
                <span aria-hidden="true">!</span>
                <span>{warningText[w]}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-6 text-[15px] text-paper/80">Next investment</p>
      <p className="mt-1 text-[17px] font-semibold">{r.nextInvestment}</p>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 border-b border-paper/15 py-2">
      <dt className="text-[16px]">{label}</dt>
      <dd className="text-right text-[16px] font-semibold">{value}</dd>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <div className="mt-4 flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center rounded-btn border border-green px-5 text-[16px] font-semibold text-green transition-colors duration-150 ease-out hover:bg-green-100"
      >
        Copy result as text
      </button>
      <span role="status" className="t-small text-muted">
        {state === "copied" && "Copied"}
        {state === "failed" && "Could not copy. Select the result and copy it instead."}
      </span>
    </div>
  );
}
