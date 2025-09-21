"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { cn } from "@/lib/utils";

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBrands = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/brands`);
      if (!res.ok) throw new Error("Failed to fetch brands");

      const data: { data?: unknown } = await res.json();
      const brandsArray: Brand[] = Array.isArray(data?.data)
        ? (data.data as Brand[])
        : [];
      setBrands(brandsArray);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <Button onClick={fetchBrands}>Try Again</Button>
      </div>
    );
  }

  if (brands.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
        No brands found.
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Brands</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className={cn(
              "border rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition-shadow"
            )}
          >
            <div className="w-full flex justify-center mb-4">
              {brand.image ? (
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={200}
                  height={200}
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <h2 className="text-lg font-semibold text-center">{brand.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
