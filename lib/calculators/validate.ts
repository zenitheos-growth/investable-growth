import type { CalculatorInputs, ValidationIssue } from "./types";

const isNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

type Rule = {
  field: keyof CalculatorInputs;
  min: number;
  max?: number;
  /** true: value must be strictly greater than `min`. */
  exclusiveMin?: boolean;
  label: string;
};

const RULES: Rule[] = [
  { field: "unitPrice", min: 0, exclusiveMin: true, label: "Unit price" },
  { field: "refundRate", min: 0, max: 1, label: "Refund rate" },
  { field: "fulfilmentCostPerCustomer", min: 0, label: "Fulfilment cost per customer" },
  { field: "previousCac", min: 0, exclusiveMin: true, label: "Previous cost to win a client" },
  { field: "repeatPurchaseRate", min: 0, max: 1, label: "Repeat-purchase rate" },
  { field: "salesCycleDays", min: 0, label: "Sales cycle length" },
  { field: "currentClients", min: 0, label: "Current client count" },
  { field: "hoursPerCustomerPerWeek", min: 0, exclusiveMin: true, label: "Time per customer" },
  { field: "hoursAvailablePerWeek", min: 0, exclusiveMin: true, label: "Delivery hours available" },
  { field: "monthsPerClient", min: 1, label: "Months a client stays" },
  { field: "monthlyExpenses", min: 0, label: "Monthly business expenses" },
  { field: "cashOnHand", min: 0, label: "Cash on hand" },
  { field: "retainShare", min: 0, max: 1, label: "Share of contribution kept" },
  { field: "utilisation", min: 0, max: 1, exclusiveMin: true, label: "Sustainable utilisation" },
  { field: "reserveMonths", min: 0, label: "Reserve months" },
  { field: "paybackToleranceMonths", min: 0, exclusiveMin: true, label: "Payback tolerance" },
];

/** Returns every problem found. An empty list means the inputs can be calculated. */
export function validateInputs(inputs: CalculatorInputs): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const rule of RULES) {
    const value = inputs[rule.field];
    if (!isNum(value)) {
      issues.push({ field: rule.field, message: `${rule.label} is required.` });
      continue;
    }
    if (rule.exclusiveMin ? value <= rule.min : value < rule.min) {
      issues.push({
        field: rule.field,
        message: rule.exclusiveMin
          ? `${rule.label} must be greater than ${rule.min}.`
          : `${rule.label} cannot be below ${rule.min}.`,
      });
    } else if (rule.max !== undefined && value > rule.max) {
      issues.push({ field: rule.field, message: `${rule.label} cannot be above ${rule.max}.` });
    }
  }
  return issues;
}
