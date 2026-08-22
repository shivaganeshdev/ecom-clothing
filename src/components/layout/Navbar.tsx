"use client";

import { useState } from "react";
import MaterialIcon from "@/components/shared/MaterialIcon";

const navCategories = [
  "Apparel",
  "Accessories",
  "Footwear",
  "Home Decor",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 left-0 right-0 z-[110] flex flex-col gap-4 border-b border-brand-dark/5 bg-brand-beige/90 px-6 py-4 backdrop-blur-md md:px-10">
      <div className="mx-auto flex w-full max-w-[1560px] items-center justify-between">
        {/* Logo & Categories */}
        <div className="flex items-center gap-8">
          <a href="/" className="relative z-[120] inline-block">
            <span className="text-2xl font-bold uppercase tracking-tighter text-brand-dark">
              CHAPTERS.
            </span>
          </a>
          <div className="hidden items-center gap-6 lg:flex">
            <div className="relative group">
              <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest transition-colors hover:text-brand-orange">
                Categories{" "}
                <MaterialIcon name="expand_more" className="text-sm" />
              </button>
              <div className="absolute left-0 top-full z-50 mt-4 flex w-48 flex-col gap-3 border border-brand-dark/10 bg-white p-4 opacity-0 shadow-lg transition-all duration-200 invisible group-hover:opacity-100 group-hover:visible">
                {navCategories.map((cat) => (
                  <a
                    key={cat}
                    href="#"
                    className="text-xs font-bold uppercase transition-colors hover:text-brand-orange"
                  >
                    {cat}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mx-8 hidden flex-grow md:block">
          <input
            type="text"
            placeholder="SEARCH FOR PRODUCTS..."
            className="w-full rounded-card border border-brand-dark/10 bg-white/50 px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none transition-colors focus:border-brand-orange"
          />
          <MaterialIcon
            name="search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-dark/40"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <a href="#" className="group flex flex-col items-center">
            <MaterialIcon
              name="person"
              className="text-xl transition-colors group-hover:text-brand-orange"
            />
            <span className="mt-1 hidden text-[8px] font-bold uppercase md:block">
              Account
            </span>
          </a>
          <a href="#" className="group relative flex flex-col items-center">
            <MaterialIcon
              name="favorite"
              className="text-xl transition-colors group-hover:text-brand-orange"
            />
            <span className="mt-1 hidden text-[8px] font-bold uppercase md:block">
              Wishlist
            </span>
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-orange text-[8px] font-bold text-white">
              0
            </span>
          </a>
          <a href="#" className="group relative flex flex-col items-center">
            <MaterialIcon
              name="shopping_cart"
              className="text-xl transition-colors group-hover:text-brand-orange"
            />
            <span className="mt-1 hidden text-[8px] font-bold uppercase md:block">
              Cart
            </span>
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-orange text-[8px] font-bold text-white">
              3
            </span>
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-[30px] w-[30px] flex-col items-center justify-center gap-[4px] lg:hidden"
            aria-label="Toggle menu"
          >
            <div className="h-[2px] w-full bg-brand-dark" />
            <div className="h-[2px] w-full bg-brand-dark" />
          </button>
        </div>
      </div>
    </nav>
  );
}
