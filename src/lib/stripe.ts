import Stripe from 'stripe';

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2026-03-25.dahlia',
    });
  }
  return _stripe;
}

export const PRICE_PER_LEAD_CENTS = 2500;
export const PACK_SIZE = 10;

export function getPackPrice(): number {
  return PRICE_PER_LEAD_CENTS * PACK_SIZE;
}

export function calculateOrderAmount(packs: number): number {
  return packs * getPackPrice();
}
