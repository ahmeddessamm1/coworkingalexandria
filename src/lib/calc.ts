// Pure calculation helpers shared by the calculator pages (build-time examples) and their browser scripts.

/** InstaPay transfer fee since 1 April 2025: 0.1% of the amount, at least EGP 0.50, at most EGP 20. */
export const INSTAPAY = { rate: 0.001, min: 0.5, max: 20 };
export function instapayFee(amount: number) {
  if (!(amount > 0)) return 0;
  return Math.min(INSTAPAY.max, Math.max(INSTAPAY.min, amount * INSTAPAY.rate));
}

/** Simplified tax regime for small enterprises (Law No. 6 of 2025): a flat % of total annual turnover, by bracket. */
export const SIMPLIFIED = [
  { upTo: 500_000, rate: 0.004 },
  { upTo: 2_000_000, rate: 0.005 },
  { upTo: 3_000_000, rate: 0.0075 },
  { upTo: 10_000_000, rate: 0.01 },
  { upTo: 20_000_000, rate: 0.015 },
];
export const SIMPLIFIED_CEILING = 20_000_000;
export function simplifiedTax(turnover: number) {
  if (!(turnover > 0)) return { eligible: true, rate: SIMPLIFIED[0].rate, tax: 0, index: 0 };
  if (turnover > SIMPLIFIED_CEILING) return { eligible: false, rate: 0, tax: 0, index: -1 };
  const index = SIMPLIFIED.findIndex((b, i) => (i === SIMPLIFIED.length - 1 ? turnover <= b.upTo : turnover < b.upTo));
  const rate = SIMPLIFIED[index].rate;
  return { eligible: true, rate, tax: turnover * rate, index };
}

export const egp = (n: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
export const pct = (r: number, digits = 2) => `${(r * 100).toFixed(digits).replace(/\.?0+$/, '')}%`;
