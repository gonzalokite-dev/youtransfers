import "server-only";

export interface FromPrice { amountMinor: number; currency: string; isDemo: boolean }

/**
 * Lowest one-way price PMI → destination for the smallest suitable vehicle, computed by the real
 * pricing engine from the active tariff. Returns null when no tariff applies (never a made-up number).
 * Implemented in pricing/engine once tariffs are loaded; see docs/PRICING_ENGINE.md.
 */
export async function fromPriceFor(destinationId: string): Promise<FromPrice | null> {
  const { computeFromPrice } = await import("./from-prices.impl");
  return computeFromPrice(destinationId);
}
