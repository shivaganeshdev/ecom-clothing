"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: { url: string }[];
  };
  variant: { name: string; price: number } | null;
}

const paymentMethods = [
  { value: "UPI_GPAY", label: "Google Pay", icon: "account_balance_wallet" },
  { value: "UPI_PHONEPE", label: "PhonePe", icon: "account_balance_wallet" },
  { value: "UPI_PAYTM", label: "Paytm", icon: "account_balance_wallet" },
  { value: "COD", label: "Cash on Delivery", icon: "payments" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [selectedPayment, setSelectedPayment] = useState("UPI_GPAY");
  const [notes, setNotes] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  useEffect(() => {
    Promise.all([
      fetch("/api/user/addresses").then((r) => r.json()),
      fetch("/api/public/cart").then((r) => r.json()),
    ])
      .then(([addrData, cartData]) => {
        setAddresses(addrData.addresses || []);
        setCartItems(cartData.cart || []);
        const defaultAddr = (addrData.addresses || []).find(
          (a: Address) => a.isDefault
        );
        if (defaultAddr) setSelectedAddress(defaultAddr.id);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.variant?.price || item.product.price) * item.quantity,
    0
  );
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = (subtotal - couponDiscount) * 0.18;
  const total = subtotal - couponDiscount + shipping + tax;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select a shipping address");
      return;
    }

    setPlacing(true);
    try {
      const res = await fetch("/api/public/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          addressId: selectedAddress,
          paymentMethod: selectedPayment,
          couponCode: couponCode || undefined,
          notes: notes || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push(`/account/orders/${data.order.id}`);
      } else {
        alert(data.error || "Failed to place order");
      }
    } catch {
      alert("Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-beige">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-brand-beige">
        <MaterialIcon
          name="shopping_cart"
          className="mb-4 text-6xl text-gray-300"
        />
        <h1 className="mb-2 text-2xl font-bold text-brand-dark">
          Cart is empty
        </h1>
        <Link
          href="/"
          className="mt-4 rounded-card bg-brand-orange px-6 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-beige">
      <div className="mx-auto max-w-[1560px] px-6 py-8 md:px-10">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <Link
            href="/cart"
            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-dark"
          >
            ← Back to Cart
          </Link>
        </div>
        <h1 className="mb-8 text-3xl font-bold uppercase tracking-tight text-brand-dark">
          Checkout
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left — Address & Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address Selection */}
            <div className="rounded-card border border-brand-dark/5 bg-white p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                <MaterialIcon name="location_on" className="text-base" />
                Shipping Address
              </h2>

              {addresses.length === 0 ? (
                <div className="rounded-card border border-dashed border-brand-dark/10 p-8 text-center">
                  <MaterialIcon
                    name="add_location"
                    className="mb-2 text-3xl text-gray-300"
                  />
                  <p className="mb-3 text-sm text-gray-500">
                    No addresses saved
                  </p>
                  <Link
                    href="/account/addresses"
                    className="inline-flex items-center gap-2 rounded-card bg-brand-orange px-4 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90"
                  >
                    <MaterialIcon name="add" className="text-sm" />
                    Add Address
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`flex cursor-pointer items-start gap-4 rounded-card border p-4 transition-colors ${
                        selectedAddress === addr.id
                          ? "border-brand-orange bg-brand-orange/5"
                          : "border-brand-dark/5 hover:border-brand-orange/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={addr.id}
                        checked={selectedAddress === addr.id}
                        onChange={() => setSelectedAddress(addr.id)}
                        className="mt-1 h-4 w-4 border-gray-300 text-brand-orange focus:ring-brand-orange"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-brand-dark">
                            {addr.name}
                          </p>
                          {addr.isDefault && (
                            <span className="rounded-full bg-brand-orange/10 px-2 py-0.5 text-[9px] font-bold uppercase text-brand-orange">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-gray-600">
                          {addr.line1}
                          {addr.line2 && <>, {addr.line2}</>}
                          <br />
                          {addr.city}, {addr.state} {addr.pincode}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          📞 {addr.phone}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="rounded-card border border-brand-dark/5 bg-white p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                <MaterialIcon name="payment" className="text-base" />
                Payment Method
              </h2>
              <div className="space-y-2">
                {paymentMethods.map((method) => (
                  <label
                    key={method.value}
                    className={`flex cursor-pointer items-center gap-4 rounded-card border p-4 transition-colors ${
                      selectedPayment === method.value
                        ? "border-brand-orange bg-brand-orange/5"
                        : "border-brand-dark/5 hover:border-brand-orange/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={selectedPayment === method.value}
                      onChange={() => setSelectedPayment(method.value)}
                      className="h-4 w-4 border-gray-300 text-brand-orange focus:ring-brand-orange"
                    />
                    <MaterialIcon
                      name={method.icon}
                      className="text-xl text-gray-400"
                    />
                    <span className="text-sm font-medium text-brand-dark">
                      {method.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Order Notes */}
            <div className="rounded-card border border-brand-dark/5 bg-white p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                <MaterialIcon name="notes" className="text-base" />
                Order Notes (Optional)
              </h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special instructions for your order..."
                className="w-full rounded-card border border-brand-dark/10 bg-brand-beige/50 px-4 py-3 text-sm outline-none focus:border-brand-orange"
                rows={3}
              />
            </div>
          </div>

          {/* Right — Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-card border border-brand-dark/5 bg-white p-6">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                Your Order
              </h2>

              {/* Items */}
              <div className="mb-4 max-h-60 space-y-3 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-card bg-brand-beige">
                      {item.product.images[0]?.url ? (
                        <img
                          src={item.product.images[0].url}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <MaterialIcon
                            name="image"
                            className="text-lg text-gray-300"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-brand-dark line-clamp-1">
                        {item.product.name}
                      </p>
                      {item.variant && (
                        <p className="text-[10px] text-gray-500">
                          {item.variant.name}
                        </p>
                      )}
                      <p className="text-[10px] text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-brand-dark">
                      {formatCurrency(
                        Number(item.variant?.price || item.product.price) *
                          item.quantity
                      )}
                    </p>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="mb-4 border-t border-brand-dark/5 pt-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Coupon code"
                    className="flex-1 rounded-card border border-brand-dark/10 bg-brand-beige/50 px-3 py-2 text-xs font-bold uppercase tracking-wider outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-2 border-t border-brand-dark/5 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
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
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-brand-orange">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Place Order */}
              <button
                onClick={handlePlaceOrder}
                disabled={placing || !selectedAddress}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-card bg-brand-dark px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-orange disabled:opacity-50"
              >
                {placing ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <MaterialIcon name="lock" className="text-lg" />
                    Place Order
                  </>
                )}
              </button>

              {/* Security */}
              <p className="mt-4 text-center text-[10px] text-gray-400">
                🔒 Your payment info is secure and encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
