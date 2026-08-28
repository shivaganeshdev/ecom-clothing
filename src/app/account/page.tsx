"use client";

import { useEffect, useState } from "react";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  avatar: string | null;
  role: string;
  createdAt: string;
  _count: { orders: number; reviews: number; wishlist: number };
}

export default function AccountProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });

  useEffect(() => {
    fetch("/api/user/profile")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setForm({
          name: data.user?.name || "",
          phone: data.user?.phone || "",
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setEditing(false);
      }
    } catch {
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-card border border-brand-dark/5 bg-white p-12 text-center">
        <MaterialIcon
          name="person_off"
          className="mb-4 text-4xl text-gray-300"
        />
        <p className="text-sm text-gray-500">
          Please sign in to view your profile
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold uppercase tracking-tight text-brand-dark">
          My Profile
        </h1>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 rounded-card border border-brand-dark/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-dark transition-colors hover:bg-gray-50"
          >
            <MaterialIcon name="edit" className="text-sm" />
            Edit
          </button>
        )}
      </div>

      {/* Profile Card */}
      <div className="rounded-card border border-brand-dark/5 bg-white p-6">
        <div className="flex items-start gap-6">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-card bg-brand-orange/10 text-2xl font-bold text-brand-orange">
            {user.name ? user.name.charAt(0).toUpperCase() : "?"}
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-gray-400">
                    Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-card border border-brand-dark/10 bg-brand-beige/50 px-4 py-2.5 text-sm outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-gray-400">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-card border border-brand-dark/10 bg-brand-beige/50 px-4 py-2.5 text-sm outline-none focus:border-brand-orange"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="rounded-card bg-brand-orange px-5 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    onClick={() => {
                      setEditing(false);
                      setForm({ name: user.name || "", phone: user.phone || "" });
                    }}
                    className="rounded-card border border-brand-dark/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-brand-dark">
                  {user.name || "No name set"}
                </h2>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center gap-2">
                    <MaterialIcon name="email" className="text-base text-gray-400" />
                    {user.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <MaterialIcon name="phone" className="text-base text-gray-400" />
                    {user.phone || "No phone set"}
                  </p>
                  <p className="flex items-center gap-2">
                    <MaterialIcon name="calendar_today" className="text-base text-gray-400" />
                    Member since{" "}
                    {new Date(user.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                    })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Orders",
            value: user._count.orders,
            icon: "shopping_bag",
            href: "/account/orders",
          },
          {
            label: "Reviews",
            value: user._count.reviews,
            icon: "star",
            href: "#",
          },
          {
            label: "Wishlist",
            value: user._count.wishlist,
            icon: "favorite",
            href: "/account/wishlist",
          },
        ].map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="rounded-card border border-brand-dark/5 bg-white p-5 text-center transition-colors hover:border-brand-orange/20"
          >
            <MaterialIcon
              name={stat.icon}
              className="mb-2 text-2xl text-brand-orange"
            />
            <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
              {stat.label}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
