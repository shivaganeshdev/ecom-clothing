"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import MaterialIcon from "@/components/shared/MaterialIcon";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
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
            Welcome
            <br />
            Back.
          </h1>
          <p className="text-sm leading-relaxed text-white/60">
            Sign in to access your orders, wishlist, and personalized
            recommendations.
          </p>
          <div className="mt-12 flex justify-center gap-8">
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Free
              </p>
              <p className="text-xs font-bold uppercase text-white">
                Delivery ₹999+
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Easy
              </p>
              <p className="text-xs font-bold uppercase text-white">
                Returns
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
            Sign In
          </h2>
          <p className="mb-8 text-sm text-gray-500">
            Enter your credentials to access your account
          </p>

          {error && (
            <div className="mb-6 rounded-card border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-card border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-orange"
                placeholder="••••••••"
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
                  <MaterialIcon name="login" className="text-lg" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-brand-orange hover:underline"
            >
              Create one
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
