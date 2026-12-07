import { SCENARIO_FACTORS, cacMultiplier } from "./settings";
import type {
  CalculationResult,
  CalculatorInputs,
  Constraint,
  Path,
  Scenario,
  WarningCode,
} from "./types";
import { validateInputs } from "./validate";

const round6 = (n: number) => Math.round(n * 1e6) / 1e6;
/** Round down to whole units, ignoring floating-point noise (2.9999999 counts as 3). */
const wholeDown = (n: number) => Math.floor(round6(n));
const positive = (n: number) => Math.max(0, n);

/**
 * The calculator engine: three ceilings (economic, operational, financial); the
 * lowest sets the immediate growth ceiling and names the binding constraint.
 *
 * Ported from the Excel workbook's `Calc` sheet, minus the funnel inputs and the
 * acquisition ceiling (those belong to the paid Investability Audit). Previous CAC
 * stands in for the workbook's media-only CAC. Money is USD.
 */
export function calculate(inputs: CalculatorInputs, scenario: Scenario): CalculationResult {
  const issues = validateInputs(inputs);
  if (issues.length > 0) return { status: "incomplete", issues };

  const f = SCENARIO_FACTORS[scenario];

  // 1. Economics: what one new customer is worth, and what we can afford to pay for one
  const revenueRetained = inputs.unitPrice * f.price * (1 - inputs.refundRate);
  const fulfilmentCost = inputs.fulfilmentCostPerCustomer * f.delivery;
  const contribution = revenueRetained - fulfilmentCost;
  const contributionMargin = revenueRetained > 0 ? contribution / revenueRetained : 0;
  const allowableCac = positive(contribution * (1 - inputs.retainShare));
  const cac = inputs.previousCac * cacMultiplier(scenario);
  const contributionAfterCac = contribution - cac;
  const cacWithinAllowable = allowableCac > 0 && cac <= allowableCac;
  const economicsPass = contribution > 0 && cacWithinAllowable;

  // Payback: one sale must cover CAC; cash arrives after the sales cycle (30-day months).
  // Repeat purchases are never counted as cash today.
  const recovered = contribution > 0 && contribution >= cac;
  const paybackMonths = recovered ? Math.max(1, Math.ceil(inputs.salesCycleDays / 30)) : null;
  const paybackWithinTolerance =
    paybackMonths !== null && paybackMonths <= inputs.paybackToleranceMonths;
  const longerHorizonContribution = contribution * (1 + inputs.repeatPurchaseRate);

  // 2. Operational capacity: one delivery resource, sustainable utilisation applied
  const sustainableCapacity = wholeDown(
    (inputs.hoursAvailablePerWeek * inputs.utilisation * f.capacity) /
      inputs.hoursPerCustomerPerWeek,
  );
  const headroom = positive(sustainableCapacity - inputs.currentClients);

  // 3. Financial capacity: cash after the protected reserve
  const reserve = inputs.monthlyExpenses * inputs.reserveMonths;
  const cashAfterReserve = positive(inputs.cashOnHand - reserve);

  // 4. The three ceilings, in additional customers per month
  // Economic: allowable CAC / CAC, as in the workbook (a value below 1 means CAC is above the limit).
  const economic = cac > 0 ? allowableCac / cac : 0;
  const operational = headroom / Math.max(1, inputs.monthsPerClient);
  const financial = cac > 0 ? cashAfterReserve / cac : 0;
  const lowest = Math.min(economic, operational, financial);
  const immediate = wholeDown(lowest);
  // Ties resolve in this order, as the workbook does.
  const binding: Constraint =
    lowest === economic ? "economic" : lowest === operational ? "operational" : "financial";

  // 5. Plan at the ceiling
  const newCustomers = immediate;
  const mediaBudget = newCustomers * cac;
  const revenue = newCustomers * revenueRetained;
  const contributionBeforeAdvertising = newCustomers * contribution;
  const contributionAfterMedia = contributionBeforeAdvertising - mediaBudget;

  // 6. Recommendation: fill capacity, expand it first, or repair economics
  let path: Path;
  let nextInvestment: string;
  if (!economicsPass) {
    path = "repair-economics";
    nextInvestment = "Pricing, scope redesign or delivery-process improvement";
  } else if (operational <= Math.min(economic, financial)) {
    path = "expand-capacity";
    nextInvestment = "Delivery capacity (recruitment or systems)";
  } else {
    path = "fill-capacity";
    nextInvestment =
      binding === "financial"
        ? "Working capital, then advertising within the cash available"
        : "Pricing and contribution improvements, then advertising within the economic limit";
  }

  const warnings: WarningCode[] = [];
  if (contribution <= 0) warnings.push("contribution-not-positive");
  else if (!cacWithinAllowable) warnings.push("cac-above-allowable");
  if (paybackMonths === null && contribution > 0) warnings.push("payback-not-recovered");
  else if (paybackMonths !== null && !paybackWithinTolerance) warnings.push("payback-outside-tolerance");
  if (headroom === 0) warnings.push("no-operational-headroom");
  if (cashAfterReserve === 0) warnings.push("no-cash-after-reserve");

  return {
    status: "ok",
    scenario,
    economics: {
      revenueRetained,
      fulfilmentCost,
      contribution,
      contributionMargin,
      allowableCac,
      cac,
      contributionAfterCac,
      cacWithinAllowable,
      economicsPass,
      paybackMonths,
      paybackWithinTolerance,
      longerHorizonContribution,
    },
    operational: { sustainableCapacity, currentClients: inputs.currentClients, headroom },
    financial: { reserve, cashAfterReserve },
    ceilings: { economic, operational, financial, lowest, immediate, binding },
    plan: { newCustomers, mediaBudget, revenue, contributionBeforeAdvertising, contributionAfterMedia },
    path,
    nextInvestment,
    warnings,
  };
}
