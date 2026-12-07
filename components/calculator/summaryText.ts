import type { CalculationOk } from "@/lib/calculators";
import {
  constraintLabels,
  notReadyHeading,
  pathHeadings,
  scenarioLabels,
  warningText,
} from "@/content/calculator";
import { disclaimer } from "@/content/home";
import { money, num } from "./format";

export function headingFor(r: CalculationOk): string {
  if (r.path === "fill-capacity" && r.ceilings.immediate === 0) return notReadyHeading;
  return pathHeadings[r.path];
}

export function explanationFor(r: CalculationOk): string {
  const e = r.economics;
  if (r.path === "repair-economics") {
    if (e.contribution <= 0) {
      return `Each new client loses ${money(Math.abs(e.contribution))} after the cost of serving them. For ad spend to make sense, contribution per client has to be positive first.`;
    }
    return `Winning a client costs ${money(e.cac)}, and each client can afford ${money(e.allowableCac)}. Bring the cost down or raise contribution before spending more.`;
  }
  if (r.path === "expand-capacity") {
    return "Your economics could support more new clients than your team can serve today. Delivery capacity is the limit, so more ad spend would not help yet.";
  }
  if (r.ceilings.immediate === 0) {
    return `You are held back by ${constraintLabels[r.ceilings.binding].toLowerCase()}. Resolve that before ad spend can pay off.`;
  }
  return `You have room to serve more clients. The limit is ${constraintLabels[r.ceilings.binding].toLowerCase()}.`;
}

/** Plain-text result for copy and share. Contains the numbers the user entered, so it stays local. */
export function summaryText(r: CalculationOk): string {
  const lines = [
    `Investable Growth: ${headingFor(r)} (${scenarioLabels[r.scenario]} scenario)`,
    explanationFor(r),
    "",
    `Recommended monthly media budget: ${money(r.plan.mediaBudget)}`,
    `New clients per month at the limit: ${r.ceilings.immediate}`,
    `What limits growth: ${constraintLabels[r.ceilings.binding]}`,
    `Contribution per client: ${money(r.economics.contribution)}`,
    `Cost to win a client: ${money(r.economics.cac)} (can afford up to ${money(r.economics.allowableCac)})`,
    `Delivery headroom: ${num(r.operational.headroom, 0)} clients`,
    `Cash after reserve: ${money(r.financial.cashAfterReserve)}`,
    `Next investment: ${r.nextInvestment}`,
  ];
  if (r.warnings.length > 0) {
    lines.push("", "Watch:", ...r.warnings.map((w) => `- ${warningText[w]}`));
  }
  lines.push("", disclaimer);
  return lines.join("\n");
}
