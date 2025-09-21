"use client";

import { stripePromise } from "@/lib/stripe";

interface CheckoutSessionResponse {
  id: string;
}

const CheckoutButton = () => {
  const handleCheckout = async () => {
    try {
      const stripe = await stripePromise;
      const res = await fetch("/api/create-checkout-session", { method: "POST" });

      if (!res.ok) throw new Error("Failed to create checkout session");

      const session: CheckoutSessionResponse = await res.json();

      if (!stripe) throw new Error("Stripe not loaded");

      const { error } = await stripe.redirectToCheckout({ sessionId: session.id });
      if (error) console.error(error.message);
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error("Checkout error:", err.message);
      }
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Pay with Card
    </button>
  );
};

export default CheckoutButton;
