"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface WishlistItem {
  id: string;
  createdAt: string;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice: number | null;
    images: { url: string; alt: string | null }[];
    averageRating: number;
    reviewCount: number;
  };
}

export default function AccountWishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    setLoading(true);
    fetch("/api/public/wishlist")
      .then((res) => res.json())
      .then((data) => setItems(data.wishlist || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (productId: string) => {
    await fetch(`/api/public/wishlist?productId=${productId}`, {
      method: "DELETE",
    });
    fetchWishlist();
  };

  const handleAddToCart = async (productId: string) => {
    await fetch("/api/public/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity: 1 }),
    });
    alert("Added to cart!");
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold uppercase tracking-tight text-brand-dark">
        Wishlist
      </h1>

      {items.length === 0 ? (
        <div className="rounded-card border border-brand-dark/5 bg-white p-12 text-center">
          <MaterialIcon
            name="favorite_border"
            className="mb-4 text-5xl text-gray-200"
          />
          <h3 className="mb-2 text-lg font-bold text-brand-dark">
            Your wishlist is empty
          </h3>
          <p className="mb-6 text-sm text-gray-500">
            Save items you love to your wishlist
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-card bg-brand-dark px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="group rounded-card border border-brand-dark/5 bg-white overflow-hidden transition-all hover:shadow-md"
            >
              {/* Image */}
              <Link
                href={`/products/${item.product.slug}`}
                className="relative block aspect-[3/4] overflow-hidden bg-brand-beige"
              >
                {item.product.images[0]?.url ? (
                  <img
                    src={item.product.images[0].url}
                    alt={item.product.images[0].alt || item.product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <MaterialIcon
                      name="image"
                      className="text-4xl text-gray-200"
                    />
                  </div>
                )}
              </Link>

              {/* Info */}
              <div className="p-4">
                <Link
                  href={`/products/${item.product.slug}`}
                  className="mb-2 block text-sm font-bold text-brand-dark hover:text-brand-orange"
                >
                  {item.product.name}
                </Link>

                {/* Rating */}
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <MaterialIcon
                      key={i}
                      name={
                        i < Math.round(item.product.averageRating)
                          ? "star"
                          : "star_border"
                      }
                      className={`text-xs ${
                        i < Math.round(item.product.averageRating)
                          ? "text-yellow-500"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-[10px] text-gray-400">
                    ({item.product.reviewCount})
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg font-bold text-brand-dark">
                    {formatCurrency(item.product.price)}
                  </span>
                  {item.product.comparePrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {formatCurrency(item.product.comparePrice)}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddToCart(item.product.id)}
                    className="flex-1 rounded-card bg-brand-dark px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-orange"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(item.product.id)}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-card border border-brand-dark/10 text-gray-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                  >
                    <MaterialIcon name="close" className="text-base" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
