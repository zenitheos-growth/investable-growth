import { describe, expect, it } from "vitest";
import { DEFAULT_POLICY, calculate, validateInputs } from "./index";
import type { CalculationOk, CalculatorInputs, Scenario } from "./index";

// Cases come from the scenarios document and the Excel workbook's Doc Check, re-run
// on the new input set (no funnel inputs). Figures are plain numbers in USD.
// Expected values are worked out by hand in the comments.

/** Coach, 12-week programme: price 600,000; delivery 180,000 + other variable 30,000. */
const coach: CalculatorInputs = {
  businessType: "coach",
  unitPrice: 600_000,
  refundRate: 0,
  fulfilmentCostPerCustomer: 210_000,
  previousCac: 8_000 / 0.12, // 66,666.67 = cost per lead / lead-to-client rate
  repeatPurchaseRate: 0.2,
  salesCycleDays: 0,
  currentClients: 14,
  hoursPerCustomerPerWeek: 1.25,
  hoursAvailablePerWeek: 30,
  monthsPerClient: 3,
  monthlyExpenses: 150_000, // x 2 months = the 300,000 protected reserve
  cashOnHand: 700_000,
  ...DEFAULT_POLICY, // retain 50%, utilisation 85%, reserve 2 months, payback 3 months
};

/** Agency, current retainer: price 900,000 against delivery cost 980,000. */
const agencyCurrent: CalculatorInputs = {
  businessType: "agency",
  unitPrice: 900_000,
  refundRate: 0,
  fulfilmentCostPerCustomer: 980_000,
  previousCac: 180_000, // 45,000 / 25%
  repeatPurchaseRate: 0,
  salesCycleDays: 30,
  currentClients: 3,
  hoursPerCustomerPerWeek: 10,
  hoursAvailablePerWeek: 100,
  monthsPerClient: 1,
  monthlyExpenses: 400_000,
  cashOnHand: 2_000_000,
  ...DEFAULT_POLICY,
};

/** Agency, redesigned retainer: price 1,300,000 against delivery cost 850,000. */
const agencyRedesigned: CalculatorInputs = {
  ...agencyCurrent,
  unitPrice: 1_300_000,
  fulfilmentCostPerCustomer: 850_000,
};

function ok(inputs: CalculatorInputs, scenario: Scenario = "base"): CalculationOk {
  const r = calculate(inputs, scenario);
  if (r.status !== "ok") throw new Error(`expected ok, got issues: ${JSON.stringify(r.issues)}`);
  return r;
}

describe("coach case, base scenario", () => {
  const r = ok(coach);

  it("economics: contribution 390,000, allowable CAC 195,000", () => {
    expect(r.economics.contribution).toBeCloseTo(390_000, 6); // 600,000 - 210,000
    expect(r.economics.contributionMargin).toBeCloseTo(0.65, 6);
    expect(r.economics.allowableCac).toBeCloseTo(195_000, 6); // 390,000 x 50%
    expect(r.economics.cac).toBeCloseTo(66_666.67, 2);
    expect(r.economics.contributionAfterCac).toBeCloseTo(323_333.33, 2);
    expect(r.economics.economicsPass).toBe(true);
  });

  it("operational: 20 clients sustainable, headroom 6", () => {
    expect(r.operational.sustainableCapacity).toBe(20); // floor(30 x 0.85 / 1.25 = 20.4)
    expect(r.operational.headroom).toBe(6); // 20 - 14
  });

  it("financial: reserve 300,000, 400,000 left for growth", () => {
    expect(r.financial.reserve).toBe(300_000);
    expect(r.financial.cashAfterReserve).toBe(400_000);
  });

  it("ceilings: economic 2.925 (not the document's 5.85), operational 2, financial 6", () => {
    expect(r.ceilings.economic).toBeCloseTo(2.925, 4); // 195,000 / 66,666.67
    expect(r.ceilings.operational).toBeCloseTo(2, 6); // 6 headroom / 3 months
    expect(r.ceilings.financial).toBeCloseTo(6, 4); // 400,000 / 66,666.67
    expect(r.ceilings.immediate).toBe(2);
    expect(r.ceilings.binding).toBe("operational");
  });

  it("plan: 2 customers, media budget 133,333.33 (document rounds to 133,360)", () => {
    expect(r.plan.newCustomers).toBe(2);
    expect(r.plan.mediaBudget).toBeCloseTo(133_333.33, 2);
    expect(r.plan.revenue).toBe(1_200_000);
    expect(r.plan.contributionBeforeAdvertising).toBeCloseTo(780_000, 6);
    expect(r.plan.contributionAfterMedia).toBeCloseTo(646_666.67, 2);
  });

  it("recommends expanding capacity before scaling", () => {
    expect(r.path).toBe("expand-capacity");
    expect(r.nextInvestment).toMatch(/Delivery capacity/);
  });

  it("payback is 1 month with a zero-day sales cycle", () => {
    expect(r.economics.paybackMonths).toBe(1);
    expect(r.economics.paybackWithinTolerance).toBe(true);
  });
});

describe("scenario toggle", () => {
  it("conservative: CAC x 1.5625, delivery cost x 1.1, hours x 0.9", () => {
    const r = ok(coach, "conservative");
    expect(r.economics.contribution).toBeCloseTo(369_000, 6); // 600,000 - 231,000
    expect(r.economics.allowableCac).toBeCloseTo(184_500, 6);
    expect(r.economics.cac).toBeCloseTo(104_166.67, 2); // x (1.25 / 0.8)
    expect(r.operational.sustainableCapacity).toBe(18); // floor(30 x 0.85 x 0.9 / 1.25 = 18.36)
    expect(r.operational.headroom).toBe(4);
    expect(r.ceilings.operational).toBeCloseTo(4 / 3, 6);
    expect(r.ceilings.immediate).toBe(1);
    expect(r.plan.mediaBudget).toBeCloseTo(104_166.67, 2);
  });

  it("optimistic: CAC x 0.7826, delivery cost x 0.95", () => {
    const r = ok(coach, "optimistic");
    expect(r.economics.contribution).toBeCloseTo(400_500, 6); // 600,000 - 199,500
    expect(r.economics.cac).toBeCloseTo(52_173.91, 2); // x (0.9 / 1.15)
    expect(r.ceilings.financial).toBeCloseTo(7.6667, 3);
    expect(r.ceilings.immediate).toBe(2);
    expect(r.plan.mediaBudget).toBeCloseTo(104_347.83, 2);
  });

  it("never gets better when moving from optimistic to conservative", () => {
    for (const inputs of [coach, agencyRedesigned]) {
      const c = ok(inputs, "conservative").ceilings.lowest;
      const b = ok(inputs, "base").ceilings.lowest;
      const o = ok(inputs, "optimistic").ceilings.lowest;
      expect(c).toBeLessThanOrEqual(b);
      expect(b).toBeLessThanOrEqual(o);
    }
  });
});

describe("agency, current retainer", () => {
  const r = ok(agencyCurrent);

  it("loses money on every client, so the path is to repair economics", () => {
    expect(r.economics.contribution).toBe(-80_000);
    expect(r.economics.allowableCac).toBe(0);
    expect(r.economics.economicsPass).toBe(false);
    expect(r.path).toBe("repair-economics");
    expect(r.nextInvestment).toMatch(/Pricing/);
    expect(r.warnings).toContain("contribution-not-positive");
  });

  it("acquires nobody and budgets nothing", () => {
    expect(r.ceilings.economic).toBe(0);
    expect(r.ceilings.immediate).toBe(0);
    expect(r.plan.newCustomers).toBe(0);
    expect(r.plan.mediaBudget).toBe(0);
  });

  it("a low CAC cannot rescue negative contribution", () => {
    const cheap = ok({ ...agencyCurrent, previousCac: 1_000 });
    expect(cheap.path).toBe("repair-economics");
  });
});

describe("agency, redesigned retainer", () => {
  const r = ok(agencyRedesigned);

  it("contribution 450,000 and allowable CAC 225,000", () => {
    expect(r.economics.contribution).toBe(450_000);
    expect(r.economics.contributionMargin).toBeCloseTo(0.346154, 5);
    expect(r.economics.allowableCac).toBe(225_000);
    expect(r.economics.economicsPass).toBe(true);
  });

  it("economic ceiling binds at 1.25, so one customer", () => {
    expect(r.operational.sustainableCapacity).toBe(8); // floor(100 x 0.85 / 10 = 8.5)
    expect(r.ceilings.economic).toBeCloseTo(1.25, 6); // 225,000 / 180,000
    expect(r.ceilings.operational).toBe(5); // headroom 5 / 1 month
    expect(r.ceilings.financial).toBeCloseTo(6.6667, 3); // 1,200,000 / 180,000
    expect(r.ceilings.immediate).toBe(1);
    expect(r.ceilings.binding).toBe("economic");
    expect(r.path).toBe("fill-capacity");
    expect(r.plan.mediaBudget).toBe(180_000);
  });

  it("payback is 1 month for a 30-day sales cycle", () => {
    expect(r.economics.paybackMonths).toBe(1);
  });
});

describe("refunds, repeat purchases and payback", () => {
  it("refund rate reduces revenue retained and contribution", () => {
    const r = ok({ ...coach, refundRate: 0.1 });
    expect(r.economics.revenueRetained).toBeCloseTo(540_000, 6);
    expect(r.economics.contribution).toBeCloseTo(330_000, 6);
  });

  it("repeat purchases show up only in the longer-horizon figure, never in the ceilings", () => {
    const none = ok({ ...coach, repeatPurchaseRate: 0 });
    const half = ok({ ...coach, repeatPurchaseRate: 0.5 });
    expect(half.ceilings).toEqual(none.ceilings);
    expect(half.plan).toEqual(none.plan);
    expect(none.economics.longerHorizonContribution).toBeCloseTo(390_000, 6);
    expect(half.economics.longerHorizonContribution).toBeCloseTo(585_000, 6);
  });

  it("sales cycle sets payback in 30-day months and flags a breach of tolerance", () => {
    expect(ok({ ...coach, salesCycleDays: 75 }).economics.paybackMonths).toBe(3);
    const slow = ok({ ...coach, salesCycleDays: 100 });
    expect(slow.economics.paybackMonths).toBe(4);
    expect(slow.economics.paybackWithinTolerance).toBe(false);
    expect(slow.warnings).toContain("payback-outside-tolerance");
  });

  it("flags when one sale does not recover CAC", () => {
    const r = ok({
      ...coach,
      unitPrice: 1_000,
      fulfilmentCostPerCustomer: 900,
      previousCac: 150,
    });
    expect(r.economics.contribution).toBe(100);
    expect(r.economics.paybackMonths).toBeNull();
    expect(r.warnings).toContain("payback-not-recovered");
    expect(r.warnings).toContain("cac-above-allowable");
  });
});

describe("cash and capacity limits", () => {
  it("cash below the reserve leaves nothing to spend; financial limit binds", () => {
    const r = ok({ ...coach, cashOnHand: 200_000 });
    expect(r.financial.cashAfterReserve).toBe(0);
    expect(r.ceilings.immediate).toBe(0);
    expect(r.ceilings.binding).toBe("financial");
    expect(r.path).toBe("fill-capacity");
    expect(r.nextInvestment).toMatch(/Working capital/);
    expect(r.warnings).toContain("no-cash-after-reserve");
  });

  it("a full team has no headroom, so nothing can be acquired", () => {
    const r = ok({ ...coach, currentClients: 20 });
    expect(r.operational.headroom).toBe(0);
    expect(r.ceilings.immediate).toBe(0);
    expect(r.warnings).toContain("no-operational-headroom");
  });

  it("more clients than capacity never produces negative headroom", () => {
    expect(ok({ ...coach, currentClients: 40 }).operational.headroom).toBe(0);
  });
});

describe("validation", () => {
  it("accepts all three worked cases", () => {
    expect(validateInputs(coach)).toEqual([]);
    expect(validateInputs(agencyCurrent)).toEqual([]);
    expect(validateInputs(agencyRedesigned)).toEqual([]);
  });

  it("returns incomplete, never a number, when a required input is missing or bad", () => {
    const r = calculate({ ...coach, previousCac: 0 }, "base");
    expect(r.status).toBe("incomplete");
    if (r.status === "incomplete") {
      expect(r.issues.map((i) => i.field)).toContain("previousCac");
    }
  });

  it("rejects rates above 100%, negative money and non-numbers", () => {
    const fields = (i: CalculatorInputs) => validateInputs(i).map((x) => x.field);
    expect(fields({ ...coach, refundRate: 1.2 })).toContain("refundRate");
    expect(fields({ ...coach, cashOnHand: -1 })).toContain("cashOnHand");
    expect(fields({ ...coach, unitPrice: Number.NaN })).toContain("unitPrice");
    expect(fields({ ...coach, monthsPerClient: 0 })).toContain("monthsPerClient");
  });
});
