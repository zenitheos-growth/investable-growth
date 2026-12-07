// Pure types for the calculator engine. No UI in this folder.
// Money is USD. Rates are fractions (0.15 = 15%). Periods are stated on each field.

export type Scenario = "conservative" | "base" | "optimistic";

/** Used for wording only; the maths is the same for both. */
export type BusinessType = "coach" | "agency";

export interface CalculatorInputs {
  businessType: BusinessType;

  // Unit economics (per new customer)
  /** Revenue collected from a typical new customer ($). */
  unitPrice: number;
  /** Share of revenue refunded or never collected (0 to 1). */
  refundRate: number;
  /** Direct cost to serve one customer: labour, contractors, tools, payment fees ($). */
  fulfilmentCostPerCustomer: number;
  /** What it cost to win a customer recently ($). Used as-is; no funnel maths. */
  previousCac: number;
  /** Share of customers who buy again (0 to 1). Shown separately, never counted as cash. */
  repeatPurchaseRate: number;
  /** Days from first contact to money collected. */
  salesCycleDays: number;

  // Delivery capacity
  currentClients: number;
  /** Hours one customer needs from the team each week. */
  hoursPerCustomerPerWeek: number;
  /** Delivery hours the team has each week, before the utilisation limit. */
  hoursAvailablePerWeek: number;
  /** Months a customer keeps occupying capacity (3 for a 12-week programme, 1 for a monthly retainer). */
  monthsPerClient: number;

  // Cash
  /** Total monthly business expenses ($). Sets the protected reserve. */
  monthlyExpenses: number;
  /** Cash held today that could be committed to growth, before the reserve ($). */
  cashOnHand: number;

  // Owner policy (advanced; defaults in DEFAULT_POLICY)
  /** Share of delivery-adjusted contribution the owner keeps after CAC (0 to 1). */
  retainShare: number;
  /** Fraction of delivery hours that can be used without hurting quality (0 to 1). */
  utilisation: number;
  /** Months of monthly expenses kept untouched as the reserve. */
  reserveMonths: number;
  /** Longest acceptable time to recover CAC, in months. */
  paybackToleranceMonths: number;
}

export type Constraint = "economic" | "operational" | "financial";

export type Path = "fill-capacity" | "expand-capacity" | "repair-economics";

export type WarningCode =
  | "contribution-not-positive"
  | "cac-above-allowable"
  | "payback-outside-tolerance"
  | "payback-not-recovered"
  | "no-operational-headroom"
  | "no-cash-after-reserve";

export interface ValidationIssue {
  field: keyof CalculatorInputs;
  message: string;
}

export interface CalculationOk {
  status: "ok";
  scenario: Scenario;

  economics: {
    revenueRetained: number;
    fulfilmentCost: number;
    contribution: number;
    contributionMargin: number;
    allowableCac: number;
    cac: number;
    contributionAfterCac: number;
    cacWithinAllowable: boolean;
    economicsPass: boolean;
    /** Months until the first sale's cash covers CAC; null if one sale does not cover it. */
    paybackMonths: number | null;
    paybackWithinTolerance: boolean;
    /** First-sale contribution plus expected repeat contribution. Not counted as cash today. */
    longerHorizonContribution: number;
  };

  operational: {
    sustainableCapacity: number;
    currentClients: number;
    headroom: number;
  };

  financial: {
    reserve: number;
    cashAfterReserve: number;
  };

  /** Additional customers per month under each limit (fractional expected values). */
  ceilings: {
    economic: number;
    operational: number;
    financial: number;
    lowest: number;
    /** Whole customers per month. */
    immediate: number;
    binding: Constraint;
  };

  plan: {
    newCustomers: number;
    mediaBudget: number;
    revenue: number;
    contributionBeforeAdvertising: number;
    contributionAfterMedia: number;
  };

  path: Path;
  nextInvestment: string;
  warnings: WarningCode[];
}

export interface CalculationIncomplete {
  status: "incomplete";
  issues: ValidationIssue[];
}

export type CalculationResult = CalculationOk | CalculationIncomplete;
