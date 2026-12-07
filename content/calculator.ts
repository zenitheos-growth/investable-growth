// Calculator copy. PLACEHOLDER until Francis confirms it (see PLACEHOLDERS.md).
// Never name Zenitheos Growth here. Never promise returns.

import {
  DEFAULT_POLICY,
  SCENARIO_FACTORS,
  cacMultiplier,
  type BusinessType,
  type CalculatorInputs,
  type Constraint,
  type Path,
  type Scenario,
  type WarningCode,
} from "@/lib/calculators";

export type NumericKey = Exclude<keyof CalculatorInputs, "businessType">;
export type FieldKind = "money" | "percent" | "number";

export interface FieldDef {
  key: NumericKey;
  label: string;
  helper: string;
  kind: FieldKind;
  prefix?: string;
  suffix?: string;
  /** Pre-filled for advanced owner-policy fields only. */
  defaultValue?: string;
}

export interface FieldGroup {
  id: string;
  title: string;
  intro: string;
  fields: FieldDef[];
  advanced?: boolean;
}

export const groups: FieldGroup[] = [
  {
    id: "client",
    title: "Each new client",
    intro: "What one new client is worth, and what it costs to win and serve them.",
    fields: [
      {
        key: "unitPrice",
        label: "Price per new client",
        helper: "What a typical new client pays you.",
        kind: "money",
        prefix: "$",
      },
      {
        key: "refundRate",
        label: "Refund rate",
        helper: "Share of revenue you refund or never collect. Enter 0 if none.",
        kind: "percent",
        suffix: "%",
      },
      {
        key: "fulfilmentCostPerCustomer",
        label: "Fulfilment cost per client",
        helper: "What it costs to serve one client: delivery labour, contractors, tools, payment fees.",
        kind: "money",
        prefix: "$",
      },
      {
        key: "previousCac",
        label: "Previous cost to win a client",
        helper:
          "Your recent customer acquisition cost (CAC): what you spent to win clients, divided by clients won.",
        kind: "money",
        prefix: "$",
      },
      {
        key: "repeatPurchaseRate",
        label: "Clients who buy again",
        helper: "Share who make a repeat purchase. Shown separately, never counted as cash today.",
        kind: "percent",
        suffix: "%",
      },
      {
        key: "salesCycleDays",
        label: "Sales cycle length",
        helper: "Days from first contact to money in your account.",
        kind: "number",
        suffix: "days",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery capacity",
    intro: "How many clients your team can serve well, not just sell to.",
    fields: [
      {
        key: "currentClients",
        label: "Current active clients",
        helper: "Clients you are serving today, not new sales this month.",
        kind: "number",
      },
      {
        key: "hoursPerCustomerPerWeek",
        label: "Time per client",
        helper: "Hours one client needs from your team each week.",
        kind: "number",
        suffix: "hrs/wk",
      },
      {
        key: "hoursAvailablePerWeek",
        label: "Delivery hours available",
        helper: "Hours your team can give to delivery each week, before any buffer.",
        kind: "number",
        suffix: "hrs/wk",
      },
      {
        key: "monthsPerClient",
        label: "Months a client stays",
        helper: "How long one client takes up capacity: 3 for a 12-week programme, 1 for a monthly retainer.",
        kind: "number",
        suffix: "months",
      },
    ],
  },
  {
    id: "cash",
    title: "Cash",
    intro: "What the business can fund without putting operations at risk.",
    fields: [
      {
        key: "monthlyExpenses",
        label: "Monthly business expenses",
        helper: "Everything it costs to run the business each month. Sets your cash reserve.",
        kind: "money",
        prefix: "$",
      },
      {
        key: "cashOnHand",
        label: "Cash you could commit to growth",
        helper: "Cash held today, before the reserve is set aside.",
        kind: "money",
        prefix: "$",
      },
    ],
  },
  {
    id: "policy",
    title: "Your rules",
    intro: "Sensible defaults are filled in. Change them if your policy is different.",
    advanced: true,
    fields: [
      {
        key: "retainShare",
        label: "Contribution you keep after CAC",
        helper: "Contribution is what is left per client after delivery costs. This share must remain after paying to win them.",
        kind: "percent",
        suffix: "%",
        defaultValue: String(DEFAULT_POLICY.retainShare * 100),
      },
      {
        key: "utilisation",
        label: "Sustainable utilisation",
        helper: "Share of delivery hours you can use without hurting quality.",
        kind: "percent",
        suffix: "%",
        defaultValue: String(DEFAULT_POLICY.utilisation * 100),
      },
      {
        key: "reserveMonths",
        label: "Cash reserve",
        helper: "Months of expenses kept untouched.",
        kind: "number",
        suffix: "months",
        defaultValue: String(DEFAULT_POLICY.reserveMonths),
      },
      {
        key: "paybackToleranceMonths",
        label: "Payback tolerance",
        helper: "Longest you can wait to recover the cost of winning a client.",
        kind: "number",
        suffix: "months",
        defaultValue: String(DEFAULT_POLICY.paybackToleranceMonths),
      },
    ],
  },
];

export const businessTypes: { value: BusinessType; label: string }[] = [
  { value: "coach", label: "Coach or consultant" },
  { value: "agency", label: "Agency owner" },
];

export const scenarioLabels: Record<Scenario, string> = {
  conservative: "Conservative",
  base: "Base",
  optimistic: "Optimistic",
};

const pct = (n: number) => `${Math.round(Math.abs(n) * 100)}%`;

/** Plain-language description of what a scenario changes, built from the engine's factors. */
export function describeScenario(s: Scenario): string {
  if (s === "base") return "Your numbers exactly as you entered them.";
  const f = SCENARIO_FACTORS[s];
  const parts: string[] = [];
  const delivery = f.delivery - 1;
  const cac = cacMultiplier(s) - 1;
  const hours = f.capacity - 1;
  if (delivery !== 0) parts.push(`delivery costs ${pct(delivery)} ${delivery > 0 ? "higher" : "lower"}`);
  if (cac !== 0) parts.push(`cost to win a client ${pct(cac)} ${cac > 0 ? "higher" : "lower"}`);
  if (hours !== 0) parts.push(`${pct(hours)} ${hours < 0 ? "fewer" : "more"} usable delivery hours`);
  const text = parts.join(", ");
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}. Illustrative planning range, not a forecast.`;
}

export const constraintLabels: Record<Constraint, string> = {
  economic: "Cost to win a client",
  operational: "Delivery capacity",
  financial: "Cash after reserve",
};

export const pathHeadings: Record<Path, string> = {
  "repair-economics": "Repair your economics first",
  "expand-capacity": "Expand capacity before scaling",
  "fill-capacity": "Fill the capacity you have",
};

export const notReadyHeading = "Not ready to spend on ads yet";

export const warningText: Record<WarningCode, string> = {
  "contribution-not-positive": "Each client loses money after the cost of serving them.",
  "cac-above-allowable": "Winning a client costs more than each client can afford.",
  "payback-outside-tolerance": "Cash comes back more slowly than your payback tolerance allows.",
  "payback-not-recovered": "One sale does not cover the cost of winning that client.",
  "no-operational-headroom": "Your team has no spare delivery capacity.",
  "no-cash-after-reserve": "No cash is left after the reserve is set aside.",
};

// A worked example a visitor can load. Plain numbers in USD, user-triggered.
export const exampleValues: Partial<Record<NumericKey, string>> = {
  unitPrice: "2000",
  refundRate: "5",
  fulfilmentCostPerCustomer: "600",
  previousCac: "400",
  repeatPurchaseRate: "20",
  salesCycleDays: "14",
  currentClients: "14",
  hoursPerCustomerPerWeek: "1.25",
  hoursAvailablePerWeek: "30",
  monthsPerClient: "3",
  monthlyExpenses: "6000",
  cashOnHand: "20000",
};

export const pageCopy = {
  label: "Free ad investability check",
  headline: "Can your business afford more ad spend?",
  intro:
    "Answer a few questions about what each client is worth, what your team can deliver and the cash you hold. The calculator shows how many new clients you can profitably win, serve and fund, and what that means for your ad budget.",
  privacy: "Your numbers stay on this page.",
};

// Full-report call to action. PLACEHOLDER copy. Email capture and PDF delivery are not built yet
// (Francis, 2026-12-07), so the panel below says so instead of collecting anything.
// When it is built (CLAUDE.md section 9): explicit opt-in only, after the result, one field, a
// plain-language consent line, and a clear note on what is sent. Update the "your numbers stay on
// this page" lines everywhere at the same time.
export const reportCta = {
  title: "This is part of the story",
  body: "What you see here is the first part of your result. Get the full report as a PDF to go further.",
  button: "Get my full report (PDF)",
  notLive:
    "Report delivery is not switched on yet. When it is, you will enter your email here, we will say exactly what is sent, and your numbers will only be sent if you agree. Until then, your numbers stay on this page.",
};
