"use client";

import Image from "next/image";
import ScrollReveal from "@/components/shared/ScrollReveal";
import MaterialIcon from "@/components/shared/MaterialIcon";
import { products } from "@/data/products";

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function BestsellersGrid() {
  return (
    <section className="bg-white py-24 px-6 md:px-10">
      <div className="mx-auto max-w-[1560px]">
        <ScrollReveal className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
              Volume 01 / Selected
            </p>
            <h2 className="text-3xl font-bold uppercase leading-[0.9] tracking-tighter md:text-5xl lg:text-7xl">
              Season&apos;s{" "}
              <span className="text-brand-orange">Bestsellers.</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button className="flex h-12 w-12 items-center justify-center rounded-card border border-brand-dark/10 transition-all hover:bg-brand-dark hover:text-white">
              <MaterialIcon name="arrow_back" />
            </button>
            <button className="flex h-12 w-12 items-center justify-center rounded-card border border-brand-dark/10 transition-all hover:bg-brand-dark hover:text-white">
              <MaterialIcon name="arrow_forward" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ScrollReveal key={product.id}>
              <div className="group relative">
                <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-card bg-brand-beige">
                  {/* Badges */}
                  {product.badge && (
                    <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
                      <span className="bg-brand-orange px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Product Image */}
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Quick Add */}
                  <button className="absolute bottom-4 left-4 right-4 rounded-card bg-white/90 py-3 text-xs font-bold uppercase tracking-widest text-brand-dark opacity-0 backdrop-blur transition-all duration-300 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100">
                    Quick Add to Cart
                  </button>
                </div>

                {/* Product Info */}
                <div className="mb-1 flex items-start justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-tight">
                    {product.name}
                  </h3>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-brand-orange">
                    {product.rating}{" "}
                    <MaterialIcon
                      name="star"
                      className="fill-current text-[12px]"
                      filled
                    />
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-sm text-brand-dark/40 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                </div>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">
                  {product.reviews} Reviews • {product.stockNote}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
