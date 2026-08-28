"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    totalStock: number;
    images: { url: string; alt: string | null }[];
  };
  variant: {
    id: string;
    name: string;
    price: number;
    stock: number;
  } | null;
}

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  const fetchCart = () => {
    setLoading(true);
    fetch("/api/public/cart")
      .then((res) => res.json())
      .then((data) => setItems(data.cart || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id: string, quantity: number) => {
    setUpdating(id);
    try {
      await fetch("/api/public/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, quantity }),
      });
      fetchCart();
    } catch {
      alert("Failed to update cart");
    } finally {
      setUpdating(null);
    }
  };

  const removeItem = async (id: string) => {
    try {
      await fetch(`/api/public/cart?id=${id}`, { method: "DELETE" });
      fetchCart();
    } catch {
      alert("Failed to remove item");
    }
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponError("");
    try {
      const res = await fetch("/api/public/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });
      const data = await res.json();
      if (res.ok) {
        setCouponDiscount(data.discount || 0);
      } else {
        setCouponError(data.error || "Invalid coupon");
        setCouponDiscount(0);
      }
    } catch {
      setCouponError("Failed to validate coupon");
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      Number(item.variant?.price || item.product.price) * item.quantity,
    0
  );
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = (subtotal - couponDiscount) * 0.18;
  const total = subtotal - couponDiscount + shipping + tax;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-beige">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-beige">
      <div className="mx-auto max-w-[1560px] px-6 py-8 md:px-10">
        <h1 className="mb-8 text-3xl font-bold uppercase tracking-tight text-brand-dark">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <div className="rounded-card border border-brand-dark/5 bg-white p-16 text-center">
            <MaterialIcon
              name="shopping_cart"
              className="mb-4 text-6xl text-gray-200"
            />
            <h2 className="mb-2 text-xl font-bold text-brand-dark">
              Your cart is empty
            </h2>
            <p className="mb-8 text-sm text-gray-500">
              Looks like you haven&apos;t added anything yet
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-card bg-brand-dark px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white hover:bg-brand-orange"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const price = Number(
                  item.variant?.price || item.product.price
                );

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-card border border-brand-dark/5 bg-white p-4 md:p-6"
                  >
                    {/* Image */}
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-card bg-brand-beige md:h-32 md:w-32"
                    >
                      {item.product.images[0]?.url ? (
                        <img
                          src={item.product.images[0].url}
                          alt={item.product.images[0].alt || item.product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <MaterialIcon
                            name="image"
                            className="text-2xl text-gray-300"
                          />
                        </div>
                      )}
                    </Link>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <Link
                              href={`/products/${item.product.slug}`}
                              className="text-sm font-bold text-brand-dark hover:text-brand-orange md:text-base"
                            >
                              {item.product.name}
                            </Link>
                            {item.variant && (
                              <p className="mt-0.5 text-xs text-gray-500">
                                {item.variant.name}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <MaterialIcon name="close" className="text-lg" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center rounded-card border border-brand-dark/10">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            disabled={updating === item.id}
                            className="flex h-8 w-8 items-center justify-center text-gray-500 hover:text-brand-dark disabled:opacity-50"
                          >
                            <MaterialIcon name="remove" className="text-sm" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={
                              updating === item.id ||
                              item.quantity >=
                                (item.variant?.stock || item.product.totalStock)
                            }
                            className="flex h-8 w-8 items-center justify-center text-gray-500 hover:text-brand-dark disabled:opacity-50"
                          >
                            <MaterialIcon name="add" className="text-sm" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-brand-dark">
                            {formatCurrency(price * item.quantity)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-[10px] text-gray-400">
                              {formatCurrency(price)} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-dark"
              >
                <MaterialIcon name="arrow_back" className="text-sm" />
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-card border border-brand-dark/5 bg-white p-6">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Order Summary
                </h2>

                {/* Coupon */}
                <div className="mb-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Coupon Code
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) =>
                        setCouponCode(e.target.value.toUpperCase())
                      }
                      placeholder="Enter code"
                      className="flex-1 rounded-card border border-brand-dark/10 bg-brand-beige/50 px-3 py-2 text-xs font-bold uppercase tracking-wider outline-none focus:border-brand-orange"
                    />
                    <button
                      onClick={applyCoupon}
                      className="rounded-card border border-brand-dark/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark hover:bg-gray-50"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <p className="mt-1 text-xs text-red-500">{couponError}</p>
                  )}
                  {couponDiscount > 0 && (
                    <p className="mt-1 text-xs text-green-600">
                      Coupon applied! Discount: {formatCurrency(couponDiscount)}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="space-y-3 border-t border-brand-dark/5 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal ({items.length} items)
                    </span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="text-green-600">
                        -{formatCurrency(couponDiscount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span>
                      {shipping > 0 ? formatCurrency(shipping) : "Free"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Tax (GST)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                  <div className="border-t border-brand-dark/5 pt-3">
                    <div className="flex justify-between text-base font-bold">
                      <span>Total</span>
                      <span className="text-brand-orange">
                        {formatCurrency(total)}
                      </span>
                    </div>
                  </div>
                </div>

                {shipping > 0 && (
                  <p className="mt-3 rounded-card bg-brand-orange/5 p-3 text-center text-[10px] text-brand-orange">
                    Add {formatCurrency(999 - subtotal)} more for free shipping!
                  </p>
                )}

                {/* Checkout Button */}
                <button
                  onClick={() => router.push("/checkout")}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-card bg-brand-dark px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-orange"
                >
                  <MaterialIcon name="lock" className="text-lg" />
                  Proceed to Checkout
                </button>

                {/* Trust */}
                <div className="mt-4 flex justify-center gap-4 text-[10px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="verified_user" className="text-sm" />
                    Secure
                  </span>
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="local_shipping" className="text-sm" />
                    Fast Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
