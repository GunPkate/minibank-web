/**
 * Money is text outside this file and whole satang (bigint) inside it.
 * It is never a `number`, so no amount is ever rounded (NFR-03).
 */
export function toSatang(amount: string): bigint | null {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(amount.trim());
  if (!match) return null;
  return BigInt(match[1]) * 100n + BigInt((match[2] ?? "").padEnd(2, "0"));
}

export function toAmount(satang: bigint): string {
  const digits = satang.toString().padStart(3, "0");
  return `${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

export function sumAmounts(amounts: string[]): string {
  return toAmount(amounts.reduce((sum, a) => sum + (toSatang(a) ?? 0n), 0n));
}

/** "1500" -> "฿1,500.00" */
export function formatBaht(amount: string): string {
  const satang = toSatang(amount);
  if (satang === null) return "–";
  const [baht, rest] = toAmount(satang).split(".");
  return `฿${baht.replace(/\B(?=(\d{3})+$)/g, ",")}.${rest}`;
}
