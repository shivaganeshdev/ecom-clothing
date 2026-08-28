"use client";

import { useEffect, useState } from "react";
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

export default function AccountAddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  });

  const fetchAddresses = () => {
    setLoading(true);
    fetch("/api/user/addresses")
      .then((res) => res.json())
      .then((data) => setAddresses(data.addresses || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: "",
      isDefault: false,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (addr: Address) => {
    setForm({
      name: addr.name,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2 || "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault,
    });
    setEditingId(addr.id);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingId
        ? "/api/user/addresses"
        : "/api/user/addresses";
      const method = editingId ? "PUT" : "POST";
      const body = editingId ? { id: editingId, ...form } : form;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        resetForm();
        fetchAddresses();
      }
    } catch {
      alert("Failed to save address");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this address?")) return;
    await fetch(`/api/user/addresses?id=${id}`, { method: "DELETE" });
    fetchAddresses();
  };

  const inputClass =
    "w-full rounded-card border border-brand-dark/10 bg-brand-beige/50 px-4 py-2.5 text-sm outline-none focus:border-brand-orange";
  const labelClass =
    "mb-1 block text-xs font-bold uppercase tracking-widest text-gray-400";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold uppercase tracking-tight text-brand-dark">
          Addresses
        </h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-card bg-brand-orange px-4 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90"
        >
          <MaterialIcon name="add" className="text-base" />
          Add Address
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="rounded-card border border-brand-dark/5 bg-white p-6">
          <h2 className="mb-4 text-lg font-bold text-brand-dark">
            {editingId ? "Edit Address" : "New Address"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Address Line 1 *</label>
              <input
                type="text"
                required
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
                className={inputClass}
                placeholder="House/Flat No., Building"
              />
            </div>
            <div>
              <label className={labelClass}>Address Line 2</label>
              <input
                type="text"
                value={form.line2}
                onChange={(e) => setForm({ ...form, line2: e.target.value })}
                className={inputClass}
                placeholder="Street, Landmark"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>City *</label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>State *</label>
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Pincode *</label>
                <input
                  type="text"
                  required
                  pattern="\d{6}"
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value })
                  }
                  className={inputClass}
                  placeholder="6-digit"
                />
              </div>
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) =>
                  setForm({ ...form, isDefault: e.target.checked })
                }
                className="h-4 w-4 rounded border-gray-300 text-brand-orange"
              />
              <span className="text-sm text-gray-700">
                Set as default address
              </span>
            </label>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-card bg-brand-orange px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-orange/90 disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update" : "Save"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-card border border-brand-dark/10 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-gray-500 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Address Cards */}
      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
        </div>
      ) : addresses.length === 0 ? (
        <div className="rounded-card border border-brand-dark/5 bg-white p-12 text-center">
          <MaterialIcon
            name="location_off"
            className="mb-4 text-5xl text-gray-200"
          />
          <p className="text-sm text-gray-500">No addresses saved yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`rounded-card border bg-white p-6 ${
                addr.isDefault
                  ? "border-brand-orange/30"
                  : "border-brand-dark/5"
              }`}
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <p className="font-bold text-brand-dark">{addr.name}</p>
                  <p className="text-xs text-gray-500">{addr.phone}</p>
                </div>
                {addr.isDefault && (
                  <span className="rounded-full bg-brand-orange/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                    Default
                  </span>
                )}
              </div>
              <p className="mb-4 text-sm text-gray-600">
                {addr.line1}
                {addr.line2 && <>, {addr.line2}</>}
                <br />
                {addr.city}, {addr.state} {addr.pincode}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(addr)}
                  className="rounded-card border border-brand-dark/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(addr.id)}
                  className="rounded-card px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
