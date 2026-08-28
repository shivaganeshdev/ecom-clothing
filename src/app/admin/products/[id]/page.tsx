"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import MaterialIcon from "@/components/shared/MaterialIcon";

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  shortDesc: string | null;
  price: number;
  comparePrice: number | null;
  costPrice: number | null;
  taxRate: number;
  weight: number | null;
  categoryId: string;
  brand: string | null;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  isBestseller: boolean;
  totalStock: number;
  lowStockAlert: number;
  category: { id: string; name: string } | null;
}

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    description: "",
    shortDesc: "",
    price: "",
    comparePrice: "",
    costPrice: "",
    categoryId: "",
    brand: "",
    tags: "",
    totalStock: "",
    lowStockAlert: "",
    isActive: true,
    isFeatured: false,
    isBestseller: false,
    taxRate: "",
    weight: "",
  });

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/products/${id}`).then((r) => r.json()),
      fetch("/api/admin/categories").then((r) => r.json()),
    ])
      .then(([productData, catData]) => {
        const p = productData.product;
        if (p) {
          setProduct(p);
          setForm({
            name: p.name,
            sku: p.sku,
            description: p.description,
            shortDesc: p.shortDesc || "",
            price: p.price.toString(),
            comparePrice: p.comparePrice?.toString() || "",
            costPrice: p.costPrice?.toString() || "",
            categoryId: p.categoryId,
            brand: p.brand || "",
            tags: p.tags?.join(", ") || "",
            totalStock: p.totalStock.toString(),
            lowStockAlert: p.lowStockAlert.toString(),
            isActive: p.isActive,
            isFeatured: p.isFeatured,
            isBestseller: p.isBestseller,
            taxRate: p.taxRate.toString(),
            weight: p.weight?.toString() || "",
          });
        }
        setCategories(catData.categories || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
          comparePrice: form.comparePrice
            ? parseFloat(form.comparePrice)
            : null,
          costPrice: form.costPrice ? parseFloat(form.costPrice) : null,
          totalStock: parseInt(form.totalStock),
          lowStockAlert: parseInt(form.lowStockAlert),
          taxRate: parseFloat(form.taxRate),
          weight: form.weight ? parseFloat(form.weight) : null,
          tags: form.tags
            ? form.tags.split(",").map((t) => t.trim())
            : [],
        }),
      });

      if (res.ok) {
        router.push("/admin/products");
      } else {
        const data = await res.json();
        alert(data.error || "Failed to update product");
      }
    } catch {
      alert("An error occurred");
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

  if (!product) {
    return (
      <div className="text-center text-gray-500">Product not found</div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-orange";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-brand-dark">Edit Product</h1>
        <p className="text-sm text-gray-500">{product.name}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-brand-dark">
            Basic Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Product Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>SKU *</label>
                <input
                  type="text"
                  required
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Brand</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={`${inputClass} min-h-[100px]`}
              />
            </div>
            <div>
              <label className={labelClass}>Short Description</label>
              <input
                type="text"
                value={form.shortDesc}
                onChange={(e) =>
                  setForm({ ...form, shortDesc: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Tags (comma-separated)</label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-brand-dark">Pricing</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Price (₹) *</label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Compare Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.comparePrice}
                onChange={(e) =>
                  setForm({ ...form, comparePrice: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Cost Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.costPrice}
                onChange={(e) =>
                  setForm({ ...form, costPrice: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Tax Rate (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={form.taxRate}
                onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Inventory */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-brand-dark">
            Inventory
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Total Stock</label>
              <input
                type="number"
                min="0"
                value={form.totalStock}
                onChange={(e) =>
                  setForm({ ...form, totalStock: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Low Stock Alert</label>
              <input
                type="number"
                min="0"
                value={form.lowStockAlert}
                onChange={(e) =>
                  setForm({ ...form, lowStockAlert: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Weight (grams)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                className={inputClass}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-brand-dark">Options</h2>
          <div className="space-y-3">
            {[
              { key: "isActive", label: "Active (visible on store)" },
              { key: "isFeatured", label: "Featured product" },
              { key: "isBestseller", label: "Bestseller badge" },
            ].map((opt) => (
              <label key={opt.key} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={(form as Record<string, unknown>)[opt.key] as boolean}
                  onChange={(e) =>
                    setForm({ ...form, [opt.key]: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
                />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-brand-orange px-6 py-3 text-sm font-medium text-white hover:bg-brand-orange/90 disabled:opacity-50"
          >
            {saving ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <MaterialIcon name="save" className="text-lg" />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
