"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        setLoading(false);
        return;
      }

      // Auto-login after registration
      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.error) {
        router.push("/login");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-beige">
      {/* Left Panel — Brand */}
      <div className="hidden flex-1 items-center justify-center bg-brand-dark p-12 lg:flex">
        <div className="max-w-md text-center">
          <Link href="/" className="mb-8 inline-block">
            <span className="text-4xl font-bold uppercase tracking-tighter text-white">
              CHAPTERS.
            </span>
          </Link>
          <h1 className="mb-6 text-4xl font-bold uppercase leading-tight tracking-tight text-white">
            Join
            <br />
            Chapters.
          </h1>
          <p className="text-sm leading-relaxed text-white/60">
            Create an account to track orders, save your wishlist, and get
            exclusive offers.
          </p>
          <div className="mt-12 flex justify-center gap-8">
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Exclusive
              </p>
              <p className="text-xs font-bold uppercase text-white">
                Member Deals
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Track
              </p>
              <p className="text-xs font-bold uppercase text-white">
                All Orders
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 text-center lg:hidden">
            <Link href="/">
              <span className="text-2xl font-bold uppercase tracking-tighter text-brand-dark">
                CHAPTERS.
              </span>
            </Link>
          </div>

          <h2 className="mb-2 text-2xl font-bold uppercase tracking-tight text-brand-dark">
            Create Account
          </h2>
          <p className="mb-8 text-sm text-gray-500">
            Fill in the details below to get started
          </p>

          {error && (
            <div className="mb-6 rounded-card border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-brand-dark">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-brand-dark">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-brand-dark">
                Phone (Optional)
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="+91 98765 43210"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-brand-dark">
                Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="Min 6 characters"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-brand-dark">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="Repeat password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-card bg-brand-dark px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-orange disabled:opacity-50"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <MaterialIcon name="person_add" className="text-lg" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-brand-orange hover:underline"
            >
              Sign in
            </Link>
          </p>

          <div className="mt-8 border-t border-brand-dark/10 pt-6 text-center">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-dark"
            >
              ← Back to Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
