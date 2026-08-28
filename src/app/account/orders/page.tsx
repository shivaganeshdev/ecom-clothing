"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface Order {
  id: string;
  orderNumber: string;
  total: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
  items: { name: string; quantity: number; total: number }[];
}

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  OUT_FOR_DELIVERY: "bg-cyan-100 text-cyan-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function AccountOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`/api/user/orders?page=${page}&limit=5`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders || []);
        setTotalPages(data.pagination?.pages || 1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page]);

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
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="rounded-card border border-brand-dark/5 bg-white p-12 text-center">
          <MaterialIcon
            name="shopping_bag"
            className="mb-4 text-5xl text-gray-200"
          />
          <h3 className="mb-2 text-lg font-bold text-brand-dark">
            No orders yet
          </h3>
          <p className="mb-6 text-sm text-gray-500">
            Start shopping to see your orders here
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-card bg-brand-dark px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="block rounded-card border border-brand-dark/5 bg-white p-6 transition-all hover:border-brand-orange/20 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-brand-dark">
                      {order.orderNumber}
                    </h3>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        statusColors[order.status] || "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {order.status.replace(/_/g, " ")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {order.items.slice(0, 3).map((item, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-brand-beige px-3 py-1 text-[10px] font-bold uppercase text-gray-600"
                      >
                        {item.name} × {item.quantity}
                      </span>
                    ))}
                    {order.items.length > 3 && (
                      <span className="rounded-full bg-brand-beige px-3 py-1 text-[10px] font-bold uppercase text-gray-400">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-brand-orange">
                    {formatCurrency(order.total)}
                  </p>
                  <MaterialIcon
                    name="chevron_right"
                    className="mt-2 text-gray-300"
                  />
                </div>
              </div>
            </Link>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="rounded-card border border-brand-dark/10 px-4 py-2 text-xs font-bold uppercase tracking-widest disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="rounded-card border border-brand-dark/10 px-4 py-2 text-xs font-bold uppercase tracking-widest disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
