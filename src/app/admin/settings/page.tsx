"use client";

import { useEffect, useState } from "react";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface Settings {
  [key: string]: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => setSettings(data.settings || {}))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        alert("Settings saved successfully");
      }
    } catch {
      alert("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-orange";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-dark">Store Settings</h1>
        <p className="text-sm text-gray-500">Configure your store</p>
      </div>

      {/* Store Info */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-brand-dark">
          Store Information
        </h2>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Store Name</label>
            <input
              type="text"
              value={settings.store_name || ""}
              onChange={(e) =>
                setSettings({ ...settings, store_name: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={settings.store_email || ""}
                onChange={(e) =>
                  setSettings({ ...settings, store_email: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                type="tel"
                value={settings.store_phone || ""}
                onChange={(e) =>
                  setSettings({ ...settings, store_phone: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Shipping */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-brand-dark">
          Shipping
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Free Shipping Threshold (₹)</label>
            <input
              type="number"
              min="0"
              value={settings.free_shipping_threshold || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  free_shipping_threshold: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Flat Shipping Rate (₹)</label>
            <input
              type="number"
              min="0"
              value={settings.flat_shipping_rate || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  flat_shipping_rate: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Tax */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-brand-dark">
          Tax & Currency
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Tax Rate (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={settings.tax_rate || ""}
              onChange={(e) =>
                setSettings({ ...settings, tax_rate: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Currency</label>
            <select
              value={settings.currency || "INR"}
              onChange={(e) =>
                setSettings({ ...settings, currency: e.target.value })
              }
              className={inputClass}
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="flex items-center gap-2 rounded-lg bg-brand-orange px-6 py-3 text-sm font-medium text-white hover:bg-brand-orange/90 disabled:opacity-50"
      >
        {saving ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : (
          <MaterialIcon name="save" className="text-lg" />
        )}
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </div>
  );
}
