"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { useWishlist } from "@/app/context/WishlistContext";
import { useState } from "react";
import { formatPrice } from "@/helpers/currency";

export interface Product {
  _id: string;
  title: string;
  price: number;
  images?: string[];
  brand?: { _id: string; name: string };
  category?: { _id: string; name: string };
}

interface ProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
  const [fly, setFly] = useState(false);

  const inWishlist = wishlistItems.some((i) => i._id === product._id);

  const handleAddToCart = () => {
    setFly(true);
    addToCart({
      _id: product._id,
      title: product.title,
      price: product.price,
      quantity: 1,
      images: product.images,
      brand: product.brand?.name,
      category: product.category?.name,
    });
    setTimeout(() => setFly(false), 800);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist({
        _id: product._id,
        title: product.title,
        price: product.price,
        images: product.images,
        brand: product.brand?.name,
        category: product.category?.name,
      });
    }
  };

  return (
    <div className="relative group bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.images?.[0] || "/placeholder.png"}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {fly && (
          <Image
            src={product.images?.[0] || "/placeholder.png"}
            alt="Flying Product"
            width={64}
            height={64}
            className="absolute top-0 left-0 animate-fly-to-cart z-50"
          />
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleWishlist}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${inWishlist ? "text-red-500" : ""}`} />
        </Button>
      </div>

      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors">
          <Link href={`/products/${product._id}`}>{product.title}</Link>
        </h3>
        <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>

        {product.brand?.name && (
          <p className="text-sm text-muted-foreground">
            Brand:{" "}
            <Link
              href={`/products?brand=${encodeURIComponent(product.brand.name)}`}
              className="text-primary hover:underline"
            >
              {product.brand.name}
            </Link>
          </p>
        )}

        {product.category?.name && (
          <p className="text-sm text-muted-foreground">
            Category:{" "}
            <Link
              href={`/products?category=${encodeURIComponent(product.category.name)}`}
              className="text-primary hover:underline"
            >
              {product.category.name}
            </Link>
          </p>
        )}

        <Button onClick={handleAddToCart} className="w-full mt-2" size="sm">
          <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
        </Button>
      </div>
    </div>
  );
}
