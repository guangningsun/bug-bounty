import test from "node:test";
import assert from "node:assert/strict";

// Simple unit test for paymentService validation logic
// (Stripe integration is tested via integration test with TEST_MODE)

test("createPaymentIntent validates amount is required and positive integer", async () => {
  // We test validation by calling with invalid inputs
  // The real Stripe SDK is not called until integration test
  const { createPaymentIntent } = await import("../services/paymentService.js");

  // Test missing amount
  await assert.rejects(
    () => createPaymentIntent({}),
    /amount must be a positive integer/
  );

  // Test zero amount
  await assert.rejects(
    () => createPaymentIntent({ amount: 0 }),
    /amount must be a positive integer/
  );

  // Test negative amount
  await assert.rejects(
    () => createPaymentIntent({ amount: -100 }),
    /amount must be a positive integer/
  );

  // Test float amount (not integer cents)
  await assert.rejects(
    () => createPaymentIntent({ amount: 49.99 }),
    /amount must be a positive integer/
  );

  // Test string amount
  await assert.rejects(
    () => createPaymentIntent({ amount: "fifty" }),
    /amount must be a positive integer/
  );
});

test("createPaymentIntent passes validation with valid amount", async () => {
  const { createPaymentIntent } = await import("../services/paymentService.js");

  // Without a real STRIPE_SECRET_KEY, the actual Stripe call will fail,
  // but validation should pass first. We verify the call reaches Stripe
  // by checking that the error message is about auth, not validation.
  await assert.rejects(
    () => createPaymentIntent({ amount: 5000 }),
    // Stripe errors are about API key or network issues when no real key is set
    /You did not provide an API key|No such payment_intent|Invalid API Key/i
  );
});
