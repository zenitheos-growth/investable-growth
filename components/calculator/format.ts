const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const money = (n: number) => usd.format(Math.round(n));

export const num = (n: number, digits = 1) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);

/** Parses what a person typed. Blank or unreadable text becomes NaN, never zero. */
export function parseInput(text: string): number {
  const cleaned = text.replace(/[,\s$%]/g, "");
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}
