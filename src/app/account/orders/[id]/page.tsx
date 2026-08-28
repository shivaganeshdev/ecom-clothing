"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface OrderDetail {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  notes: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    total: number;
    product: { slug: string };
  }>;
  address: {
    name: string;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  payment: { method: string; status: string } | null;
}

const statusSteps = [
  { key: "PENDING", label: "Order Placed", icon: "receipt_long" },
  { key: "CONFIRMED", label: "Confirmed", icon: "check_circle" },
  { key: "PROCESSING", label: "Processing", icon: "autorenew" },
  { key: "SHIPPED", label: "Shipped", icon: "local_shipping" },
  { key: "DELIVERED", label: "Delivered", icon: "done_all" },
];

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function AccountOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/user/orders/${id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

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

  if (!order) {
    return (
      <div className="rounded-card border border-brand-dark/5 bg-white p-12 text-center">
        <p className="text-sm text-gray-500">Order not found</p>
      </div>
    );
  }

  const currentStepIndex = statusSteps.findIndex(
    (s) => s.key === order.status
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/account/orders"
          className="mb-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-dark"
        >
          <MaterialIcon name="arrow_back" className="text-sm" />
          All Orders
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-brand-dark">
              {order.orderNumber}
            </h1>
            <p className="text-sm text-gray-500">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              statusColors[order.status] || "bg-gray-100 text-gray-800"
            }`}
          >
            {order.status.replace(/_/g, " ")}
          </span>
        </div>
      </div>

      {/* Tracking Progress */}
      {order.status !== "CANCELLED" && (
        <div className="rounded-card border border-brand-dark/5 bg-white p-6">
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => {
              const isActive = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step.key} className="flex flex-1 flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      isActive
                        ? "bg-brand-orange text-white"
                        : "bg-gray-100 text-gray-400"
                    } ${isCurrent ? "ring-2 ring-brand-orange/30" : ""}`}
                  >
                    <MaterialIcon name={step.icon} className="text-lg" />
                  </div>
                  <p
                    className={`mt-2 text-center text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? "text-brand-dark" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </p>
                  {index < statusSteps.length - 1 && (
                    <div
                      className={`absolute mt-5 h-0.5 w-full ${
                        index < currentStepIndex
                          ? "bg-brand-orange"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tracking Info */}
      {order.trackingNumber && (
        <div className="rounded-card border border-brand-orange/20 bg-brand-orange/5 p-4">
          <div className="flex items-center gap-3">
            <MaterialIcon
              name="local_shipping"
              className="text-xl text-brand-orange"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Tracking Available
              </p>
              <p className="text-sm text-brand-dark">
                {order.trackingNumber}
              </p>
            </div>
            {order.trackingUrl && (
              <a
                href={order.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto rounded-card bg-brand-orange px-4 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90"
              >
                Track
              </a>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-card border border-brand-dark/5 bg-white p-6">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
              Items
            </h2>
            <div className="divide-y divide-brand-dark/5">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-4"
                >
                  <div>
                    <p className="text-sm font-bold text-brand-dark">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-brand-dark">
                    {formatCurrency(item.total)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-4 space-y-2 border-t border-brand-dark/5 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Discount</span>
                  <span className="text-green-600">
                    -{formatCurrency(order.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span>
                  {order.shippingCost > 0
                    ? formatCurrency(order.shippingCost)
                    : "Free"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax (GST)</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-brand-dark/5 pt-2 text-base font-bold">
                <span>Total</span>
                <span className="text-brand-orange">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Shipping Address */}
          <div className="rounded-card border border-brand-dark/5 bg-white p-6">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
              Shipping Address
            </h2>
            <div className="text-sm text-gray-700">
              <p className="font-bold">{order.address.name}</p>
              <p>{order.address.line1}</p>
              {order.address.line2 && <p>{order.address.line2}</p>}
              <p>
                {order.address.city}, {order.address.state}{" "}
                {order.address.pincode}
              </p>
              <p className="mt-1 text-gray-500">📞 {order.address.phone}</p>
            </div>
          </div>

          {/* Payment Info */}
          <div className="rounded-card border border-brand-dark/5 bg-white p-6">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
              Payment
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Method</span>
                <span className="font-medium">
                  {order.paymentMethod.replace(/_/g, " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span
                  className={`font-medium ${
                    order.payment?.status === "COMPLETED"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {order.payment?.status || "Pending"}
                </span>
              </div>
            </div>
          </div>

          {order.notes && (
            <div className="rounded-card border border-brand-dark/5 bg-white p-6">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                Note
              </h2>
              <p className="text-sm text-gray-600">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
