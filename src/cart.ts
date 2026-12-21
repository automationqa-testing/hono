export function total(prices: number[], discount = 0): number {
  const sum = prices.reduce((a, b) => a + b, 0);
  if (discount > 0) return sum - sum * discount;
  return sum;
}
