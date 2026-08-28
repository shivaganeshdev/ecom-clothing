"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MaterialIcon from "@/components/shared/MaterialIcon";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Products", href: "/admin/products", icon: "inventory_2" },
  { label: "Orders", href: "/admin/orders", icon: "shopping_bag" },
  { label: "Customers", href: "/admin/customers", icon: "people" },
  { label: "Categories", href: "/admin/categories", icon: "category" },
  { label: "Reviews", href: "/admin/reviews", icon: "star" },
  { label: "Coupons", href: "/admin/coupons", icon: "confirmation_number" },
  { label: "Banners", href: "/admin/banners", icon: "view_carousel" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-gray-200 px-6">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center bg-brand-orange text-xs font-bold text-white">
              F
            </div>
            {sidebarOpen && (
              <span className="text-sm font-bold uppercase tracking-wider text-brand-dark">
                Admin
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  isActive
                    ? "border-r-2 border-brand-orange bg-brand-orange/5 font-semibold text-brand-orange"
                    : "text-gray-600 hover:bg-gray-50 hover:text-brand-dark"
                }`}
              >
                <MaterialIcon name={item.icon} className="text-lg" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-dark"
          >
            <MaterialIcon name="open_in_new" className="text-sm" />
            {sidebarOpen && "View Store"}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <MaterialIcon
              name={sidebarOpen ? "menu_open" : "menu"}
              className="text-xl"
            />
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white">
                A
              </div>
              <span className="text-sm font-medium text-gray-700">Admin</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
