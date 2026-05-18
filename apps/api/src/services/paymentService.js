import Stripe from "stripe";
import { env } from "../config/env.js";

const stripe = new Stripe(env.stripeSecretKey, {
  apiVersion: "2024-11-20.acacia"
});

/**
 * Create a Stripe PaymentIntent.
 * @param {{ amount: number, currency?: string }} payload
 * @returns {{ paymentId: string, clientSecret: string, amount: number, currency: string, provider: string }}
 */
export async function createPaymentIntent(payload) {
  const { amount, currency = "usd" } = payload;

  if (!amount || typeof amount !== "number" || amount <= 0 || !Number.isInteger(amount)) {
    throw new Error("amount must be a positive integer (in cents)");
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency
  });

  return {
    paymentId: paymentIntent.id,
    clientSecret: paymentIntent.client_secret,
    amount: paymentIntent.amount,
    currency: paymentIntent.currency,
    provider: "stripe"
  };
}
