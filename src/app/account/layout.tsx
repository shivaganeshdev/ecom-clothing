"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { signOut } from "next-auth/react";
import MaterialIcon from "@/components/shared/MaterialIcon";

const navItems = [
  { label: "My Profile", href: "/account", icon: "person" },
  { label: "My Orders", href: "/account/orders", icon: "shopping_bag" },
  { label: "Addresses", href: "/account/addresses", icon: "location_on" },
  { label: "Wishlist", href: "/account/wishlist", icon: "favorite" },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-brand-beige">
      {/* Header */}
      <div className="border-b border-brand-dark/5 bg-brand-beige">
        <div className="mx-auto flex max-w-[1560px] items-center justify-between px-6 py-4 md:px-10">
          <Link href="/" className="text-xl font-bold uppercase tracking-tighter text-brand-dark">
            CHAPTERS.
          </Link>
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-dark"
          >
            ← Back to Store
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1560px] px-6 py-8 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 rounded-card border border-brand-dark/5 bg-white p-6">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                My Account
              </h3>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/account"
                      ? pathname === "/account"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-card px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "bg-brand-orange/10 font-bold text-brand-orange"
                          : "text-gray-600 hover:bg-gray-50 hover:text-brand-dark"
                      }`}
                    >
                      <MaterialIcon name={item.icon} className="text-lg" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-brand-dark/5 pt-4">
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex w-full items-center gap-3 rounded-card px-4 py-3 text-sm text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <MaterialIcon name="logout" className="text-lg" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
