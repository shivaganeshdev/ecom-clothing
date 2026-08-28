"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  isPrimary: boolean;
  sortOrder: number;
}

interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface Review {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  createdAt: string;
  user: { name: string | null };
}

interface ProductDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc: string | null;
  price: number;
  comparePrice: number | null;
  taxRate: number;
  weight: number | null;
  brand: string | null;
  tags: string[];
  totalStock: number;
  isFeatured: boolean;
  isBestseller: boolean;
  category: { id: string; name: string; slug: string } | null;
  images: ProductImage[];
  variants: ProductVariant[];
  reviews: Review[];
  averageRating: number;
  reviewCount: number;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">(
    "description"
  );

  useEffect(() => {
    fetch(`/api/public/products/${slug}`)
      .then((res) => res.json())
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      const body: Record<string, unknown> = {
        productId: product.id,
        quantity,
      };
      if (selectedVariant) body.variantId = selectedVariant;

      const res = await fetch("/api/public/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert("Added to cart!");
      } else {
        const data = await res.json();
        alert(data.error || "Failed to add to cart");
      }
    } catch {
      alert("Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = async () => {
    if (!product) return;
    try {
      await fetch("/api/public/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      alert("Added to wishlist!");
    } catch {
      alert("Please sign in to add to wishlist");
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const currentPrice = selectedVariant
    ? product?.variants.find((v) => v.id === selectedVariant)?.price ||
      product?.price ||
      0
    : product?.price || 0;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-beige">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-brand-beige">
        <MaterialIcon
          name="search_off"
          className="mb-4 text-6xl text-gray-300"
        />
        <h1 className="mb-2 text-2xl font-bold text-brand-dark">
          Product Not Found
        </h1>
        <Link
          href="/"
          className="mt-4 rounded-card bg-brand-orange px-6 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90"
        >
          Back to Store
        </Link>
      </div>
    );
  }

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-brand-beige">
      {/* Breadcrumb */}
      <div className="border-b border-brand-dark/5 bg-brand-beige">
        <div className="mx-auto flex max-w-[1560px] items-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 md:px-10">
          <Link href="/" className="hover:text-brand-dark">
            Home
          </Link>
          <MaterialIcon name="chevron_right" className="text-sm" />
          {product.category && (
            <>
              <Link
                href={`/?category=${product.category.slug}`}
                className="hover:text-brand-dark"
              >
                {product.category.name}
              </Link>
              <MaterialIcon name="chevron_right" className="text-sm" />
            </>
          )}
          <span className="text-brand-dark">{product.name}</span>
        </div>
      </div>

      {/* Product Section */}
      <div className="mx-auto max-w-[1560px] px-6 py-8 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <div>
            {/* Main Image */}
            <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-card bg-white">
              {product.images.length > 0 ? (
                <img
                  src={product.images[selectedImage]?.url || product.images[0].url}
                  alt={product.images[selectedImage]?.alt || product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <MaterialIcon
                    name="image"
                    className="text-6xl text-gray-200"
                  />
                </div>
              )}

              {/* Badges */}
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="rounded-card bg-brand-orange px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {discount}% OFF
                  </span>
                )}
                {product.isBestseller && (
                  <span className="rounded-card bg-brand-dark px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Bestseller
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-card border-2 transition-colors ${
                      selectedImage === i
                        ? "border-brand-orange"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt || ""}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {/* Category & Brand */}
            <div className="mb-3 flex items-center gap-3">
              {product.category && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                  {product.category.name}
                </span>
              )}
              {product.brand && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  {product.brand}
                </span>
              )}
            </div>

            {/* Name */}
            <h1 className="mb-4 text-3xl font-bold uppercase tracking-tight text-brand-dark md:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <MaterialIcon
                    key={i}
                    name={
                      i < Math.round(product.averageRating)
                        ? "star"
                        : i < product.averageRating
                          ? "star_half"
                          : "star_border"
                    }
                    className={`text-sm ${
                      i < Math.round(product.averageRating)
                        ? "text-yellow-500"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.averageRating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-4">
              <span className="text-3xl font-bold text-brand-dark">
                {formatCurrency(currentPrice)}
              </span>
              {product.comparePrice && (
                <span className="text-lg text-gray-400 line-through">
                  {formatCurrency(product.comparePrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-card bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Short Description */}
            {product.shortDesc && (
              <p className="mb-6 text-sm leading-relaxed text-gray-600">
                {product.shortDesc}
              </p>
            )}

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="mb-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Size / Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      disabled={variant.stock === 0}
                      className={`rounded-card border px-4 py-2 text-sm font-medium transition-colors ${
                        selectedVariant === variant.id
                          ? "border-brand-orange bg-brand-orange text-white"
                          : variant.stock === 0
                            ? "cursor-not-allowed border-gray-200 bg-gray-50 text-gray-300 line-through"
                            : "border-brand-dark/10 hover:border-brand-orange"
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                Quantity
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-card border border-brand-dark/10">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-brand-dark"
                  >
                    <MaterialIcon name="remove" className="text-lg" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-brand-dark"
                  >
                    <MaterialIcon name="add" className="text-lg" />
                  </button>
                </div>
                <span className="text-xs text-gray-500">
                  {product.totalStock > 0
                    ? `${product.totalStock} in stock`
                    : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-8 flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={adding || product.totalStock === 0}
                className="flex flex-1 items-center justify-center gap-2 rounded-card bg-brand-dark px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-orange disabled:opacity-50"
              >
                {adding ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <MaterialIcon name="shopping_cart" className="text-lg" />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={handleWishlist}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-card border border-brand-dark/10 text-gray-400 transition-colors hover:border-brand-orange hover:bg-brand-orange/5 hover:text-brand-orange"
              >
                <MaterialIcon name="favorite_border" className="text-xl" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-brand-dark/5 pt-6">
              {[
                { icon: "local_shipping", label: "Free Shipping", sub: "On ₹999+" },
                { icon: "autorenew", label: "Easy Returns", sub: "30 Day Policy" },
                { icon: "verified", label: "Genuine", sub: "100% Authentic" },
              ].map((badge) => (
                <div key={badge.label} className="text-center">
                  <MaterialIcon
                    name={badge.icon}
                    className="mb-1 text-xl text-brand-orange"
                  />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark">
                    {badge.label}
                  </p>
                  <p className="text-[9px] text-gray-400">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16 border-t border-brand-dark/5 pt-8">
          <div className="mb-8 flex gap-8 border-b border-brand-dark/5">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors ${
                activeTab === "description"
                  ? "border-b-2 border-brand-orange text-brand-orange"
                  : "text-gray-400 hover:text-brand-dark"
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors ${
                activeTab === "reviews"
                  ? "border-b-2 border-brand-orange text-brand-orange"
                  : "text-gray-400 hover:text-brand-dark"
              }`}
            >
              Reviews ({product.reviewCount})
            </button>
          </div>

          {activeTab === "description" ? (
            <div className="max-w-3xl">
              <p className="leading-relaxed text-gray-600">
                {product.description}
              </p>
              {product.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-brand-beige px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-3xl space-y-6">
              {product.reviews.length === 0 ? (
                <p className="py-8 text-center text-sm text-gray-500">
                  No reviews yet. Be the first to review this product!
                </p>
              ) : (
                product.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-card border border-brand-dark/5 bg-white p-6"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange/10 text-sm font-bold text-brand-orange">
                          {review.user.name?.charAt(0) || "?"}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-brand-dark">
                            {review.user.name || "Anonymous"}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString(
                              "en-IN"
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <MaterialIcon
                            key={i}
                            name={i < review.rating ? "star" : "star_border"}
                            className={`text-xs ${
                              i < review.rating
                                ? "text-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {review.title && (
                      <p className="mb-1 font-bold text-brand-dark">
                        {review.title}
                      </p>
                    )}
                    <p className="text-sm text-gray-600">{review.comment}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
