"use client";

import { useWishlist } from "@/app/context/WishlistContext";
import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import { formatPrice } from "@/helpers/currency";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddAllToCart = () => {
    wishlistItems.forEach(item => addToCart({ ...item, quantity: 1 }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p className="text-center py-20">Your wishlist is empty.</p>
      ) : (
        <>
          <div className="mb-4">
            <Button onClick={handleAddAllToCart}>Add All to Cart</Button>
          </div>

          <div className="space-y-4">
            {wishlistItems.map(item => (
              <div
                key={item._id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-sm transition-shadow"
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
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" /> Add to Cart
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => removeFromWishlist(item._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
