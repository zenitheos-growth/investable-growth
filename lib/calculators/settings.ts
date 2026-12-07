import type { CalculatorInputs, Scenario } from "./types";

// Defaults for the advanced owner-policy inputs (Francis, 2026-12-07).
export const DEFAULT_POLICY: Pick<
  CalculatorInputs,
  "retainShare" | "utilisation" | "reserveMonths" | "paybackToleranceMonths"
> = {
  retainShare: 0.5,
  utilisation: 0.85,
  reserveMonths: 2,
  paybackToleranceMonths: 3,
};

// Scenario multipliers, carried over from the Excel workbook ("Settings" sheet).
// The workbook marks these as illustrative planning ranges, not Francis's rules.
// "optimistic" is the workbook's "Upside". Base must stay at 1.
interface ScenarioFactors {
  /** Revenue per customer. */
  price: number;
  /** Direct delivery cost. */
  delivery: number;
  /** Media cost per lead. With no funnel inputs this scales CAC together with `close`. */
  costPerLead: number;
  /** Final-stage close rate. A higher close rate lowers CAC. */
  close: number;
  /** Productive delivery hours. */
  capacity: number;
}

export const SCENARIO_FACTORS: Record<Scenario, ScenarioFactors> = {
  conservative: { price: 1, delivery: 1.1, costPerLead: 1.25, close: 0.8, capacity: 0.9 },
  base: { price: 1, delivery: 1, costPerLead: 1, close: 1, capacity: 1 },
  optimistic: { price: 1, delivery: 0.95, costPerLead: 0.9, close: 1.15, capacity: 1 },
};

/** CAC multiplier = cost-per-lead factor / close-rate factor (cost per customer = CPL / conversion). */
export function cacMultiplier(scenario: Scenario): number {
  const f = SCENARIO_FACTORS[scenario];
  return f.costPerLead / f.close;
}

export const SCENARIOS: Scenario[] = ["conservative", "base", "optimistic"];
