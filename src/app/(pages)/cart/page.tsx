"use client";

import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/helpers/currency";
import { withAuth } from "@/components/withAuth";

function CartPageComponent() {
  const { cartItems, removeFromCart, updateQuantity, cartCount } = useCart();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <ShoppingCart className="h-6 w-6" /> Your Cart ({cartCount})
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg mb-4">Your cart is empty.</p>
          <Link href="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4 p-4 border rounded-lg"
              >
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.images?.[0] || "/placeholder.png"}
                    alt={item.title}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-primary font-bold">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span className="px-2">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => removeFromCart(item._id)}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1 p-4 border rounded-lg space-y-4">
            <h2 className="text-xl font-semibold">Summary</h2>
            <p className="flex justify-between text-lg">
              <span>Total:</span> <span>{formatPrice(totalPrice)}</span>
            </p>
            <Link href="/checkout">
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default withAuth(CartPageComponent);
