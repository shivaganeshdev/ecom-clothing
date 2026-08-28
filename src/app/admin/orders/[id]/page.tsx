"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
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
  adminNotes: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  createdAt: string;
  user: { id: string; name: string | null; email: string; phone: string | null };
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    total: number;
    product: { name: string; slug: string };
  }>;
  address: {
    name: string;
    phone: string;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    pincode: string;
  };
  payment: {
    method: string;
    status: string;
    transactionId: string | null;
  } | null;
}

const statusOptions = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
];

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  OUT_FOR_DELIVERY: "bg-cyan-100 text-cyan-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  RETURNED: "bg-orange-100 text-orange-800",
};

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [form, setForm] = useState({
    status: "",
    trackingNumber: "",
    trackingUrl: "",
    adminNotes: "",
  });

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.order) {
          setOrder(data.order);
          setForm({
            status: data.order.status,
            trackingNumber: data.order.trackingNumber || "",
            trackingUrl: data.order.trackingUrl || "",
            adminNotes: data.order.adminNotes || "",
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
        alert("Order updated successfully");
      }
    } catch {
      alert("Failed to update order");
    } finally {
      setUpdating(false);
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
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  if (!order) {
    return <div className="text-center text-gray-500">Order not found</div>;
  }

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-orange";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => router.back()}
            className="mb-2 flex items-center gap-1 text-sm text-gray-500 hover:text-brand-dark"
          >
            <MaterialIcon name="arrow_back" className="text-sm" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-brand-dark">
            Order {order.orderNumber}
          </h1>
          <p className="text-sm text-gray-500">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
            statusColors[order.status] || "bg-gray-100 text-gray-800"
          }`}
        >
          {order.status.replace(/_/g, " ")}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-brand-dark">
              Order Items
            </h2>
            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-brand-dark">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-brand-dark">
                    {formatCurrency(item.total)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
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
              <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold">
                <span>Total</span>
                <span className="text-brand-orange">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-brand-dark">
              Customer
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="text-sm font-medium text-brand-dark">
                  {order.user.name || "Guest"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-brand-dark">
                  {order.user.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium text-brand-dark">
                  {order.user.phone || "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Payment</p>
                <p className="text-sm font-medium text-brand-dark">
                  {order.paymentMethod.replace(/_/g, " ")}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-brand-dark">
              Shipping Address
            </h2>
            <div className="text-sm text-gray-700">
              <p className="font-medium">{order.address.name}</p>
              <p>{order.address.line1}</p>
              {order.address.line2 && <p>{order.address.line2}</p>}
              <p>
                {order.address.city}, {order.address.state}{" "}
                {order.address.pincode}
              </p>
              <p className="mt-1 text-gray-500">📞 {order.address.phone}</p>
            </div>
          </div>
        </div>

        {/* Update Panel */}
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-brand-dark">
              Update Order
            </h2>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className={inputClass}
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Tracking Number</label>
                <input
                  type="text"
                  value={form.trackingNumber}
                  onChange={(e) =>
                    setForm({ ...form, trackingNumber: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Enter tracking number"
                />
              </div>
              <div>
                <label className={labelClass}>Tracking URL</label>
                <input
                  type="url"
                  value={form.trackingUrl}
                  onChange={(e) =>
                    setForm({ ...form, trackingUrl: e.target.value })
                  }
                  className={inputClass}
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className={labelClass}>Admin Notes</label>
                <textarea
                  value={form.adminNotes}
                  onChange={(e) =>
                    setForm({ ...form, adminNotes: e.target.value })
                  }
                  className={`${inputClass} min-h-[80px]`}
                  placeholder="Internal notes..."
                />
              </div>
              <button
                onClick={handleUpdate}
                disabled={updating}
                className="w-full rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-orange/90 disabled:opacity-50"
              >
                {updating ? "Updating..." : "Update Order"}
              </button>
            </div>
          </div>

          {order.notes && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-sm font-semibold text-brand-dark">
                Customer Notes
              </h2>
              <p className="text-sm text-gray-600">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
