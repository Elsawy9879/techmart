"use client";

import React, { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/helpers/currency";
import Image from "next/image";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const { cartItems } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [showToast] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!name || !email || !address) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems }),
      });

      const data: { sessionId?: string; error?: string } = await res.json();
      if (!data.sessionId) throw new Error(data.error || "Stripe session failed");

      const stripe = await stripePromise;
      if (!stripe) throw new Error("Stripe failed to load");

      const { error } = await stripe.redirectToCheckout({ sessionId: data.sessionId });
      if (error) alert(error.message);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      alert(errorMessage);
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground">Add products to checkout.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 relative">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="flex flex-col gap-4 mb-8">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex items-center gap-4 border rounded-lg p-4 bg-background"
          >
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image
                src={item.images?.[0] || "/placeholder.png"}
                alt={item.title || "Product Image"}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm text-muted-foreground">
                {item.quantity} x {formatPrice(item.price)} ={" "}
                <span className="font-bold text-primary">
                  {formatPrice(item.quantity * item.price)}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end mb-8 gap-4 items-center">
        <span className="text-xl font-semibold">Total:</span>
        <span className="text-2xl font-bold text-primary">
          {formatPrice(totalPrice)}
        </span>
      </div>

      <div className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />

        <Button onClick={handleCheckout} className="mt-4" disabled={loading}>
          {loading ? "Redirecting to payment..." : "Pay with Card"}
        </Button>
      </div>

      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
          Redirecting to Stripe...
        </div>
      )}
    </div>
  );
}
