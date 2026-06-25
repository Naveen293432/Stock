export function predictStockPrice(currentPrice: number, changePercent: number): number {
  // Simple AI-like prediction: assume trend continues with some randomness
  const trendMultiplier = 1 + (changePercent / 100) * 0.5; // Dampened trend
  const randomFactor = 0.95 + Math.random() * 0.1; // Random between 0.95 and 1.05
  const predictedPrice = currentPrice * trendMultiplier * randomFactor;
  return Math.round(predictedPrice * 100) / 100; // Round to 2 decimals
}